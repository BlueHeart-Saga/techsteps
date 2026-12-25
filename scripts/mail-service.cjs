/**
 * Techsteps Mail Service
 * Powered by Hostinger SMTP
 * Handles internal notifications and customer auto-thanks confirmations.
 */
const fs = require('fs');
const path = require('path');
const nodemailer = require('nodemailer');

const FONT_STACK = "'Segoe UI', -apple-system, BlinkMacSystemFont, Roboto, 'Helvetica Neue', Arial, sans-serif";
const EMAIL_ASSETS_BASE_URL = 'https://techsteps.co.uk/images/email';
const SINGLE_EMAIL_PATTERN = /^[^\s@,;<>"'()\\]+@[^\s@,;<>"'()\\]+\.[a-z]{2,}$/i;

const BRAND_LOGO_ASSET = {
  filename: 'brand-logo.png',
  cid: 'brand-logo@techsteps.co.uk',
};

const SOCIAL_ICONS = [
  {
    key: 'facebook',
    filename: 'social-facebook.png',
    cid: 'social-facebook@techsteps.co.uk',
    href: 'https://www.facebook.com/profile.php?id=61584942775645',
    title: 'Facebook',
    alt: 'Facebook',
  },
  {
    key: 'website',
    filename: 'social-website.png',
    cid: 'social-website@techsteps.co.uk',
    href: 'https://www.techsteps.co.uk/',
    title: 'Techsteps Official Website',
    alt: 'Website',
  },
  {
    key: 'linkedin',
    filename: 'social-linkedin.png',
    cid: 'social-linkedin@techsteps.co.uk',
    href: 'https://www.linkedin.com/company/techsteps-uk/posts/?feedView=all',
    title: 'LinkedIn',
    alt: 'LinkedIn',
  },
  {
    key: 'instagram',
    filename: 'social-instagram.png',
    cid: 'social-instagram@techsteps.co.uk',
    href: 'https://www.instagram.com/techsteps_official/',
    title: 'Instagram',
    alt: 'Instagram',
  },
];

// =========================================================================
// SANITISATION & ASSET RESOLUTION HELPERS
// =========================================================================

function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function escapeHtmlWithBreaks(str) {
  return escapeHtml(str).replace(/\r\n|\r|\n/g, '<br/>');
}

function sanitizeHeaderText(str, fallback = '') {
  const cleaned = String(str ?? '')
    .replace(/[\r\n\t\u0000-\u001F\u007F]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return cleaned || fallback;
}

function sanitizeEmailAddress(str) {
  const cleaned = String(str ?? '').replace(/[\r\n\t\u0000-\u001F\u007F]/g, '').trim();
  return SINGLE_EMAIL_PATTERN.test(cleaned) ? cleaned : '';
}

function sanitizeTelHref(str) {
  return String(str ?? '').replace(/[^+\d]/g, '');
}

function resolveEmailAssetPath(filename) {
  const candidates = [
    path.join(__dirname, 'images', 'email', filename),
    path.join(__dirname, '..', 'public', 'images', 'email', filename),
  ];
  return candidates.find((filePath) => fs.existsSync(filePath)) || null;
}

function getSocialIconAttachments() {
  const resolved = SOCIAL_ICONS.map((icon) => ({
    icon,
    filePath: resolveEmailAssetPath(icon.filename),
  }));
  if (resolved.some((item) => !item.filePath)) return [];
  return resolved.map(({ icon, filePath }) => ({
    filename: icon.filename,
    path: filePath,
    cid: icon.cid,
    contentDisposition: 'inline',
  }));
}

function getEmailInlineAttachments() {
  const social = getSocialIconAttachments();
  const logoPath = resolveEmailAssetPath(BRAND_LOGO_ASSET.filename);
  const logoAttachments = logoPath
    ? [{
        filename: BRAND_LOGO_ASSET.filename,
        path: logoPath,
        cid: BRAND_LOGO_ASSET.cid,
        contentDisposition: 'inline',
      }]
    : [];
  return {
    useCid: social.length === SOCIAL_ICONS.length,
    useLogoCid: logoAttachments.length === 1,
    attachments: [...logoAttachments, ...social],
  };
}

// =========================================================================
// SMTP CONFIGURATION
// =========================================================================

function getSmtpConfig() {
  require('dotenv').config();

  const requiredVariables = [
    'SMTP_HOST',
    'SMTP_PORT',
    'SMTP_SECURE',
    'SMTP_USER',
    'SMTP_PASS',
    'SMTP_FROM',
    'FORM_RECEIVER_EMAIL',
  ];
  const missingVariables = requiredVariables.filter((name) => !process.env[name]?.trim());

  if (missingVariables.length > 0) {
    console.error(
      '[Techsteps Mail] Missing required environment variables:',
      missingVariables.join(', '),
    );
    const error = new Error('Unable to send your request right now.');
    error.code = 'SMTP_CONFIG_MISSING';
    error.missingVariables = missingVariables;
    throw error;
  }

  const port = Number(process.env.SMTP_PORT);
  const secureValue = process.env.SMTP_SECURE.trim().toLowerCase();
  const invalidVariables = [];

  if (!Number.isInteger(port) || ![465, 587].includes(port)) {
    invalidVariables.push('SMTP_PORT');
  }
  if (!['true', 'false'].includes(secureValue)) {
    invalidVariables.push('SMTP_SECURE');
  } else if ((port === 465 && secureValue !== 'true') || (port === 587 && secureValue !== 'false')) {
    invalidVariables.push('SMTP_SECURE');
  }

  if (invalidVariables.length > 0) {
    console.error(
      '[Techsteps Mail] Invalid SMTP configuration variables:',
      [...new Set(invalidVariables)].join(', '),
    );
    const error = new Error('Unable to send your request right now.');
    error.code = 'SMTP_CONFIG_INVALID';
    throw error;
  }

  return {
    host: process.env.SMTP_HOST.trim(),
    port,
    secure: secureValue === 'true',
    user: process.env.SMTP_USER.trim(),
    pass: process.env.SMTP_PASS,
    from: process.env.SMTP_FROM.trim(),
    receiver: process.env.FORM_RECEIVER_EMAIL.trim(),
  };
}

function createTransporter(config = getSmtpConfig()) {
  return nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    auth: {
      user: config.user,
      pass: config.pass,
    },
    connectionTimeout: 15000,
    greetingTimeout: 15000,
    socketTimeout: 20000,
  });
}

// =========================================================================
// SHARED EMAIL COMPONENTS (Header, Cards, Footer, Shell)
// =========================================================================

function renderEmailHeader({ useLogoCid = false } = {}) {
  const logoSrc = useLogoCid
    ? `cid:${BRAND_LOGO_ASSET.cid}`
    : `${EMAIL_ASSETS_BASE_URL}/${BRAND_LOGO_ASSET.filename}`;

  return `
    <!-- Header: Logo & Tagline -->
    <tr>
      <td style="padding:24px 32px 18px 32px; background-color:#FFFFFF;">
        <table width="100%" border="0" cellpadding="0" cellspacing="0" role="presentation">
          <tr>
            <td align="left" valign="middle">
              <table border="0" cellpadding="0" cellspacing="0" role="presentation">
                <tr>
                  <td valign="middle" width="34">
                    <img src="${logoSrc}" width="34" height="34" alt="Techsteps" style="display:block; width:34px; height:34px; border:0; outline:none; text-decoration:none;" />
                  </td>
                  <td valign="middle" style="padding-left:10px; white-space:nowrap;">
                    <div style="font-size:22px; font-weight:700; letter-spacing:-0.03em; line-height:1; font-family:${FONT_STACK};">
                      <span style="color:#146B5C;">Tech</span><span style="color:#0F172A;">steps</span>
                    </div>
                  </td>
                </tr>
              </table>
            </td>
            <td align="right" valign="middle" style="padding-left:12px;">
              <div style="font-size:12px; font-weight:600; color:#146B5C; letter-spacing:0.02em; line-height:1.3; font-family:${FONT_STACK};">
                Sustainable IT Asset Lifecycle &amp; Security
              </div>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  `;
}

function renderFooter({ useCid = false } = {}) {
  const copyrightYear = Math.max(2026, new Date().getFullYear());
  const socialCells = SOCIAL_ICONS.map((icon) => {
    const src = useCid ? `cid:${icon.cid}` : `${EMAIL_ASSETS_BASE_URL}/${icon.filename}`;
    return `
            <td style="padding:0 6px;" align="center" valign="middle">
              <a href="${icon.href}" target="_blank" title="${icon.title}" style="text-decoration:none; display:inline-block; font-size:11px; color:#146B5C; font-weight:600; font-family:${FONT_STACK};">
                <img src="${src}" width="28" height="28" alt="${icon.alt}" style="display:block; width:28px; height:28px; border:0; outline:none; text-decoration:none;" />
              </a>
            </td>`;
  }).join('');

  return `
    <!-- Footer: Social, Centered Legal Links & Corporate Details -->
    <tr>
      <td style="background-color:#FAFCFA; border-top:1px solid #EBF2EC; padding:26px 32px; text-align:center;">
        <!-- Social Icons (Crisp Real PNG Icons, CID-embedded when sent via SMTP) -->
        <table align="center" border="0" cellpadding="0" cellspacing="0" role="presentation" style="margin:0 auto 16px auto;">
          <tr>${socialCells}
          </tr>
        </table>

        <!-- Centered Legal Page Links -->
        <table align="center" border="0" cellpadding="0" cellspacing="0" role="presentation" style="margin:0 auto 10px auto;">
          <tr>
            <td align="center" style="font-size:12px; font-weight:600; color:#64748B; font-family:${FONT_STACK}; text-align:center; line-height:1.6;">
              <a href="https://techsteps.co.uk/privacy-policy" target="_blank" style="color:#64748B; text-decoration:underline;">Privacy Notice</a>
              <span style="color:#CBD5E1; margin:0 8px;">&bull;</span>
              <a href="https://techsteps.co.uk/terms-and-conditions" target="_blank" style="color:#64748B; text-decoration:underline;">Terms of Collection</a>
              <span style="color:#CBD5E1; margin:0 8px;">&bull;</span>
              <a href="https://techsteps.co.uk/information-security-policy" target="_blank" style="color:#64748B; text-decoration:underline;">Information Security</a>
              <span style="color:#CBD5E1; margin:0 8px;">&bull;</span>
              <a href="https://techsteps.co.uk/cookie-policy" target="_blank" style="color:#64748B; text-decoration:underline;">Cookie Policy</a>
            </td>
          </tr>
        </table>

        <!-- Centered Corporate Details & Copyright -->
        <div style="font-size:11px; font-weight:400; color:#94A3B8; text-align:center; line-height:1.6; font-family:${FONT_STACK};">
          Techsteps UK Limited &bull; Logistics Park, Crossways Boulevard, Dartford, Kent DA2 6QJ<br/>
          Sustainable IT Asset Lifecycle, Secure Data Destruction &amp; Hardware Recovery<br/>
          &copy; ${copyrightYear} Techsteps UK Limited. All rights reserved.
        </div>
      </td>
    </tr>
  `;
}

function wrapEmailDocument({ title, preheader = '', bodyHtml, useCid = false, useLogoCid = false }) {
  const safePreheader = preheader
    ? `<div style="display:none; font-size:1px; color:#F4F7F4; line-height:1px; max-height:0px; max-width:0px; opacity:0; overflow:hidden;">${escapeHtml(preheader)}</div>`
    : '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <title>${escapeHtml(title)}</title>
</head>
<body style="margin:0; padding:0; background-color:#F4F7F4; font-family:${FONT_STACK}; -webkit-font-smoothing:antialiased; color:#12181A;">
  ${safePreheader}
  <table width="100%" border="0" cellpadding="0" cellspacing="0" role="presentation" style="background-color:#F4F7F4;">
    <tr>
      <td align="center" style="padding:32px 12px;">
        <table width="100%" border="0" cellpadding="0" cellspacing="0" role="presentation" style="max-width:660px; background-color:#FFFFFF; border-radius:14px; overflow:hidden; border:1px solid #D9E4D9; box-shadow:0 6px 24px rgba(15,23,42,0.06);">
          ${renderEmailHeader({ useLogoCid })}
          ${bodyHtml}
          ${renderFooter({ useCid })}
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function renderStatusBar({ label, ref, badgeText }) {
  return `
    <tr>
      <td style="padding:0 32px 18px 32px; background-color:#FFFFFF;">
        <table width="100%" border="0" cellpadding="0" cellspacing="0" role="presentation" style="background-color:#F8FAF9; border:1px solid #E2E8F0; border-radius:8px;">
          <tr>
            <td align="left" valign="middle" style="padding:10px 0 10px 16px;">
              <span style="font-size:11px; font-weight:600; text-transform:uppercase; letter-spacing:0.08em; color:#64748B; font-family:${FONT_STACK};">${label}:</span>
              <span style="font-size:14px; font-weight:600; color:#146B5C; font-family:Consolas, Monaco, monospace; margin-left:8px;">#${ref}</span>
            </td>
            <td align="right" valign="middle" style="padding:10px 16px 10px 0;">
              <span style="display:inline-block; background-color:#E1F4EC; color:#146B5C; font-size:11px; font-weight:600; padding:4px 12px; border-radius:9999px; letter-spacing:0.02em; font-family:${FONT_STACK};">${badgeText}</span>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  `;
}

function renderDetailCell(label, valueHtml, { paddingBottom = '14px', paddingSide = 'right', accent = false } = {}) {
  const sidePadding = paddingSide === 'left' ? 'padding-left:8px;' : 'padding-right:8px;';
  const valueColor = accent ? '#146B5C' : '#0F172A';
  return `
    <td width="50%" valign="top" style="padding-bottom:${paddingBottom}; ${sidePadding}">
      <div style="font-size:11px; font-weight:600; text-transform:uppercase; letter-spacing:0.06em; color:#64748B; margin-bottom:3px;">
        ${label}
      </div>
      <div style="font-size:13.5px; font-weight:600; color:${valueColor}; line-height:1.4; word-break:break-word;">
        ${valueHtml}
      </div>
    </td>`;
}

function renderQuotedMessageCard({ heading, bodyHtml }) {
  return `
    <tr>
      <td style="padding-top:14px;">
        <table width="100%" border="0" cellpadding="0" cellspacing="0" role="presentation" style="background-color:#FFFFFF; border:1px solid #D4ECE1; border-radius:10px;">
          <tr>
            <td style="padding:14px 16px;">
              <div style="font-size:11px; font-weight:600; text-transform:uppercase; letter-spacing:0.06em; color:#146B5C; margin-bottom:6px; font-family:${FONT_STACK};">
                ${heading}
              </div>
              <div style="font-size:13px; font-weight:400; font-style:italic; color:#334155; line-height:1.6; font-family:${FONT_STACK}; word-break:break-word;">
                &ldquo;${bodyHtml}&rdquo;
              </div>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  `;
}

function renderUrgentDeskBox() {
  return `
    <tr>
      <td style="padding:0 32px 24px 32px; background-color:#FFFFFF;">
        <table width="100%" border="0" cellpadding="0" cellspacing="0" role="presentation" style="background-color:#F0FAF7; border:1px solid #BFEADF; border-radius:10px;">
          <tr>
            <td align="center" style="padding:14px 18px; text-align:center;">
              <div style="font-size:13px; font-weight:600; color:#334155; line-height:1.5; font-family:${FONT_STACK};">
                Urgent request or immediate booking? Call our direct logistics desk at <a href="tel:+441784640216" style="color:#146B5C; font-weight:600; text-decoration:none;">+44 1784 640216</a> or reply directly to this email.
              </div>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  `;
}

function renderInternalBanner({ kicker, title, ref }) {
  return `
    <tr>
      <td style="padding:10px 32px 18px 32px; background-color:#FFFFFF;">
        <table width="100%" border="0" cellpadding="0" cellspacing="0" role="presentation" style="background-color:#0F172A; border-radius:10px;">
          <tr>
            <td align="left" valign="top" style="padding:16px 12px 16px 20px;">
              <div style="font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:0.08em; color:#B8EC4C; font-family:${FONT_STACK};">
                ${kicker}
              </div>
              <div style="font-size:18px; font-weight:800; color:#FFFFFF; margin-top:2px; font-family:${FONT_STACK};">
                ${title}
              </div>
            </td>
            <td align="right" valign="top" style="padding:16px 20px 16px 0; white-space:nowrap;">
              <div style="display:inline-block; background-color:#1E293B; border:1px solid #334155; border-radius:6px; padding:4px 10px; font-size:12px; font-weight:800; font-family:Consolas, Monaco, monospace; color:#FFFFFF;">
                #${ref}
              </div>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  `;
}

function renderInternalKeyValueTable(rows) {
  const rowsHtml = rows.map(({ label, valueHtml, valueColor = '#0F172A', alignTop = false }, idx) => {
    const bgStyle = idx % 2 === 0 ? ' style="background-color:#F8FAF9;"' : '';
    const vAlign = alignTop ? ' vertical-align:top;' : '';
    return `
      <tr${bgStyle}>
        <td width="35%" style="padding:8px; color:#64748B; font-weight:600;${vAlign}">${label}:</td>
        <td width="65%" style="padding:8px; color:${valueColor}; font-weight:600; line-height:1.4; word-break:break-word;${vAlign}">${valueHtml}</td>
      </tr>`;
  }).join('');

  return `<table width="100%" border="0" cellpadding="0" cellspacing="0" role="presentation" style="font-size:13.5px; font-family:${FONT_STACK};">${rowsHtml}</table>`;
}

function collectCollectionAssetEntries(data) {
  const countFields = [
    ['computers', 'Desktop PCs & Towers', 'PCs'],
    ['desktops', 'Desktop PCs & Towers', 'Desktop PCs'],
    ['laptops', 'Laptops / MacBooks', 'Laptops'],
    ['chromebooks', 'Chromebooks', 'Chromebooks'],
    ['tablets', 'Tablets / iPads', 'Tablets'],
    ['servers', 'Servers & Storage Arrays', 'Servers'],
    ['monitors', 'Monitors & Screens', 'Monitors'],
    ['mobilePhones', 'Mobile Phones', 'Mobiles'],
    ['mobiles', 'Mobile Phones', 'Mobiles'],
    ['printers', 'Printers / Copiers', 'Printers'],
    ['itAssets', 'IT Assets / Networking', 'IT Assets'],
    ['drives', 'Hard Drives for Destruction', 'Hard Drives'],
  ];

  const entries = [];
  for (const [key, internalLabel, summaryUnit] of countFields) {
    const raw = data[key];
    if (raw && String(raw).trim() !== '' && String(raw).trim() !== '0') {
      const val = String(raw).trim();
      entries.push({
        label: internalLabel,
        value: val,
        summary: `${val} ${summaryUnit}`,
      });
    }
  }

  if (data.accessories && String(data.accessories).trim() !== '0') {
    entries.push({
      label: 'Accessories / Cabling',
      value: String(data.accessories).trim(),
      summary: 'Accessories',
    });
  }
  if (data.driveCount && String(data.driveCount).trim()) {
    entries.push({
      label: 'Drives / SSDs Count',
      value: String(data.driveCount).trim(),
      summary: `${String(data.driveCount).trim()} Drives/SSDs`,
    });
  }
  if (data.boxCount && String(data.boxCount).trim()) {
    entries.push({
      label: 'Courier Box Count',
      value: String(data.boxCount).trim(),
      summary: String(data.boxCount).trim(),
    });
  }
  if (data.disposalMethod && String(data.disposalMethod).trim()) {
    entries.push({
      label: 'Disposal Method / Services',
      value: String(data.disposalMethod).trim(),
      summary: null,
    });
  }
  if (data.otherText && String(data.otherText).trim()) {
    entries.push({
      label: 'Other Assets',
      value: String(data.otherText).trim(),
      summary: null,
    });
  }
  if (data.details && String(data.details).trim()) {
    entries.push({
      label: 'Item Details',
      value: String(data.details).trim(),
      summary: String(data.details).trim(),
    });
  }

  const summaryItems = entries.map((e) => e.summary).filter(Boolean);
  return {
    entries,
    summaryText: summaryItems.length > 0 ? summaryItems.join(', ') : 'Corporate hardware & IT equipment',
  };
}

// =========================================================================
// HTML TEMPLATE: CUSTOMER AUTO-THANKS CONFIRMATION (CONTACT)
// =========================================================================
function generateCustomerContactConfirmationHtml(data = {}, options = {}) {
  const ref = escapeHtml(data.reference || 'TS-ENQ-88219');
  const rawName = String(data.name || 'Valued Client').trim() || 'Valued Client';
  const firstName = escapeHtml(rawName.split(/\s+/)[0] || 'there');
  const fullName = escapeHtml(rawName);
  const company = escapeHtml(data.company || 'Not specified');
  const email = escapeHtml(data.email || 'Not provided');
  const phone = escapeHtml(data.phone || 'Not provided');
  const subject = escapeHtml(data.subject || 'IT Equipment Collection & Data Sanitisation');
  const rawMessage = String(data.message || '').trim();
  const messageHtml = rawMessage
    ? escapeHtmlWithBreaks(rawMessage)
    : 'No specific message text provided.';

  const bodyHtml = `
          <!-- Headline & Intro Paragraph -->
          <tr>
            <td style="padding:10px 32px 16px 32px; background-color:#FFFFFF;">
              <h1 style="margin:0 0 10px 0; font-size:24px; font-weight:700; color:#0F172A; line-height:1.25; letter-spacing:-0.02em; font-family:${FONT_STACK};">
                Thank you for contacting Techsteps!
              </h1>
              <p style="margin:0; font-size:14px; font-weight:400; color:#475569; line-height:1.6; font-family:${FONT_STACK};">
                We've received your message and enquiry. A dedicated IT lifecycle and sustainability specialist is reviewing your requirements and will get back to you shortly.
              </p>
            </td>
          </tr>

          ${renderStatusBar({ label: 'TICKET REFERENCE', ref, badgeText: 'Enquiry Received' })}

          <!-- Salutation & Context Paragraph -->
          <tr>
            <td style="padding:0 32px 18px 32px; background-color:#FFFFFF;">
              <div style="font-size:15px; font-weight:600; color:#0F172A; margin-bottom:8px; font-family:${FONT_STACK};">
                Hi ${firstName},
              </div>
              <p style="margin:0; font-size:13.5px; font-weight:400; color:#334155; line-height:1.6; font-family:${FONT_STACK};">
                Thank you for reaching out to <strong style="color:#0F172A; font-weight:600;">Techsteps UK</strong>. Whether you have questions regarding our IT asset disposition, secure data destruction, or scheduling a free corporate hardware collection, our compliance and operations team is here to assist.
              </p>
            </td>
          </tr>

          <!-- Contact Details & Inquiry Summary Card (Soft Mint) -->
          <tr>
            <td style="padding:0 32px 24px 32px; background-color:#FFFFFF;">
              <table width="100%" border="0" cellpadding="0" cellspacing="0" role="presentation" style="background-color:#F0FAF5; border:1px solid #D6EFE5; border-radius:12px;">
                <tr>
                  <td style="padding:20px;">
                    <table width="100%" border="0" cellpadding="0" cellspacing="0" role="presentation">
                      <tr>
                        <td valign="middle">
                          <div style="font-size:14.5px; font-weight:600; color:#0F172A; font-family:${FONT_STACK};">
                            Your Contact Details &amp; Inquiry Summary
                          </div>
                          <div style="font-size:11px; font-weight:400; color:#64748B; margin-top:2px; font-family:${FONT_STACK};">
                            Information submitted via Techsteps Contact Form
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding:12px 0 14px 0;">
                          <div style="border-bottom:1px solid #D8EFE4; height:1px; line-height:1px;">&nbsp;</div>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <table width="100%" border="0" cellpadding="0" cellspacing="0" role="presentation" style="font-size:13px; font-family:${FONT_STACK};">
                            <tr>
                              ${renderDetailCell('FULL NAME', fullName, { paddingSide: 'right' })}
                              ${renderDetailCell('ORGANISATION', company, { paddingSide: 'left' })}
                            </tr>
                            <tr>
                              ${renderDetailCell('EMAIL ADDRESS', email, { paddingSide: 'right' })}
                              ${renderDetailCell('CONTACT PHONE', phone, { paddingSide: 'left' })}
                            </tr>
                            <tr>
                              <td colspan="2" valign="top">
                                <div style="font-size:11px; font-weight:600; text-transform:uppercase; letter-spacing:0.06em; color:#64748B; margin-bottom:3px;">
                                  PRIMARY INTEREST / SERVICE
                                </div>
                                <div style="font-size:13.5px; font-weight:600; color:#146B5C;">
                                  ${subject}
                                </div>
                              </td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                      ${renderQuotedMessageCard({ heading: 'SUBMITTED MESSAGE', bodyHtml: messageHtml })}
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          ${renderUrgentDeskBox()}
  `;

  return wrapEmailDocument({
    title: `Thank You for Contacting Techsteps - #${ref}`,
    preheader: `We have received your Techsteps enquiry (#${ref}). Our specialist team will respond shortly.`,
    bodyHtml,
    useCid: Boolean(options.useCid),
    useLogoCid: Boolean(options.useLogoCid),
  });
}

// =========================================================================
// HTML TEMPLATE: CUSTOMER AUTO-THANKS CONFIRMATION (COLLECTION)
// =========================================================================
function generateCustomerCollectionConfirmationHtml(data = {}, options = {}) {
  const ref = escapeHtml(data.reference || 'TS-COL-88219');
  const rawName = String(data.name || 'Valued Client').trim() || 'Valued Client';
  const firstName = escapeHtml(rawName.split(/\s+/)[0] || 'there');
  const fullName = escapeHtml(rawName);
  const company = escapeHtml(data.company || 'Not specified');
  const email = escapeHtml(data.email || 'Not provided');
  const phone = escapeHtml(data.phone || 'Not provided');
  const addressHtml = escapeHtmlWithBreaks(data.address || 'Not specified');
  const collectionDate = escapeHtml(data.collectionDate || data.preferredDate || 'Flexible / As soon as possible');
  const rawNotes = String(data.notes || data.message || data.details || '').trim();
  const notesHtml = rawNotes ? escapeHtmlWithBreaks(rawNotes) : '';
  const { summaryText } = collectCollectionAssetEntries(data);
  const assetsSummaryText = escapeHtml(summaryText);

  const bodyHtml = `
          <!-- Headline & Intro Paragraph -->
          <tr>
            <td style="padding:10px 32px 16px 32px; background-color:#FFFFFF;">
              <h1 style="margin:0 0 10px 0; font-size:24px; font-weight:700; color:#0F172A; line-height:1.25; letter-spacing:-0.02em; font-family:${FONT_STACK};">
                Thank you for booking your Techsteps collection!
              </h1>
              <p style="margin:0; font-size:14px; font-weight:400; color:#475569; line-height:1.6; font-family:${FONT_STACK};">
                We've received your collection booking. A dedicated IT logistics and compliance coordinator is reviewing your requirements and will confirm your pickup window shortly.
              </p>
            </td>
          </tr>

          ${renderStatusBar({ label: 'BOOKING REFERENCE', ref, badgeText: 'Booking Logged' })}

          <!-- Salutation & Context Paragraph -->
          <tr>
            <td style="padding:0 32px 18px 32px; background-color:#FFFFFF;">
              <div style="font-size:15px; font-weight:600; color:#0F172A; margin-bottom:8px; font-family:${FONT_STACK};">
                Hi ${firstName},
              </div>
              <p style="margin:0; font-size:13.5px; font-weight:400; color:#334155; line-height:1.6; font-family:${FONT_STACK};">
                Thank you for choosing <strong style="color:#0F172A; font-weight:600;">Techsteps UK</strong>. Whether you have redundant laptops, desktop PCs, server infrastructure, or require secure data destruction, our secure logistics team is coordinating your booking.
              </p>
            </td>
          </tr>

          <!-- Booking & Collection Summary Card (Soft Mint) -->
          <tr>
            <td style="padding:0 32px 24px 32px; background-color:#FFFFFF;">
              <table width="100%" border="0" cellpadding="0" cellspacing="0" role="presentation" style="background-color:#F0FAF5; border:1px solid #D6EFE5; border-radius:12px;">
                <tr>
                  <td style="padding:20px;">
                    <table width="100%" border="0" cellpadding="0" cellspacing="0" role="presentation">
                      <tr>
                        <td valign="middle">
                          <div style="font-size:14.5px; font-weight:600; color:#0F172A; font-family:${FONT_STACK};">
                            Your Contact Details &amp; Collection Summary
                          </div>
                          <div style="font-size:11px; font-weight:400; color:#64748B; margin-top:2px; font-family:${FONT_STACK};">
                            Information submitted via Techsteps Collection Booking Form
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding:12px 0 14px 0;">
                          <div style="border-bottom:1px solid #D8EFE4; height:1px; line-height:1px;">&nbsp;</div>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <table width="100%" border="0" cellpadding="0" cellspacing="0" role="presentation" style="font-size:13px; font-family:${FONT_STACK};">
                            <tr>
                              ${renderDetailCell('FULL NAME', fullName, { paddingSide: 'right' })}
                              ${renderDetailCell('ORGANISATION', company, { paddingSide: 'left' })}
                            </tr>
                            <tr>
                              ${renderDetailCell('EMAIL ADDRESS', email, { paddingSide: 'right' })}
                              ${renderDetailCell('CONTACT PHONE', phone, { paddingSide: 'left' })}
                            </tr>
                            <tr>
                              ${renderDetailCell('COLLECTION ADDRESS', addressHtml, { paddingSide: 'right' })}
                              ${renderDetailCell('PREFERRED DATE', collectionDate, { paddingSide: 'left' })}
                            </tr>
                            <tr>
                              <td colspan="2" valign="top">
                                <div style="font-size:11px; font-weight:600; text-transform:uppercase; letter-spacing:0.06em; color:#64748B; margin-bottom:3px;">
                                  EQUIPMENT / SERVICE SCOPE
                                </div>
                                <div style="font-size:13.5px; font-weight:600; color:#146B5C;">
                                  ${assetsSummaryText}
                                </div>
                              </td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                      ${notesHtml ? renderQuotedMessageCard({ heading: 'SUBMITTED NOTES &amp; INSTRUCTIONS', bodyHtml: notesHtml }) : ''}
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          ${renderUrgentDeskBox()}
  `;

  return wrapEmailDocument({
    title: `Thank You for Booking Your Techsteps Collection - #${ref}`,
    preheader: `Your Techsteps collection booking (#${ref}) is logged. We will confirm your pickup window shortly.`,
    bodyHtml,
    useCid: Boolean(options.useCid),
    useLogoCid: Boolean(options.useLogoCid),
  });
}

// =========================================================================
// HTML TEMPLATE: INTERNAL CONTACT ENQUIRY NOTIFICATION
// =========================================================================
function generateContactHtml(data = {}, options = {}) {
  const ref = escapeHtml(data.reference || 'TS-ENQ-PENDING');
  const name = escapeHtml(data.name || 'Not provided');
  const company = escapeHtml(data.company || 'Not specified');
  const cleanEmail = sanitizeEmailAddress(data.email);
  const emailDisplay = escapeHtml(data.email || 'Not provided');
  const phoneDisplay = escapeHtml(data.phone || 'Not provided');
  const telHref = sanitizeTelHref(data.phone);
  const subject = escapeHtml(data.subject || 'General Website Enquiry');
  const messageHtml = escapeHtmlWithBreaks(data.message || 'No message content provided');

  const emailCellHtml = cleanEmail
    ? `<a href="mailto:${escapeHtml(cleanEmail)}" style="color:#146B5C; text-decoration:none;">${emailDisplay}</a>`
    : emailDisplay;
  const phoneCellHtml = telHref
    ? `<a href="tel:${escapeHtml(telHref)}" style="color:#0F172A; text-decoration:none;">${phoneDisplay}</a>`
    : phoneDisplay;

  const senderRows = renderInternalKeyValueTable([
    { label: 'Full Name', valueHtml: name },
    { label: 'Company / Organisation', valueHtml: company },
    { label: 'Email Address', valueHtml: emailCellHtml, valueColor: '#146B5C' },
    { label: 'Phone Number', valueHtml: phoneCellHtml },
    { label: 'Service / Subject', valueHtml: subject, valueColor: '#146B5C' },
  ]);

  const bodyHtml = `
          ${renderInternalBanner({ kicker: 'NEW WEBSITE ENQUIRY', title: subject, ref })}

          <!-- Sender Information Table -->
          <tr>
            <td style="padding:0 32px 20px 32px; background-color:#FFFFFF;">
              <div style="font-size:12px; font-weight:600; text-transform:uppercase; letter-spacing:0.06em; color:#146B5C; border-bottom:2px solid #E2E8F0; padding-bottom:6px; margin-bottom:14px; font-family:${FONT_STACK};">
                Sender &amp; Client Details
              </div>
              ${senderRows}
            </td>
          </tr>

          <!-- Message Body -->
          <tr>
            <td style="padding:0 32px 28px 32px; background-color:#FFFFFF;">
              <div style="font-size:12px; font-weight:600; text-transform:uppercase; letter-spacing:0.06em; color:#146B5C; border-bottom:2px solid #E2E8F0; padding-bottom:6px; margin-bottom:14px; font-family:${FONT_STACK};">
                Message Content
              </div>
              <div style="background-color:#F8FAF9; border:1px solid #E2E8F0; border-radius:10px; padding:18px 20px; font-size:13.5px; color:#1E293B; line-height:1.65; font-family:${FONT_STACK}; word-break:break-word;">
                ${messageHtml}
              </div>
            </td>
          </tr>
  `;

  return wrapEmailDocument({
    title: `TechSteps Contact Enquiry - #${ref}`,
    preheader: `New website enquiry (#${ref}) from ${String(data.name || 'Website Visitor')}: ${String(data.subject || 'General Enquiry')}`,
    bodyHtml,
    useCid: Boolean(options.useCid),
    useLogoCid: Boolean(options.useLogoCid),
  });
}

// =========================================================================
// HTML TEMPLATE: INTERNAL COLLECTION & BOOKING NOTIFICATION
// =========================================================================
function generateCollectionHtml(data = {}, options = {}) {
  const ref = escapeHtml(data.reference || 'TS-COL-PENDING');
  const serviceType = escapeHtml(data.serviceType || 'IT Asset Collection Booking');
  const name = escapeHtml(data.name || 'Not provided');
  const company = escapeHtml(data.company || 'Not specified');
  const cleanEmail = sanitizeEmailAddress(data.email);
  const emailDisplay = escapeHtml(data.email || 'Not provided');
  const phoneDisplay = escapeHtml(data.phone || 'Not provided');
  const telHref = sanitizeTelHref(data.phone);
  const addressHtml = escapeHtmlWithBreaks(data.address || 'Not provided');
  const outcome = escapeHtml(data.outcome || 'Not specified');
  const collectionDate = escapeHtml(data.collectionDate || data.preferredDate || 'Flexible / As soon as possible');
  const rawNotes = String(data.notes || data.message || data.details || '').trim();
  const notesHtml = rawNotes ? escapeHtmlWithBreaks(rawNotes) : 'None provided';

  const emailCellHtml = cleanEmail
    ? `<a href="mailto:${escapeHtml(cleanEmail)}" style="color:#146B5C; text-decoration:none;">${emailDisplay}</a>`
    : emailDisplay;
  const phoneCellHtml = telHref
    ? `<a href="tel:${escapeHtml(telHref)}" style="color:#0F172A; text-decoration:none;">${phoneDisplay}</a>`
    : phoneDisplay;

  const contactRows = renderInternalKeyValueTable([
    { label: 'Full Name', valueHtml: name },
    { label: 'Company / Organisation', valueHtml: company },
    { label: 'Email Address', valueHtml: emailCellHtml, valueColor: '#146B5C' },
    { label: 'Telephone', valueHtml: phoneCellHtml },
  ]);

  const logisticsRows = renderInternalKeyValueTable([
    { label: 'Collection Address', valueHtml: addressHtml, alignTop: true },
    { label: 'Preferred Date', valueHtml: collectionDate },
    { label: 'Required Outcome', valueHtml: outcome, valueColor: '#146B5C' },
  ]);

  const { entries } = collectCollectionAssetEntries(data);
  const assetTableContent = entries.length > 0
    ? `<table width="100%" border="0" cellpadding="0" cellspacing="0" role="presentation" style="font-size:13.5px; font-family:${FONT_STACK};">${entries
        .map(
          ({ label, value }) =>
            `<tr><td style="color:#64748B; padding:6px 0;">${escapeHtml(label)}:</td><td style="font-weight:700; color:#0F172A; padding:6px 0;">${escapeHtml(value)}</td></tr>`
        )
        .join('')}</table>`
    : `<div style="font-size:13px; color:#64748B; font-style:italic;">No specific counts enumerated (see notes below).</div>`;

  const bodyHtml = `
          ${renderInternalBanner({ kicker: 'COLLECTION BOOKING DISPATCH', title: serviceType, ref })}

          <!-- Contact Details -->
          <tr>
            <td style="padding:0 32px 18px 32px; background-color:#FFFFFF;">
              <div style="font-size:12px; font-weight:600; text-transform:uppercase; letter-spacing:0.06em; color:#146B5C; border-bottom:2px solid #E2E8F0; padding-bottom:6px; margin-bottom:14px; font-family:${FONT_STACK};">
                Client &amp; Contact Information
              </div>
              ${contactRows}
            </td>
          </tr>

          <!-- Logistics & Scheduling -->
          <tr>
            <td style="padding:0 32px 18px 32px; background-color:#FFFFFF;">
              <div style="font-size:12px; font-weight:600; text-transform:uppercase; letter-spacing:0.06em; color:#146B5C; border-bottom:2px solid #E2E8F0; padding-bottom:6px; margin-bottom:14px; font-family:${FONT_STACK};">
                Logistics &amp; Scheduling
              </div>
              ${logisticsRows}
            </td>
          </tr>

          <!-- Equipment Breakdown -->
          <tr>
            <td style="padding:0 32px 18px 32px; background-color:#FFFFFF;">
              <div style="font-size:12px; font-weight:600; text-transform:uppercase; letter-spacing:0.06em; color:#146B5C; border-bottom:2px solid #E2E8F0; padding-bottom:6px; margin-bottom:14px; font-family:${FONT_STACK};">
                Hardware &amp; Equipment Specified
              </div>
              <div style="background-color:#F8FAF9; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px;">
                ${assetTableContent}
              </div>
            </td>
          </tr>

          <!-- Notes -->
          <tr>
            <td style="padding:0 32px 28px 32px; background-color:#FFFFFF;">
              <div style="font-size:12px; font-weight:600; text-transform:uppercase; letter-spacing:0.06em; color:#146B5C; border-bottom:2px solid #E2E8F0; padding-bottom:6px; margin-bottom:14px; font-family:${FONT_STACK};">
                Special Instructions / Notes
              </div>
              <div style="background-color:#F8FAF9; border:1px solid #E2E8F0; border-radius:10px; padding:16px 18px; font-size:13.5px; color:#1E293B; line-height:1.6; font-family:${FONT_STACK}; word-break:break-word;">
                ${notesHtml}
              </div>
            </td>
          </tr>
  `;

  return wrapEmailDocument({
    title: `TechSteps Collection Request - #${ref}`,
    preheader: `Collection booking (#${ref}) from ${String(data.company || data.name || 'New Client')}`,
    bodyHtml,
    useCid: Boolean(options.useCid),
    useLogoCid: Boolean(options.useLogoCid),
  });
}

// =========================================================================
// EMAIL DISPATCH ORCHESTRATION
// =========================================================================
async function sendContactEmail(data = {}, { sendCustomerConfirmation = true } = {}) {
  const config = getSmtpConfig();
  const transporter = createTransporter(config);

  const isCollection = data.formType === 'collection';
  const reference = sanitizeHeaderText(
    data.reference,
    isCollection
      ? `TS-COL-${Math.floor(1000 + Math.random() * 9000)}`
      : `TS-ENQ-${Math.floor(1000 + Math.random() * 9000)}`
  );
  const templateData = { ...data, reference };

  const { useCid, useLogoCid, attachments } = getEmailInlineAttachments();
  const templateOptions = { useCid, useLogoCid };
  const replyToCustomer = sanitizeEmailAddress(data.email);

  let internalSubject;
  let internalHtml;
  let internalPlainText;

  let customerSubject;
  let customerHtml;
  let customerPlainText;

  if (isCollection) {
    const serviceTitle = sanitizeHeaderText(data.serviceType, 'IT Asset Collection Request');
    const clientLabel = sanitizeHeaderText(data.company || data.name, 'New Client');
    const { summaryText } = collectCollectionAssetEntries(templateData);

    internalSubject = `TechSteps ${serviceTitle} - #${reference} (${clientLabel})`;
    internalHtml = generateCollectionHtml(templateData, templateOptions);
    internalPlainText = [
      `Techsteps ${serviceTitle}`,
      `Reference: #${reference}`,
      '',
      `Name: ${data.name || ''}`,
      `Company: ${data.company || ''}`,
      `Email: ${data.email || ''}`,
      `Phone: ${data.phone || ''}`,
      `Address: ${data.address || ''}`,
      `Preferred Date: ${data.collectionDate || data.preferredDate || 'Flexible'}`,
      `Outcome: ${data.outcome || ''}`,
      `Equipment / Scope: ${summaryText}`,
      '',
      'Notes / Items:',
      data.notes || data.message || data.details || 'None provided',
    ].join('\n');

    customerSubject = `Thank you for booking your Techsteps collection! [Ref: #${reference}]`;
    customerHtml = generateCustomerCollectionConfirmationHtml(templateData, templateOptions);
    customerPlainText = [
      'Thank you for booking your Techsteps collection!',
      `Reference: #${reference}`,
      '',
      `Dear ${data.name || 'Valued Customer'},`,
      '',
      `Thank you for choosing Techsteps UK. We have successfully logged your collection booking request in our logistics management system under reference #${reference}.`,
      'Our logistics coordination desk will confirm your collection window within 2 working hours.',
      '',
      `Collection Address: ${data.address || 'As specified'}`,
      `Preferred Date: ${data.collectionDate || data.preferredDate || 'Flexible'}`,
      `Equipment / Scope: ${summaryText}`,
      '',
      'Urgent request or immediate booking? Call our direct logistics desk at +44 1784 640216 or reply directly to this email.',
      '',
      'Techsteps UK',
    ].join('\n');
  } else {
    const sub = sanitizeHeaderText(data.subject, 'General Website Enquiry');
    const visitorLabel = sanitizeHeaderText(data.name, 'Website Visitor');

    internalSubject = `Techsteps Contact Enquiry - ${sub} [Ref: #${reference}] (${visitorLabel})`;
    internalHtml = generateContactHtml(templateData, templateOptions);
    internalPlainText = [
      'Techsteps Website Contact Enquiry',
      `Reference: #${reference}`,
      '',
      `Name: ${data.name || ''}`,
      `Company: ${data.company || ''}`,
      `Email: ${data.email || ''}`,
      `Phone: ${data.phone || ''}`,
      `Subject: ${sub}`,
      '',
      'Message:',
      data.message || '',
    ].join('\n');

    customerSubject = `Thank you for contacting Techsteps! [Ref: #${reference}]`;
    customerHtml = generateCustomerContactConfirmationHtml(templateData, templateOptions);
    customerPlainText = [
      'Thank you for contacting Techsteps!',
      `Reference: #${reference}`,
      '',
      `Dear ${data.name || 'Valued Customer'},`,
      '',
      `Thank you for reaching out to Techsteps UK regarding ${sub}. We have received your enquiry and our team will get back to you within 2 working hours.`,
      '',
      'Urgent request or immediate booking? Call our direct logistics desk at +44 1784 640216 or reply directly to this email.',
      '',
      'Techsteps UK',
    ].join('\n');
  }

  const attachmentOpt = attachments.length > 0 ? { attachments } : {};

  // 1. Dispatch the internal notification to the configured mailbox.
  console.log('[Techsteps Mail] Sending internal notification...');
  const internalResult = await transporter.sendMail({
    from: config.from,
    to: config.receiver,
    replyTo: replyToCustomer || config.receiver,
    subject: internalSubject,
    text: internalPlainText,
    html: internalHtml,
    ...attachmentOpt,
  });
  console.log(`[Techsteps Mail] Internal notification sent! Message ID: ${internalResult.messageId}`);

  // 2. Dispatch Customer Auto-Thanks Confirmation (if customer provided a valid non-example email)
  let customerResult = null;
  if (sendCustomerConfirmation && replyToCustomer && !replyToCustomer.toLowerCase().endsWith('@example.com')) {
    console.log('[Techsteps Mail] Sending auto-thanks confirmation to customer...');
    try {
      customerResult = await transporter.sendMail({
        from: config.from,
        to: replyToCustomer,
        replyTo: config.receiver,
        subject: customerSubject,
        text: customerPlainText,
        html: customerHtml,
        ...attachmentOpt,
      });
      console.log(`[Techsteps Mail] Customer confirmation sent! Message ID: ${customerResult.messageId}`);
    } catch (custErr) {
      console.error('[Techsteps Mail] Customer confirmation email warning (internal email was delivered):', custErr.message);
    }
  } else {
    console.log('[Techsteps Mail] Customer confirmation skipped (disabled, invalid/test email, or rate-capped by server).');
  }

  return {
    success: true,
    reference,
    messageId: internalResult.messageId,
    customerMessageId: customerResult ? customerResult.messageId : null,
  };
}

module.exports = {
  getSmtpConfig,
  createTransporter,
  getSocialIconAttachments,
  getEmailInlineAttachments,
  generateCollectionHtml,
  generateCustomerCollectionConfirmationHtml,
  generateContactHtml,
  generateCustomerContactConfirmationHtml,
  sendContactEmail,
};
