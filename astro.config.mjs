// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { EnumChangefreq } from 'sitemap';
import react from '@astrojs/react';
import sanity from '@sanity/astro';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);


const sanityProjectId =
  process.env.PUBLIC_SANITY_PROJECT_ID ||
  process.env.SANITY_PROJECT_ID ||
  'zjv69ibt';
const sanityDataset =
  process.env.PUBLIC_SANITY_DATASET ||
  process.env.SANITY_DATASET ||
  'techsteps';

const productionSite =
  process.env.PUBLIC_SITE_URL ||
  process.env.SITE_URL ||
  'https://techsteps.co.uk';

// https://astro.build/config
export default defineConfig({
  server: {
    port: 3000
  },
  site: productionSite,
  trailingSlash: 'never',
  redirects: {
    '/information-management': '/services/information-management',
    '/insights/case-studies': '/insights',
    '/case-studies': '/insights',
    '/services/all-equipement-services': '/collection/all-equipement',
    '/it-asset-management-services-uk': '/services/it-asset-tracking-services',
    '/it-asset-management-services': '/services/it-asset-tracking-services',
    '/it-asset-management': '/services/it-asset-tracking-services',
    '/it-asset-management-uk': '/services/it-asset-tracking-services',
    '/it-asset-tracking-services-uk': '/services/it-asset-tracking-services',
    '/it-asset-tracking-uk': '/services/it-asset-tracking-services',
    '/services/it-asset-management-services-uk': '/services/it-asset-tracking-services',
    '/services/it-asset-management-uk': '/services/it-asset-tracking-services',
    '/services/it-asset-tracking-services-uk': '/services/it-asset-tracking-services',
    '/services/it-asset-tracking-uk': '/services/it-asset-tracking-services',
    '/it-support/printer-scanner-support': '/it-support/printer-support-services',
    '/it-support/desktop-laptop-support': '/it-support/laptop-support',
    '/it-support/laptop-support-services': '/it-support/laptop-support',
    '/it-support/hardware-repair': '/it-support/hardware-repair-services',
    '/it-support/hardware-installation': '/it-support/hardware-installation-services',
  },

  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },
  integrations: [
    react(),
    {
      name: 'safari-legacy-css-compat',
      hooks: {
        'astro:build:done': async ({ dir }) => {
          const { processDistCss } = await import('./scripts/downlevel-css-safari.mjs');
          const { fileURLToPath } = await import('node:url');
          processDistCss(fileURLToPath(dir));
        },
      },
    },
    sanity({
      projectId: sanityProjectId,
      dataset: sanityDataset,
      apiVersion: '2026-03-01',
      useCdn: false,
      studioBasePath: '/admin',
    }),
    sitemap({
      filter: (page) => {
        const rawPath = page.replace(productionSite, '').replace('https://techsteps.co.uk', '');
        const path = rawPath.replace(/\/$/, '') || '/';

        // Exclude system/studio, 404, sitemaps themselves, and non-canonical redirect aliases
        const excludedExactPaths = new Set([
          '/404',
          '/terms',
          '/cta-preview',
          '/cta-preview.html',
          '/certifications-accreditations',
          '/partners-associations',
          '/our-people-culture',
          '/people-culture',
          '/information-management',
          '/moving-relocation-services',
          '/book-pickup',
          '/services/book-pickup-services',
          '/insights/case-studies',
          '/case-studies',
          '/sitemap.xml',
          '/sitemap-index.xml',
          '/it-asset-management-services-uk',
          '/it-asset-management-services',
          '/it-asset-management',
          '/it-asset-management-uk',
          '/it-asset-tracking-services-uk',
          '/it-asset-tracking-uk',
          // Exclude legacy collection URLs since /...-services are canonical
          '/av-media-equipment-collection',
          '/computer-collection',
          '/laptop-collection',
          '/mobile-device-collection',
          '/monitor-screen-collection',
          '/printer-copier-collection',
          '/server-collection',
          // Exclude single-level division aliases under /services/.
          // Note: /services/information-management IS canonical (/information-management 301s to it).
          // Redirect-only pages (served as 301 by the server)
          '/it-support/office-relocation',
          '/it-support/desktop-laptop-support',
          '/services/av-media-equipment-collection-services',
          '/services/it-lifecycle',
          '/services/it-lifecycle-services-destruction',
          '/services/moving-relocation-services',
          '/services/secure-destruction',
          '/services/secure-shredding-document-integrity',
        ]);

        if (excludedExactPaths.has(path) || path.startsWith('/admin') || path.startsWith('/studio') || path.startsWith('/collection/')) {
          return false;
        }

        // Canonical services filtering (/services/[slug])
        if (path.startsWith('/services/')) {
          const parts = path.split('/').filter(Boolean); // ['services', ...]

          // Canonical service routes: /services/[serviceSlug]
          if (parts.length === 2) {
            const serviceSlug = parts[1];

            const canonicalServiceSlugs = new Set([
              // 1. Information Management
              'information-management',
              'digital-mailroom-services',
              'document-management-services',
              'document-scanning-services',
              'document-storage-services',
              'heritage-storage-services',
              'tape-media-storage-services',
              'vault-storage-services',

              // 2. IT Lifecycle Services & Destruction
              'it-asset-disposition-services',
              'it-asset-tracking-services',
              'remarketing-recycling-services',
              'secure-collection-services',
              'secure-it-disposal-services',
              'ultra-secure-hard-drive-destruction-services',

              // 3. Secure Shredding & Document Integrity
              'cardboard-recycling-services',
              'disposal-services',
              'dry-mixed-recycling-services',
              'home-shredding-services',
              'off-site-shredding-services',
              'on-site-shredding-services',
              'product-shredding-services',
              'simpler-recycling-services',

              // 4. Moving & Relocation Services
              'relocation',
              'business-relocations-services',
              'europe-international-domestic-moves-services',
              'heritage-relocations-storage-services',
              'it-relocations-specialist-services',
              'laboratory-relocations-storage-services',
              'project-management-services',

              // IT Equipment Collection Overview
              'collection',
            ]);

            return canonicalServiceSlugs.has(serviceSlug);
          }

          // Exclude hierarchical aliases from sitemap since /services/[slug] is canonical
          return false;
        }

        // Canonical insights filtering
        if (path.startsWith('/insights/')) {
          const parts = path.split('/').filter(Boolean); // ['insights', ...]

          const validInsightCategories = new Set([
            'blogs',
            'brochure',
            'whitepapers',
            'community',
            'awards-milestones',
            'company-announcements',
            'impact-metrics',
            'achievements',
          ]);

          // Level 1: /insights/[param]
          if (parts.length === 2) {
            const catSlug = parts[1];
            // Only keep real category archive pages; exclude single-level post redirects
            return validInsightCategories.has(catSlug);
          }

          // Level 2: /insights/[category]/[postSlug]
          if (parts.length === 3) {
            const catSlug = parts[1];
            const postSlug = parts[2];

            if (!validInsightCategories.has(catSlug)) {
              return false;
            }

            // Exclude raw 24-hex-char MongoDB ObjectIDs
            if (/^[a-f0-9]{24}$/i.test(postSlug)) {
              return false;
            }

            return true;
          }

          return false;
        }

        return true;
      },

      serialize(item) {
        const path = item.url.replace(productionSite, '').replace('https://techsteps.co.uk', '');
        if (path === '' || path === '/') {
          item.changefreq = EnumChangefreq.DAILY;
          item.priority = 1.0;
        } else if (
          path.startsWith('/services') ||
          path.startsWith('/sectors') ||
          path === '/it-lifecycle-services-destruction' ||
          path === '/secure-shredding-document-integrity' ||
          path === '/moving-relocation-services' ||
          path === '/av-media-equipment-collection-services' ||
          path === '/computer-collection-services' ||
          path === '/laptop-collection-services' ||
          path === '/mobile-device-collection-services' ||
          path === '/monitor-screen-collection-services' ||
          path === '/printer-copier-collection-services' ||
          path === '/server-collection-services'
        ) {
          item.changefreq = EnumChangefreq.WEEKLY;
          item.priority = 0.9;
        } else if (path.startsWith('/insights') || path.startsWith('/case-studies')) {
          item.changefreq = EnumChangefreq.WEEKLY;
          item.priority = 0.8;
        } else if (
          path === '/about-us' ||
          path === '/contact' ||
          path === '/sustainability' ||
          path === '/request-a-quote' ||
          path === '/investors'
        ) {
          item.changefreq = EnumChangefreq.WEEKLY;
          item.priority = 0.8;
        } else if (
          path === '/privacy-policy' ||
          path === '/cookie-policy' ||
          path === '/terms-and-conditions' ||
          path === '/accessibility' ||
          path === '/modern-slavery-statement' ||
          path === '/environmental-policy' ||
          path === '/information-security-policy'
        ) {
          item.changefreq = EnumChangefreq.MONTHLY;
          item.priority = 0.4;
        } else {
          item.changefreq = EnumChangefreq.MONTHLY;
          item.priority = 0.7;
        }
        return item;
      }
    })
  ],
  vite: {
    plugins: [
      tailwindcss(),
      {
        name: 'dev-api-middleware',
        configureServer(server) {
          server.middlewares.use((req, res, next) => {
            const rawUrl = req.url ? req.url.split('?')[0] : '';

            // Handle /api/contact in dev server
            if (rawUrl === '/api/contact' || rawUrl === '/api/contact/') {
              res.setHeader('Access-Control-Allow-Origin', '*');
              res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
              res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

              if (req.method === 'OPTIONS') {
                res.statusCode = 204;
                res.end();
                return;
              }

              if (req.method === 'POST') {
                let body = '';
                req.on('data', (chunk) => {
                  body += chunk;
                });
                req.on('end', async () => {
                  try {
                    const data = JSON.parse(body || '{}');
                    const { sendContactEmail } = require('./scripts/mail-service.cjs');
                    const result = await sendContactEmail(data);
                    res.setHeader('Content-Type', 'application/json');
                    res.statusCode = 200;
                    res.end(
                      JSON.stringify({
                        success: true,
                        message:
                          data.formType === 'collection'
                            ? 'Your collection request has been sent successfully.'
                            : 'Your enquiry has been sent successfully.',
                        reference: result.reference,
                      })
                    );
                  } catch (err) {
                    if (!['SMTP_CONFIG_MISSING', 'SMTP_CONFIG_INVALID'].includes(err?.code)) {
                      console.error('Dev API /api/contact error:', {
                        code: err?.code,
                        message: err?.message,
                      });
                    }
                    res.setHeader('Content-Type', 'application/json');
                    res.statusCode = 500;
                    res.end(
                      JSON.stringify({
                        success: false,
                        message: err.message || 'Error processing email.',
                      })
                    );
                  }
                });
                return;
              }
            }

            if (rawUrl === '/api/newsletter/subscribe' && req.method === 'POST') {
              res.setHeader('Content-Type', 'application/json');
              res.statusCode = 200;
              res.end(JSON.stringify({ success: true, message: 'Subscribed successfully!' }));
              return;
            }
            next();
          });
        }
      }
    ],
    resolve: {
      dedupe: ['react', 'react-dom']
    },
    optimizeDeps: {
      include: ['react', 'react-dom', 'react/jsx-runtime', 'react/jsx-dev-runtime'],
      exclude: ['maplibre-gl']
    },
    define: {
      // Fixes the "process is not defined" error in client-side code
      'process.env': {}
    }
  }
});