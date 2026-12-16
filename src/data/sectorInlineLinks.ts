import type { InlineLink } from './itSupportInlineLinks';

// Phrases that occur in the sector pages' CMS copy, mapped to the most
// relevant internal page. Matching is case-sensitive and whole-word; the
// wording never changes. Each phrase links once per page, at its first
// occurrence, within the per-section budgets in src/pages/sectors/[slug].astro.
// Phrases a page doesn't contain are skipped. List longer, more specific
// phrases before shorter ones they contain.

const SCAN = '/services/document-scanning-services';
const STORE = '/services/document-storage-services';
const DOCS = '/services/document-management-services';
const VAULT = '/services/vault-storage-services';
const SHRED = '/services/off-site-shredding-services';
const ONSITE_SHRED = '/services/on-site-shredding-services';
const PRODUCT_SHRED = '/services/product-shredding-services';
const ITAD = '/services/it-asset-disposition-services';
const WIPE = '/services/secure-it-disposal-services';
const DESTROY = '/services/ultra-secure-hard-drive-destruction-services';
const TRACK = '/services/it-asset-tracking-services';
const REMARKET = '/services/remarketing-recycling-services';
const SECURE_MOVE = '/services/secure-collection-services';
const IT_MOVE = '/services/it-relocations-specialist-services';
const OFFICE_MOVE = '/services/business-relocations-services';
const LAB_MOVE = '/services/laboratory-relocations-storage-services';
const HERITAGE = '/services/heritage-storage-services';

export const sectorInlineLinks: InlineLink[] = [
  // Records, scanning and storage
  { text: 'records lifecycle management', href: DOCS },
  { text: 'health records management', href: DOCS },
  { text: 'student record management', href: DOCS },
  { text: 'Enterprise document lifecycle strategies', href: DOCS },
  { text: 'records management', href: DOCS },
  { text: 'retention scheduling', href: DOCS },
  { text: 'High-volume production optical digitization', href: SCAN },
  { text: 'pupil records digitization', href: SCAN },
  { text: 'high-volume tax file scanning', href: SCAN },
  { text: 'confidential historical document scanning', href: SCAN },
  { text: 'production scanning', href: SCAN },
  { text: 'scan-on-demand', href: SCAN },
  { text: 'digital transformations', href: SCAN },
  { text: 'off-site archive storage', href: STORE },
  { text: 'high-density case file storage', href: STORE },
  { text: 'secure document storage', href: STORE },
  { text: 'FOI-ready physical archiving', href: STORE },
  { text: 'paper health records', href: STORE },
  { text: 'Conservation-grade archival storage', href: HERITAGE },
  { text: 'Maximum-security biometric vaults', href: VAULT },
  { text: 'deed vaulting', href: VAULT },
  { text: 'confidential pathology archives', href: VAULT },
  { text: 'confidential examination paper shredding', href: SHRED },
  { text: 'confidential documentation shredding', href: SHRED },
  { text: 'confidential waste segregation', href: SHRED },
  { text: 'On-site mobile high-torque shredding', href: ONSITE_SHRED },
  { text: 'intellectual property destruction', href: PRODUCT_SHRED },
  { text: 'Controlled destruction of prototype components', href: PRODUCT_SHRED },

  // IT retirement, data destruction and value recovery
  { text: 'Comprehensive enterprise ITAD programs', href: ITAD },
  { text: 'FCA-compliant IT asset disposition', href: ITAD },
  { text: 'Certified IT asset disposal', href: ITAD },
  { text: 'compliant hardware retirement', href: ITAD },
  { text: 'secure hardware decommissioning', href: ITAD },
  { text: 'Secure hardware decommissioning', href: ITAD },
  { text: 'industrial control systems', href: ITAD },
  { text: 'acute hospital ward IT decommissions', href: ITAD },
  { text: 'IT retirement', href: ITAD },
  { text: 'certified NVMe erasure', href: WIPE },
  { text: 'Blancco cryptographic sanitisation', href: WIPE },
  { text: 'Blancco server sanitisation', href: WIPE },
  { text: 'certified cryptographic sanitisation', href: WIPE },
  { text: 'hardware sanitisation', href: WIPE },
  { text: 'on-site hardware destruction', href: DESTROY },
  { text: 'bulk solid-state drive destruction', href: DESTROY },
  { text: 'secure encrypted drive shredding', href: DESTROY },
  { text: 'degaussing', href: DESTROY },
  { text: 'retired hospital PCs', href: '/computer-collection-services' },
  { text: 'campus IT refreshes', href: '/computer-collection-services' },
  { text: 'campus computer fleet refreshes', href: '/computer-collection-services' },
  { text: 'Remote workforce laptop returns kits', href: '/laptop-collection-services' },
  { text: 'distributed remote employee hardware recovery', href: '/laptop-collection-services' },
  { text: 'developer laptops', href: '/laptop-collection-services' },
  { text: 'partner laptops', href: '/laptop-collection-services' },
  { text: 'high-frequency trading servers', href: '/server-collection-services' },
  { text: 'enterprise server fleets', href: '/server-collection-services' },
  { text: 'High-density rack de-installation', href: '/server-collection-services' },
  { text: 'ESG remarketing rebates', href: REMARKET },
  { text: 'hardware remarketing rebates', href: REMARKET },
  { text: 'Hardware refurbishment', href: REMARKET },
  { text: 'secondary market resale', href: REMARKET },
  { text: 'residual value recovery', href: REMARKET },
  { text: 'certified precious metal recovery', href: '/sustainability' },
  { text: 'ESG reporting', href: '/sustainability' },
  { text: 'carbon neutrality', href: '/sustainability' },
  { text: 'net-zero', href: '/sustainability' },
  { text: 'electronic waste', href: '/environmental-policy' },
  { text: 'asset lifecycle management', href: TRACK },
  { text: 'agile hardware lifecycle tracking', href: TRACK },
  { text: 'serialized asset auditing', href: TRACK },
  { text: 'civic asset tracking', href: TRACK },
  { text: 'immutable audit trails', href: TRACK },

  // Moves and logistics
  { text: 'secure data center migrations', href: IT_MOVE },
  { text: 'Data centre migrations', href: IT_MOVE },
  { text: 'Scalable data centre de-racking', href: IT_MOVE },
  { text: 'high-volume data centre de-racking', href: IT_MOVE },
  { text: 'specialized plant IT relocations', href: IT_MOVE },
  { text: 'Certified cleanroom equipment relocations', href: LAB_MOVE },
  { text: 'specialized laboratory relocations', href: LAB_MOVE },
  { text: 'specialized laboratory moves', href: LAB_MOVE },
  { text: 'Temperature-controlled specimen transit', href: LAB_MOVE },
  { text: 'civil service department relocations', href: OFFICE_MOVE },
  { text: 'Departmental office relocations', href: OFFICE_MOVE },
  { text: 'Rapid workplace decants', href: OFFICE_MOVE },
  { text: 'GPS-monitored secure transit vehicles', href: SECURE_MOVE },
  { text: 'High-security biometric transport', href: SECURE_MOVE },

  // "How Techsteps helps" and solution lists
  { text: 'fully compliant IT disposal', href: ITAD },
  { text: 'classified courier logistics', href: SECURE_MOVE },
  { text: 'bulletproof audit documentation', href: TRACK },
  { text: 'market-leading residual value recovery', href: REMARKET },
  { text: 'legacy computing assets', href: ITAD },
  { text: 'end-of-term hardware refreshes', href: '/computer-collection-services' },
  { text: 'monetise retired equipment', href: REMARKET },
  { text: 'historical case archives', href: STORE },
  { text: 'measurable sustainability progress', href: '/sustainability' },
  { text: 'blade servers', href: '/server-collection-services' },
  { text: 'multi-pass wiping', href: WIPE },
  { text: 'Biometric safe deposit vaulting', href: VAULT },
  { text: 'searchable electronic patient records', href: SCAN },
  { text: 'off-site physical medical records vaults', href: STORE },
  { text: 'certified data wipe', href: WIPE },
  { text: 'High-torque hydraulic shredders', href: ONSITE_SHRED },
  { text: 'Tamper-evident serialized custody transfers', href: SECURE_MOVE },
  { text: 'private cloud server cages', href: '/server-collection-services' },
  { text: 'automated software sanitisation', href: WIPE },
  { text: 'Direct remarketing', href: REMARKET },
  { text: 'verified data sanitisation', href: WIPE },
  { text: 'encrypted engineering media', href: DESTROY },
  { text: 'climate-controlled transport', href: LAB_MOVE },
  { text: 'Bulk scheduled collections', href: '/request-a-collection' },
  { text: 'secure digital repositories', href: SCAN },
  { text: 'HPC clusters', href: IT_MOVE },
  { text: 'high-security mobile shredding vehicles', href: ONSITE_SHRED },
  { text: 'court-admissible digital bundles', href: SCAN },
  { text: 'Deep secure vaulting', href: VAULT },
  { text: '100% domestic electronics processing', href: '/sustainability' },
  { text: 'Simplified procurement', href: '/it-support/it-equipment-procurement' },
  { text: 'Climate-controlled preservation', href: HERITAGE },

  // Security and governance
  { text: 'certified chain-of-custody tracking', href: SECURE_MOVE },
  { text: 'GDPR compliance', href: '/privacy-policy' },
];
