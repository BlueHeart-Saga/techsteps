import type { PhraseLink } from '../lib/serviceTextLinks';

// Hand-picked inline links for FAQ answers, keyed by page path (no trailing
// slash). Main /faq page categories are keyed "/faq#<Category title>".
// Each `text` is an existing phrase in that page's FAQ answers (case-sensitive,
// whole words); the wording never changes.
export const faqInlineLinks: Record<string, PhraseLink[]> = {
  '/av-media-equipment-collection-services': [
    { text: 'scheduled de-installation', href: '/request-a-collection' },
    { text: 'certificates of recycling', href: '/sustainability' },
  ],
  '/collection/av-media-equipment-collection': [
    { text: 'scheduled de-installation', href: '/request-a-collection' },
    { text: 'certificates of recycling', href: '/sustainability' },
  ],
  '/collection/av-media-equipment-collection-services': [
    { text: 'scheduled de-installation', href: '/request-a-collection' },
    { text: 'certificates of recycling', href: '/sustainability' },
  ],
  '/collection/laptop-collection': [
    { text: 'certified collection provider', href: '/certifications-accreditations' },
    { text: 'erasure certificate', href: '/services/secure-it-disposal-services' },
    { text: 'UK GDPR', href: '/information-security-policy' },
  ],
  '/collection/laptop-collection-services': [
    { text: 'certified collection provider', href: '/certifications-accreditations' },
    { text: 'erasure certificate', href: '/services/secure-it-disposal-services' },
    { text: 'UK GDPR', href: '/information-security-policy' },
  ],
  '/laptop-collection-services': [
    { text: 'certified collection provider', href: '/certifications-accreditations' },
    { text: 'erasure certificate', href: '/services/secure-it-disposal-services' },
    { text: 'UK GDPR', href: '/information-security-policy' },
  ],
  '/services/laptop-collection-services': [
    { text: 'certified collection provider', href: '/certifications-accreditations' },
    { text: 'erasure certificate', href: '/services/secure-it-disposal-services' },
    { text: 'UK GDPR', href: '/information-security-policy' },
  ],
  '/collection/mobile-device-collection': [
    { text: 'certified erasure software', href: '/services/secure-it-disposal-services' },
    { text: 'SIM and memory card', href: '/services/product-shredding-services' },
    { text: 'resale value', href: '/services/remarketing-recycling-services' },
  ],
  '/collection/mobile-device-collection-services': [
    { text: 'certified erasure software', href: '/services/secure-it-disposal-services' },
    { text: 'SIM and memory card', href: '/services/product-shredding-services' },
    { text: 'resale value', href: '/services/remarketing-recycling-services' },
  ],
  '/mobile-device-collection-services': [
    { text: 'certified erasure software', href: '/services/secure-it-disposal-services' },
    { text: 'SIM and memory card', href: '/services/product-shredding-services' },
    { text: 'resale value', href: '/services/remarketing-recycling-services' },
  ],
  '/services/mobile-device-collection-services': [
    { text: 'certified erasure software', href: '/services/secure-it-disposal-services' },
    { text: 'SIM and memory card', href: '/services/product-shredding-services' },
    { text: 'resale value', href: '/services/remarketing-recycling-services' },
  ],
  '/collection/monitor-screen-collection': [
    { text: 'bulk collections', href: '/request-a-collection' },
    { text: 'responsible recycling', href: '/services/remarketing-recycling-services' },
  ],
  '/collection/monitor-screen-collection-services': [
    { text: 'bulk collections', href: '/request-a-collection' },
    { text: 'responsible recycling', href: '/services/remarketing-recycling-services' },
  ],
  '/monitor-screen-collection-services': [
    { text: 'bulk collections', href: '/request-a-collection' },
    { text: 'responsible recycling', href: '/services/remarketing-recycling-services' },
  ],
  '/services/monitor-collection-services': [
    { text: 'bulk collections', href: '/request-a-collection' },
    { text: 'responsible recycling', href: '/services/remarketing-recycling-services' },
  ],
  '/collection/printer-copier-collection': [
    { text: 'printer collections', href: '/request-a-collection' },
    { text: 'internal hard drives', href: '/services/ultra-secure-hard-drive-destruction-services' },
    { text: 'material recovery', href: '/services/remarketing-recycling-services' },
  ],
  '/collection/printer-copier-collection-services': [
    { text: 'printer collections', href: '/request-a-collection' },
    { text: 'internal hard drives', href: '/services/ultra-secure-hard-drive-destruction-services' },
    { text: 'material recovery', href: '/services/remarketing-recycling-services' },
  ],
  '/printer-copier-collection-services': [
    { text: 'printer collections', href: '/request-a-collection' },
    { text: 'internal hard drives', href: '/services/ultra-secure-hard-drive-destruction-services' },
    { text: 'material recovery', href: '/services/remarketing-recycling-services' },
  ],
  '/services/printer-copier-collection-services': [
    { text: 'printer collections', href: '/request-a-collection' },
    { text: 'internal hard drives', href: '/services/ultra-secure-hard-drive-destruction-services' },
    { text: 'material recovery', href: '/services/remarketing-recycling-services' },
  ],
  '/collection/server-collection': [
    { text: 'certified standard', href: '/certifications-accreditations' },
    { text: 'de-racking, packing and transport', href: '/services/it-relocations-specialist-services' },
    { text: 'resale value', href: '/services/remarketing-recycling-services' },
  ],
  '/collection/server-collection-services': [
    { text: 'certified standard', href: '/certifications-accreditations' },
    { text: 'de-racking, packing and transport', href: '/services/it-relocations-specialist-services' },
    { text: 'resale value', href: '/services/remarketing-recycling-services' },
  ],
  '/server-collection-services': [
    { text: 'certified standard', href: '/certifications-accreditations' },
    { text: 'de-racking, packing and transport', href: '/services/it-relocations-specialist-services' },
    { text: 'resale value', href: '/services/remarketing-recycling-services' },
  ],
  '/services/server-collection-services': [
    { text: 'certified standard', href: '/certifications-accreditations' },
    { text: 'de-racking, packing and transport', href: '/services/it-relocations-specialist-services' },
    { text: 'resale value', href: '/services/remarketing-recycling-services' },
  ],
  '/it-lifecycle-services-destruction': [
    { text: 'Blancco certified sanitisation software', href: '/services/secure-it-disposal-services' },
    { text: 'DIN 66399', href: '/services/ultra-secure-hard-drive-destruction-services' },
    { text: 'chain of custody', href: '/services/secure-collection-services' },
  ],
  '/it-support': [
    { text: 'certified field engineers', href: '/it-support/onsite-it-support' },
    { text: 'Network Operations Centre (NOC) monitoring', href: '/it-support/it-monitoring' },
    { text: 'Annual Maintenance Contracts (AMC)', href: '/it-support/it-amc-services' },
  ],
  '/it-support/laptop-support': [
    { text: 'screen and battery replacements', href: '/it-support/hardware-repair-services' },
    { text: 'high-speed NVMe solid-state storage', href: '/it-support/it-equipment-procurement' },
    { text: 'Microsoft Intune', href: '/it-support/microsoft-365-support' },
  ],
  '/secure-shredding-document-integrity': [
    { text: 'On-site shredding', href: '/services/on-site-shredding-services' },
    { text: 'Off-site shredding', href: '/services/off-site-shredding-services' },
    { text: 'DEFRA Simpler Recycling workplace regulations', href: '/services/simpler-recycling-services' },
  ],
  '/services': [
    { text: 'IT Lifecycle & Destruction (ITAD)', href: '/services/it-lifecycle' },
    { text: 'business relocation', href: '/services/business-relocations-services' },
    { text: 'BS 10008', href: '/services/document-scanning-services' },
    { text: 'closed-loop material recycling', href: '/sustainability' },
  ],
  '/services/cardboard-recycling-services': [
    { text: 'dry recyclables', href: '/services/dry-mixed-recycling-services' },
    { text: 'Duty of Care Waste Transfer Note', href: '/environmental-policy' },
  ],
  '/services/digital-mailroom-services': [
    { text: 'secure scanning facility', href: '/services/document-scanning-services' },
    { text: 'ISO 27001 controls', href: '/information-security-policy' },
  ],
  '/services/document-scanning-services': [
    { text: 'BS 10008', href: '/certifications-accreditations' },
    { text: 'lock-secured fleet vehicles', href: '/services/secure-collection-services' },
  ],
  '/services/document-storage-services': [
    { text: 'certified shredding', href: '/services/off-site-shredding-services' },
    { text: 'BS 7858 background vetting', href: '/information-security-policy' },
  ],
  '/services/heritage-storage-services': [
    { text: 'BS 4971', href: '/certifications-accreditations' },
    { text: 'climate-buffered transit vehicles', href: '/services/heritage-relocations-storage-services' },
  ],
  '/services/information-management': [
    { text: 'secure off-site document storage', href: '/services/document-storage-services' },
    { text: 'Incoming physical mail', href: '/services/digital-mailroom-services' },
    { text: 'climate-controlled media vaults', href: '/services/tape-media-storage-services' },
  ],
  '/services/it-asset-tracking-services': [
    { text: 'Microsoft Intune', href: '/it-support/microsoft-365-support' },
    { text: 'BS 7858 background vetting', href: '/information-security-policy' },
  ],
  '/services/moving-relocation-services': [
    { text: 'corporate office moves', href: '/services/business-relocations-services' },
    { text: 'server relocations', href: '/services/it-relocations-specialist-services' },
    { text: 'BS 7858 background vetting', href: '/information-security-policy' },
  ],
  '/services/off-site-shredding-services': [
    { text: 'BS EN 15713 Security Levels', href: '/certifications-accreditations' },
    { text: 'Certificate of Destruction', href: '/services/secure-destruction' },
  ],
  '/services/remarketing-recycling-services': [
    { text: 'enterprise rack servers', href: '/services/server-collection-services' },
    { text: 'WEEE compliance reporting', href: '/environmental-policy' },
    { text: 'ESG sustainability reports', href: '/sustainability' },
  ],
  '/services/secure-collection-services': [
    { text: 'numbered tamper-evident security seals', href: '/information-security-policy' },
    { text: 'BS 7858 security vetted', href: '/certifications-accreditations' },
    { text: 'anti-static server enclosures', href: '/services/server-collection-services' },
    { text: 'regular collection routes', href: '/request-a-collection' },
  ],
  '/services/secure-destruction': [
    { text: 'branded products', href: '/services/product-shredding-services' },
    { text: 'BS EN 15713 standards', href: '/certifications-accreditations' },
    { text: 'DEFRA Simpler Recycling workplace regulations', href: '/services/simpler-recycling-services' },
  ],
  '/services/secure-shredding-document-integrity': [
    { text: 'branded products', href: '/services/product-shredding-services' },
    { text: 'BS EN 15713 standards', href: '/certifications-accreditations' },
    { text: 'DEFRA Simpler Recycling workplace regulations', href: '/services/simpler-recycling-services' },
  ],
  '/services/simpler-recycling-services': [
    { text: 'Paper and card', href: '/services/cardboard-recycling-services' },
    { text: 'waste hierarchy reports', href: '/sustainability' },
  ],
  '/services/tape-media-storage-services': [
    { text: 'high-gauss magnetic degaussing', href: '/services/ultra-secure-hard-drive-destruction-services' },
    { text: 'BS EN 15713 standards', href: '/certifications-accreditations' },
  ],
  '/services/vault-storage-services': [
    { text: 'vital contracts', href: '/services/document-storage-services' },
    { text: 'EN 1143-1 Grade standards', href: '/certifications-accreditations' },
    { text: 'multi-factor biometric authentication', href: '/information-security-policy' },
  ],
  '/faq#Document Storage & Scanning': [
    { text: 'Scan-on-Demand', href: '/services/document-scanning-services' },
    { text: 'BS 4971', href: '/services/heritage-storage-services' },
    { text: 'records management software', href: '/services/document-management-services' },
  ],
  '/faq#Moving & Relocation': [
    { text: 'IT migration engineering team', href: '/services/it-relocations-specialist-services' },
    { text: 'workplace moves', href: '/services/business-relocations-services' },
    { text: 'rare manuscripts', href: '/services/heritage-relocations-storage-services' },
    { text: 'analytical laboratories', href: '/services/laboratory-relocations-storage-services' },
  ],
  '/faq#Compliance & ESG': [
    { text: 'ISO 27001 (Information Security Management)', href: '/information-security-policy' },
    { text: 'ADISA accreditation', href: '/certifications-accreditations' },
    { text: 'Environmental Impact Reports', href: '/sustainability' },
    { text: 'data centre clearances', href: '/services/it-asset-disposition-services' },
  ],
};
