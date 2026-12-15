require('dotenv').config();
const http = require('http');
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const { sendContactEmail } = require('./mail-service.cjs');

const DIST_DIR = fs.existsSync(path.join(__dirname, 'index.html'))
  ? __dirname
  : (fs.existsSync(path.join(__dirname, '../dist/index.html')) ? path.join(__dirname, '../dist') : __dirname);
const PORT = process.env.PORT || 8080;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.eot': 'application/vnd.ms-fontobject',
  '.xml': 'application/xml; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
  '.txt': 'text/plain; charset=utf-8',
};

const COMPRESSIBLE = new Set([
  'text/html; charset=utf-8',
  'text/css; charset=utf-8',
  'application/javascript; charset=utf-8',
  'application/json; charset=utf-8',
  'image/svg+xml',
  'application/xml; charset=utf-8',
  'application/manifest+json',
  'text/plain; charset=utf-8',
]);

function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// =========================================================================
// SECURITY HELPERS
// =========================================================================

// dist/ holds both the website and this server's own files (server.js,
// mail-service.cjs, package.json, node_modules...). Only the website may be
// served over HTTP.
const PRIVATE_ROOT_FILES = new Set([
  'server.js',
  'index.js',
  'mail-service.cjs',
  'package.json',
  'package-lock.json',
  'web.config',
  '_redirects',
]);
const PRIVATE_ROOT_EXTENSIONS = new Set(['.js', '.cjs', '.mjs', '.json', '.config', '.lock', '.log', '.md', '.yml', '.yaml']);

function isPrivateFile(filePath) {
  const rel = path.relative(DIST_DIR, filePath);
  if (!rel || rel.startsWith('..') || path.isAbsolute(rel)) return true;

  const segments = rel.split(path.sep).map((s) => s.toLowerCase());
  // Dotfiles/dotfolders (.env, .git ...) and dependencies are never public.
  if (segments.some((s) => (s.startsWith('.') && s !== '.well-known') || s === 'node_modules')) {
    return true;
  }
  // Root-level server/config files. Site scripts live under /_astro/.
  if (segments.length === 1) {
    const name = segments[0];
    if (PRIVATE_ROOT_FILES.has(name) || PRIVATE_ROOT_EXTENSIONS.has(path.extname(name))) {
      return true;
    }
  }
  return false;
}

// Browser requests to the form APIs must come from the site itself.
// Extra origins (e.g. a QA hostname) can be added as a comma-separated
// ALLOWED_ORIGINS app setting; the request's own host is always allowed.
const ALLOWED_ORIGINS = new Set([
  'https://techsteps.co.uk',
  'https://www.techsteps.co.uk',
  ...String(process.env.ALLOWED_ORIGINS || '')
    .split(',')
    .map((s) => s.trim().toLowerCase().replace(/\/+$/, ''))
    .filter(Boolean),
]);

function isAllowedOrigin(req) {
  const origin = String(req.headers.origin || '').toLowerCase();
  if (!origin) return false;
  if (ALLOWED_ORIGINS.has(origin)) return true;
  const host = String(req.headers['x-forwarded-host'] || req.headers.host || '')
    .split(',')[0]
    .trim()
    .toLowerCase();
  try {
    return Boolean(host) && new URL(origin).host === host;
  } catch {
    return false;
  }
}

function corsHeadersFor(req) {
  if (!isAllowedOrigin(req)) return { Vary: 'Origin' };
  return {
    'Access-Control-Allow-Origin': req.headers.origin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    Vary: 'Origin',
  };
}

// Azure App Service appends the real client address as the LAST entry of
// X-Forwarded-For (earlier entries are client-controlled), sometimes with a port.
function getClientIp(req) {
  const forwarded = String(req.headers['x-forwarded-for'] || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  const raw = forwarded.length > 0 ? forwarded[forwarded.length - 1] : (req.socket.remoteAddress || 'unknown');
  return /^\d{1,3}(\.\d{1,3}){3}:\d+$/.test(raw) ? raw.replace(/:\d+$/, '') : raw;
}

// Fixed-window in-memory rate limiter (single instance is enough for this app).
function createRateLimiter({ windowMs, max }) {
  const hits = new Map();
  const sweep = setInterval(() => {
    const now = Date.now();
    for (const [key, entry] of hits) {
      if (entry.resetAt <= now) hits.delete(key);
    }
  }, windowMs);
  sweep.unref();

  return function consume(key) {
    const now = Date.now();
    let entry = hits.get(key);
    if (!entry || entry.resetAt <= now) {
      entry = { count: 0, resetAt: now + windowMs };
      hits.set(key, entry);
    }
    entry.count += 1;
    return {
      allowed: entry.count <= max,
      retryAfterSec: Math.max(1, Math.ceil((entry.resetAt - now) / 1000)),
    };
  };
}

const contactLimiter = createRateLimiter({ windowMs: 15 * 60 * 1000, max: 5 });
const newsletterLimiter = createRateLimiter({ windowMs: 15 * 60 * 1000, max: 10 });
// Site-wide cap on auto-reply emails sent to submitted addresses, so the form
// cannot be used to mass-mail third parties even from many IPs.
const confirmationBudget = createRateLimiter({ windowMs: 60 * 60 * 1000, max: 100 });

// One plain address only: no lists (commas/semicolons), display names or spaces.
const EMAIL_PATTERN = /^[^\s@,;<>"'()\\]+@[^\s@,;<>"'()\\]+\.[a-z]{2,}$/i;
const FIELD_LIMITS = {
  name: 200,
  company: 200,
  email: 254,
  phone: 40,
  subject: 300,
  address: 500,
  message: 5000,
  notes: 5000,
  details: 5000,
};
const DEFAULT_FIELD_LIMIT = 2000;

// MediaHub document ids (24-char hex today); never a URL or path.
const DOCUMENT_ID_PATTERN = /^[A-Za-z0-9_-]{1,64}$/;

function validateContactPayload(data) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) return 'Invalid request.';
  for (const [key, value] of Object.entries(data)) {
    if (value !== null && typeof value === 'object') return 'Invalid request.';
    if (typeof value === 'string' && value.length > (FIELD_LIMITS[key] || DEFAULT_FIELD_LIMIT)) {
      return 'One or more fields are too long.';
    }
  }
  if (typeof data.email !== 'string' || !EMAIL_PATTERN.test(data.email.trim())) {
    return 'Please provide a valid email address.';
  }
  return null;
}

function sendJson(res, statusCode, headers, body) {
  res.writeHead(statusCode, {
    ...headers,
    'Content-Type': 'application/json; charset=utf-8',
    'X-Content-Type-Options': 'nosniff',
  });
  res.end(JSON.stringify(body));
}

// Rejects cross-site browser requests and requests over the rate limit.
// Returns true if the request was rejected (and answered).
function rejectFormRequest(req, res, cors, limiter) {
  if (!isAllowedOrigin(req)) {
    sendJson(res, 403, cors, { success: false, message: 'Forbidden.' });
    return true;
  }
  const limit = limiter(getClientIp(req));
  if (!limit.allowed) {
    sendJson(res, 429, { ...cors, 'Retry-After': String(limit.retryAfterSec) }, {
      success: false,
      message: 'Too many requests. Please try again later or call us.',
    });
    return true;
  }
  return false;
}

// Canonical sub-service slugs (all 27 end with -services)
const CANONICAL_SERVICE_MAP = {
  // 1. Information Management
  'digital-mailroom': 'digital-mailroom-services',
  'digital-mailroom-services': 'digital-mailroom-services',
  'digital-mailroom-uk': 'digital-mailroom-services',
  'document-management': 'document-management-services',
  'document-management-services': 'document-management-services',
  'document-management-uk': 'document-management-services',
  'document-scanning': 'document-scanning-services',
  'document-scanning-services': 'document-scanning-services',
  'document-scanning-uk': 'document-scanning-services',
  'document-storage': 'document-storage-services',
  'document-storage-services': 'document-storage-services',
  'document-storage-uk': 'document-storage-services',
  'heritage-storage': 'heritage-storage-services',
  'heritage-storage-services': 'heritage-storage-services',
  'heritage-storage-services-uk': 'heritage-storage-services',
  'tape-media-storage': 'tape-media-storage-services',
  'tape-media-storage-services': 'tape-media-storage-services',
  'tape-media-storage-uk': 'tape-media-storage-services',
  'vault-storage': 'vault-storage-services',
  'vault-storage-services': 'vault-storage-services',
  'vault-storage-uk': 'vault-storage-services',

  // 2. IT Lifecycle Services & Destruction
  'it-asset-disposition': 'it-asset-disposition-services',
  'it-asset-disposition-services': 'it-asset-disposition-services',
  'it-asset-disposition-uk': 'it-asset-disposition-services',
  'it-asset-tracking': 'it-asset-tracking-services',
  'it-asset-tracking-services': 'it-asset-tracking-services',
  'it-asset-tracking-uk': 'it-asset-tracking-services',
  'it-asset-tracking-services-uk': 'it-asset-tracking-services',
  'it-asset-management': 'it-asset-tracking-services',
  'it-asset-management-services': 'it-asset-tracking-services',
  'it-asset-management-uk': 'it-asset-tracking-services',
  'it-asset-management-services-uk': 'it-asset-tracking-services',
  'itam': 'it-asset-tracking-services',
  'itat': 'it-asset-tracking-services',
  'remarketing-recycling': 'remarketing-recycling-services',
  'remarketing-recycling-services': 'remarketing-recycling-services',
  'remarketing-recycling-uk': 'remarketing-recycling-services',
  'secure-collection': 'secure-collection-services',
  'secure-collection-services': 'secure-collection-services',
  'secure-collection-uk': 'secure-collection-services',
  'secure-it-disposal': 'secure-it-disposal-services',
  'secure-it-disposal-services': 'secure-it-disposal-services',
  'secure-it-disposal-uk': 'secure-it-disposal-services',
  'ultra-secure-hard-drive-destruction': 'ultra-secure-hard-drive-destruction-services',
  'ultra-secure-hard-drive-destruction-services': 'ultra-secure-hard-drive-destruction-services',
  'ultra-secure-hard-drive-destruction-uk': 'ultra-secure-hard-drive-destruction-services',

  // 3. Secure Shredding & Document Integrity
  'cardboard-recycling': 'cardboard-recycling-services',
  'cardboard-recycling-services': 'cardboard-recycling-services',
  'cardboard-recycling-uk': 'cardboard-recycling-services',
  'disposal-services': 'disposal-services',
  'disposal-services-uk': 'disposal-services',
  'dry-mixed-recycling': 'dry-mixed-recycling-services',
  'dry-mixed-recycling-services': 'dry-mixed-recycling-services',
  'dry-mixed-recycling-uk': 'dry-mixed-recycling-services',
  'home-shredding': 'home-shredding-services',
  'home-shredding-services': 'home-shredding-services',
  'home-shredding-uk': 'home-shredding-services',
  'off-site-shredding': 'off-site-shredding-services',
  'off-site-shredding-services': 'off-site-shredding-services',
  'off-site-shredding-uk': 'off-site-shredding-services',
  'on-site-shredding': 'on-site-shredding-services',
  'on-site-shredding-services': 'on-site-shredding-services',
  'on-site-shredding-uk': 'on-site-shredding-services',
  'product-shredding': 'product-shredding-services',
  'product-shredding-services': 'product-shredding-services',
  'product-shredding-uk': 'product-shredding-services',
  'simpler-recycling': 'simpler-recycling-services',
  'simpler-recycling-services': 'simpler-recycling-services',
  'simpler-recycling-uk': 'simpler-recycling-services',

  // 4. Moving & Relocation Services
  'business-relocations': 'business-relocations-services',
  'business-relocations-services': 'business-relocations-services',
  'business-relocations-uk': 'business-relocations-services',
  'europe-international-domestic-moves': 'europe-international-domestic-moves-services',
  'europe-international-domestic-moves-services': 'europe-international-domestic-moves-services',
  'europe-international-domestic-moves-uk': 'europe-international-domestic-moves-services',
  'heritage-relocations-storage': 'heritage-relocations-storage-services',
  'heritage-relocations-storage-services': 'heritage-relocations-storage-services',
  'heritage-relocations-storage-uk': 'heritage-relocations-storage-services',
  'it-relocations-specialist': 'it-relocations-specialist-services',
  'it-relocations-specialist-services': 'it-relocations-specialist-services',
  'it-relocations-specialist-uk': 'it-relocations-specialist-services',
  'laboratory-relocations-storage': 'laboratory-relocations-storage-services',
  'laboratory-relocations-storage-services': 'laboratory-relocations-storage-services',
  'laboratory-relocations-storage-uk': 'laboratory-relocations-storage-services',
  'project-management': 'project-management-services',
  'project-management-services': 'project-management-services',
  'project-management-uk': 'project-management-services',
};

function getCanonicalSubService(slug) {
  if (!slug) return null;
  let clean = String(slug).toLowerCase().trim().replace(/^\/+|\/+$/g, '');
  if (CANONICAL_SERVICE_MAP[clean]) {
    return CANONICAL_SERVICE_MAP[clean];
  }
  clean = clean.replace(/-services(-services)+$/, '-services');
  if (clean.endsWith('-services')) {
    const base = clean.slice(0, -9);
    if (CANONICAL_SERVICE_MAP[base]) return CANONICAL_SERVICE_MAP[base];
  } else {
    const withServices = `${clean}-services`;
    if (CANONICAL_SERVICE_MAP[withServices]) return CANONICAL_SERVICE_MAP[withServices];
  }
  return null;
}


// Email handling is provided by ./mail-service.cjs

function resolveFilePath(reqUrl) {
  try {
    const parsedUrl = new URL(reqUrl, `http://localhost:${PORT}`);
    let pathname = decodeURIComponent(parsedUrl.pathname);

    // Security: prevent directory traversal
    const safePath = path.normalize(pathname).replace(/^(\.\.[\/\\])+/, '');
    let targetPath = path.join(DIST_DIR, safePath);

    // 1. If path exists
    if (fs.existsSync(targetPath)) {
      const stat = fs.statSync(targetPath);
      if (stat.isDirectory()) {
        const indexPath = path.join(targetPath, 'index.html');
        if (fs.existsSync(indexPath)) {
          return indexPath;
        }
      } else {
        return targetPath;
      }
    }

    // 2. Check path + .html (clean URL)
    const htmlPath = targetPath + '.html';
    if (fs.existsSync(htmlPath) && fs.statSync(htmlPath).isFile()) {
      return htmlPath;
    }

    // 3. Check path / index.html (in case URL was /about-us without trailing slash)
    const nestedIndexPath = path.join(targetPath, 'index.html');
    if (fs.existsSync(nestedIndexPath) && fs.statSync(nestedIndexPath).isFile()) {
      return nestedIndexPath;
    }

    // 4. SPA Fallback for Sanity Studio (/admin or /studio)
    if (
      pathname === '/admin' || pathname.startsWith('/admin/') ||
      pathname === '/studio' || pathname.startsWith('/studio/')
    ) {
      const adminIndexPath = path.join(DIST_DIR, 'admin', 'index.html');
      if (fs.existsSync(adminIndexPath)) {
        return adminIndexPath;
      }
      const adminHtmlPath = path.join(DIST_DIR, 'admin.html');
      if (fs.existsSync(adminHtmlPath)) {
        return adminHtmlPath;
      }
    }
  } catch (err) {
    console.error('Error resolving file path:', err);
  }

  return null;
}

// Build-time WebP copies of large images live next to the original as
// "<file>.opt.webp" (created by scripts/optimize-dist-images.mjs).
const OPTIMIZED_IMAGE_SUFFIX = '.opt.webp';
const OPTIMIZABLE_IMAGE_EXTENSIONS = new Set(['.png', '.jpg', '.jpeg', '.webp']);

// Astro's redirect page template: <!doctype html><title>Redirecting to: /x</title>
// <meta http-equiv="refresh" content="0;url=/x">... Detect it and return the target.
const metaRefreshCache = new Map();
const META_REFRESH_PATTERN = /<meta\s+http-equiv=["']?refresh["']?\s+content=["']?\d+\s*;\s*url=([^"'>\s]+)/i;

function getMetaRefreshTarget(filePath) {
  if (!filePath.toLowerCase().endsWith('.html')) return null;
  if (metaRefreshCache.has(filePath)) return metaRefreshCache.get(filePath);

  let target = null;
  try {
    if (fs.statSync(filePath).size <= 2048) {
      const html = fs.readFileSync(filePath, 'utf8').trim();
      const match = /^<!doctype html><title>Redirecting to:/i.test(html) ? html.match(META_REFRESH_PATTERN) : null;
      // Same-site paths only, never another host.
      if (match && match[1].startsWith('/') && !match[1].startsWith('//')) {
        target = match[1];
      }
    }
  } catch {
    target = null;
  }
  metaRefreshCache.set(filePath, target);
  return target;
}

function readRequestBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';

    req.on('data', (chunk) => {
      body += chunk.toString();

      // Prevent excessively large requests
      if (body.length > 100000) {
        req.destroy();
        reject(new Error('Request body too large'));
      }
    });

    req.on('end', () => resolve(body));
    req.on('error', reject);
  });
}


// Root-level 301 redirects for legacy indexed URLs
const ROOT_REDIRECTS = {
  '/information-management': '/services/information-management',
  '/services/all-equipement-services': '/collection/all-equipement',
  '/book-pickup': '/request-a-collection',
  '/services/book-pickup-services': '/request-a-collection',
  '/it-asset-management-services-uk': '/services/it-asset-tracking-services',
  '/it-asset-management-services': '/services/it-asset-tracking-services',
  '/it-asset-management': '/services/it-asset-tracking-services',
  '/it-asset-management-uk': '/services/it-asset-tracking-services',
  '/it-asset-tracking-services-uk': '/services/it-asset-tracking-services',
  '/it-asset-tracking-uk': '/services/it-asset-tracking-services',
  '/it-asset-disposition-services-uk': '/services/it-asset-disposition-services',
  '/it-asset-disposition-uk': '/services/it-asset-disposition-services',
  '/about': '/about-us',
  '/contact-us': '/contact',
  '/request-quote': '/request-a-quote',
  '/quote': '/request-a-quote',
  '/terms': '/terms-and-conditions',
  '/insights/case-studies': '/insights',
  '/case-studies': '/services',
};

const server = http.createServer((req, res) => {
  let pathname = '';
  let parsedUrl = null;
  try {
    parsedUrl = new URL(req.url, `http://localhost:${PORT}`);
    pathname = decodeURIComponent(parsedUrl.pathname);
  } catch {
    pathname = req.url || '';
  }

  // Root 301 redirects for legacy indexed URLs
  const cleanPath = (pathname || '').replace(/\/+$/, '') || '/';
  if (ROOT_REDIRECTS[cleanPath]) {
    const search = (parsedUrl && parsedUrl.search) ? parsedUrl.search : '';
    res.writeHead(301, {
      'Location': `${ROOT_REDIRECTS[cleanPath]}${search}`,
      'Cache-Control': 'public, max-age=31536000',
    });
    res.end();
    return;
  }

  // Canonical HTTP 301 redirects for TechSteps sub-services
  if (pathname.startsWith('/services/')) {
    const trimmed = pathname.replace(/^\/services\//, '').replace(/\/$/, '');
    const parts = trimmed.split('/');
    const search = (parsedUrl && parsedUrl.search) ? parsedUrl.search : '';

    if (parts.length === 1 && parts[0]) {
      const slug = parts[0];
      const canonical = getCanonicalSubService(slug);
      if (canonical && slug !== canonical) {
        res.writeHead(301, {
          'Location': `/services/${canonical}${search}`,
          'Cache-Control': 'public, max-age=31536000',
        });
        res.end();
        return;
      }
    } else if (parts.length === 2 && parts[1]) {
      // Legacy 3-segment route: /services/[division]/[slug]
      const slug = parts[1];
      const canonical = getCanonicalSubService(slug);
      if (canonical) {
        res.writeHead(301, {
          'Location': `/services/${canonical}${search}`,
          'Cache-Control': 'public, max-age=31536000',
        });
        res.end();
        return;
      }
    }
  }

  // =========================================================================
  // API: /api/contact (Supports both Contact Enquiry & Collection Request)
  // =========================================================================
  if (pathname === '/api/contact' || pathname === '/api/contact/') {
    const cors = corsHeadersFor(req);

    // 1. Handle CORS preflight OPTIONS request
    if (req.method === 'OPTIONS') {
      res.writeHead(204, cors);
      res.end();
      return;
    }

    // 2. Handle POST request
    if (req.method === 'POST') {
      if (rejectFormRequest(req, res, cors, contactLimiter)) return;

      (async () => {
        try {
          const body = await readRequestBody(req);
          let data;
          try {
            data = JSON.parse(body);
          } catch {
            sendJson(res, 400, cors, { success: false, message: 'Invalid JSON body.' });
            return;
          }

          const validationError = validateContactPayload(data);
          if (validationError) {
            sendJson(res, 400, cors, { success: false, message: validationError });
            return;
          }
          data.email = data.email.trim();

          const isCollection = data.formType === 'collection';

          // Required fields
          const missingRequired = isCollection
            ? (!data.name || !data.phone || !data.address)
            : (!data.name || !data.phone || (!data.subject && !data.message));
          if (missingRequired) {
            sendJson(res, 400, cors, {
              success: false,
              message: isCollection
                ? 'Please complete all required fields (Name, Email, Phone, Collection Address).'
                : 'Please complete all required fields.',
            });
            return;
          }

          const sendCustomerConfirmation = confirmationBudget('global').allowed;
          const result = await sendContactEmail(data, { sendCustomerConfirmation });

          sendJson(res, 200, cors, {
            success: true,
            message: isCollection
              ? 'Your collection request has been sent successfully.'
              : 'Your enquiry has been sent successfully.',
            reference: result.reference || data.reference || undefined,
          });
        } catch (error) {
          if (!['SMTP_CONFIG_MISSING', 'SMTP_CONFIG_INVALID'].includes(error?.code)) {
            console.error('Contact API error:', {
              code: error?.code,
              message: error?.message,
            });
          }

          // Never return internal error details to the browser.
          sendJson(res, 500, cors, {
            success: false,
            message: 'Unable to send your request right now. Please try again later or call us.',
          });
        }
      })();
      return;
    }

    // Reject other HTTP methods on /api/contact with JSON error
    sendJson(res, 405, { ...cors, Allow: 'POST, OPTIONS' }, {
      success: false,
      message: 'Method Not Allowed. Please use POST.',
    });
    return;
  }

  // =========================================================================
  // API: /api/newsletter/subscribe
  // =========================================================================
  if (pathname === '/api/newsletter/subscribe' || pathname === '/api/newsletter/subscribe/') {
    const cors = corsHeadersFor(req);

    if (req.method === 'OPTIONS') {
      res.writeHead(204, cors);
      res.end();
      return;
    }

    if (req.method === 'POST') {
      if (rejectFormRequest(req, res, cors, newsletterLimiter)) return;

      (async () => {
        try {
          const body = await readRequestBody(req);
          let data;
          try {
            data = JSON.parse(body);
          } catch {
            sendJson(res, 400, cors, { success: false, message: 'Invalid JSON body.' });
            return;
          }

          const validationError = validateContactPayload(data);
          if (validationError) {
            sendJson(res, 400, cors, { success: false, message: validationError });
            return;
          }

          const category = String(data.categorySlug || 'general').replace(/[^\w-]/g, '').slice(0, 60) || 'general';
          console.log(`[Newsletter] Subscribed: ${data.email.trim()} (${category})`);

          sendJson(res, 200, cors, {
            success: true,
            message: 'Successfully subscribed to the newsletter!',
          });
        } catch (error) {
          console.error('Newsletter API error:', error?.message);
          sendJson(res, 500, cors, {
            success: false,
            message: 'Unable to subscribe right now. Please try again later.',
          });
        }
      })();
      return;
    }

    sendJson(res, 405, { ...cors, Allow: 'POST, OPTIONS' }, {
      success: false,
      message: 'Method Not Allowed. Please use POST.',
    });
    return;
  }

  // =========================================================================
  // API: /api/documents/* (Document Proxy: In-Page Reader & Direct Download)
  // =========================================================================
  // Only MediaHub document IDs are accepted, and the response is always served
  // as a PDF. Arbitrary URLs are refused so this cannot be used as an open proxy
  // or to serve other content from the techsteps.co.uk origin. Same-origin only.
  if (pathname.startsWith('/api/documents/') || pathname === '/api/documents') {
    if (req.method === 'GET' || req.method === 'HEAD') {
      (async () => {
        try {
          const rawParam = pathname.replace(/^\/api\/documents\/?/, '');
          const searchParams = parsedUrl ? parsedUrl.searchParams : new URLSearchParams();
          const fileParam = String(searchParams.get('file') || searchParams.get('file_id') || '').trim();
          const isDownload = searchParams.get('download') === 'true';
          const nameParam = searchParams.get('name') || rawParam || 'Document.pdf';

          if (!DOCUMENT_ID_PATTERN.test(fileParam)) {
            sendJson(res, 400, {}, { error: 'Invalid or missing document id' });
            return;
          }

          // Clean display name for the downloaded file
          let cleanDisplayName = nameParam.replace(/[^\w\.\-\s]/gi, '_').trim().slice(0, 150) || 'Document';
          if (!cleanDisplayName.toLowerCase().endsWith('.pdf')) {
            cleanDisplayName += '.pdf';
          }

          // Upstream Target URL (fixed host; only the document id varies)
          const mediaHubBase = (process.env.PUBLIC_MEDIAHUB_API_URL || 'https://mediahub-backend-docker-hgh6hzgacraqbhb2.southindia-01.azurewebsites.net').replace(/\/+$/, '');
          const targetUrl = `${mediaHubBase}/api/documents/${encodeURIComponent(fileParam)}`;

          // Forward Range header if present for smooth PDF paging in iframe
          const upstreamHeaders = {
            'User-Agent': 'TechSteps-Doc-Proxy/1.0',
            'Accept-Encoding': 'identity',
          };
          if (req.headers['range']) {
            upstreamHeaders['Range'] = req.headers['range'];
          }

          // Fetch from upstream server-to-server (auto-follows redirects to Azure Blob Storage)
          const upstreamRes = await fetch(targetUrl, {
            headers: upstreamHeaders,
            redirect: 'follow',
            signal: AbortSignal.timeout(30000),
          });

          if (!upstreamRes.ok && upstreamRes.status !== 206) {
            sendJson(res, upstreamRes.status === 404 ? 404 : 502, {}, {
              error: 'Document not available',
            });
            return;
          }

          const arrayBuffer = await upstreamRes.arrayBuffer();
          const buffer = Buffer.from(arrayBuffer);

          const responseHeaders = {
            // Always a PDF, whatever the upstream claims, and never sniffed as HTML.
            'Content-Type': 'application/pdf',
            'X-Content-Type-Options': 'nosniff',
            'Content-Length': buffer.length,
            'Accept-Ranges': 'bytes',
            'Cache-Control': 'public, max-age=86400, s-maxage=86400',
            // "attachment" = Forces direct file download dialog
            // "inline"     = Streams directly into modal reader iframe
            'Content-Disposition': `${isDownload ? 'attachment' : 'inline'}; filename="${cleanDisplayName}"`,
          };
          const contentRange = upstreamRes.headers.get('content-range');
          if (upstreamRes.status === 206 && contentRange) {
            responseHeaders['Content-Range'] = contentRange;
          }

          res.writeHead(upstreamRes.status, responseHeaders);

          if (req.method === 'HEAD') {
            res.end();
            return;
          }

          res.end(buffer);
        } catch (error) {
          console.error('[DocumentProxy] Error:', error?.message);
          if (!res.headersSent) {
            sendJson(res, 502, {}, { error: 'Failed to load document' });
          }
        }
      })();
      return;
    }

    sendJson(res, 405, { Allow: 'GET, HEAD' }, { error: 'Method Not Allowed' });
    return;
  }

  // =========================================================================
  // STATIC FILE SERVING
  // =========================================================================
  // Only allow GET and HEAD for static assets
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { 'Content-Type': 'text/plain' });
    res.end('Method Not Allowed');
    return;
  }

  let filePath = resolveFilePath(req.url);
  let statusCode = 200;

  // Never expose server code, config, dotfiles or node_modules; answer as a normal 404.
  if (filePath && isPrivateFile(filePath)) {
    filePath = null;
  }

  // Astro writes redirect-only routes (config redirects, Astro.redirect) as tiny
  // meta-refresh pages that would be served with 200. Send a real 301 instead.
  if (filePath) {
    const redirectTarget = getMetaRefreshTarget(filePath);
    if (redirectTarget) {
      const search = (parsedUrl && parsedUrl.search) ? parsedUrl.search : '';
      res.writeHead(301, {
        Location: `${redirectTarget}${search}`,
        'Cache-Control': 'public, max-age=31536000',
      });
      res.end();
      return;
    }
  }

  if (!filePath) {
    const notFoundPath = path.join(DIST_DIR, '404.html');
    if (fs.existsSync(notFoundPath)) {
      filePath = notFoundPath;
      statusCode = 404;
    } else {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('404 Not Found');
      return;
    }
  }

  const ext = path.extname(filePath).toLowerCase();
  let contentType = MIME_TYPES[ext] || 'application/octet-stream';

  const headers = {
    'Content-Type': contentType,
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'SAMEORIGIN',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
  };

  // Serve the build-time WebP copy (see scripts/optimize-dist-images.mjs) to
  // browsers that accept WebP. Same URL, much smaller file.
  if (statusCode === 200 && pathname.startsWith('/images/') && OPTIMIZABLE_IMAGE_EXTENSIONS.has(ext)) {
    headers['Vary'] = 'Accept';
    const accept = String(req.headers.accept || '');
    const optimizedPath = filePath + OPTIMIZED_IMAGE_SUFFIX;
    if ((ext === '.webp' || accept.includes('image/webp')) && fs.existsSync(optimizedPath)) {
      filePath = optimizedPath;
      contentType = 'image/webp';
      headers['Content-Type'] = contentType;
    }
  }

  // Cache headers
  if (pathname.startsWith('/_astro/') || pathname.startsWith('/images/')) {
    headers['Cache-Control'] = 'public, max-age=31536000, immutable';
  } else if (contentType.startsWith('text/html')) {
    headers['Cache-Control'] = 'public, max-age=0, must-revalidate';
  } else {
    headers['Cache-Control'] = 'public, max-age=86400';
  }

  // Compression
  const acceptEncoding = req.headers['accept-encoding'] || '';
  const canCompress = COMPRESSIBLE.has(contentType);
  if (canCompress) {
    headers['Vary'] = headers['Vary'] ? `${headers['Vary']}, Accept-Encoding` : 'Accept-Encoding';
  }

  if (canCompress && acceptEncoding.includes('gzip')) {
    headers['Content-Encoding'] = 'gzip';
    res.writeHead(statusCode, headers);
    if (req.method === 'HEAD') {
      res.end();
      return;
    }
    const rawStream = fs.createReadStream(filePath);
    const gzip = zlib.createGzip();
    rawStream.pipe(gzip).pipe(res);
  } else {
    const stat = fs.statSync(filePath);
    headers['Content-Length'] = stat.size;
    res.writeHead(statusCode, headers);
    if (req.method === 'HEAD') {
      res.end();
      return;
    }
    fs.createReadStream(filePath).pipe(res);
  }
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Techsteps Azure production server listening on 0.0.0.0:${PORT}`);
});

process.on('SIGTERM', () => {
  console.log('SIGTERM signal received: closing HTTP server');
  server.close(() => {
    console.log('HTTP server closed');
    process.exit(0);
  });
});
