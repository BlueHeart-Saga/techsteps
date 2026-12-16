import type { InlineLink } from './itSupportInlineLinks';

// Inline links for the hero description of each service detail page, keyed by
// canonical service slug. Each `text` is an existing phrase in that hero copy
// (case-sensitive, whole words); the wording never changes. Up to 3 per hero.
export const serviceHeroLinks: Record<string, InlineLink[]> = {
  'business-relocations-services': [
    { text: 'commercial office relocations', href: '/services/moving-relocation-services' },
    { text: 'weekend transitions', href: '/services/it-relocations-specialist-services' },
    { text: 'move project management', href: '/services/project-management-services' },
  ],
  'cardboard-recycling-services': [
    { text: 'scheduled collections', href: '/services/dry-mixed-recycling-services' },
    { text: 'closed-loop paper mill supply', href: '/services/simpler-recycling-services' },
    { text: 'commercial corrugated cardboard', href: '/sustainability' },
  ],
  'collection-overview-services': [
    { text: 'corporate computers', href: '/computer-collection-services' },
    { text: 'laptops', href: '/laptop-collection-services' },
    { text: 'servers', href: '/server-collection-services' },
  ],
  'computer-collection-services': [
    { text: 'business computers', href: '/it-support/laptop-support' },
    { text: 'scheduled collections', href: '/request-a-collection' },
  ],
  'digital-mailroom-services': [
    { text: 'same-day scanning', href: '/services/document-scanning-services' },
    { text: 'intelligent classification', href: '/services/document-management-services' },
    { text: 'distributed workforces', href: '/services/home-shredding-services' },
  ],
  'disposal-services': [
    { text: 'specialized commercial waste', href: '/services/dry-mixed-recycling-services' },
    { text: 'obsolete furniture', href: '/services/business-relocations-services' },
    { text: 'redundant assets', href: '/services/it-asset-disposition-services' },
  ],
  'document-management-services': [
    { text: 'retention scheduling', href: '/services/document-storage-services' },
    { text: 'cloud document repositories', href: '/services/document-scanning-services' },
    { text: 'GDPR compliance consulting', href: '/privacy-policy' },
  ],
  'document-scanning-services': [
    { text: 'automated OCR indexing', href: '/services/document-management-services' },
    { text: 'secure ingestion', href: '/services/digital-mailroom-services' },
    { text: 'enterprise document systems', href: '/services/document-management-services' },
  ],
  'document-storage-services': [
    { text: 'protect important records', href: '/services/vault-storage-services' },
    { text: 'organised', href: '/services/document-management-services' },
    { text: 'professionally managed', href: '/services/document-scanning-services' },
  ],
  'dry-mixed-recycling-services': [
    { text: 'Single-stream workplace recycling', href: '/services/simpler-recycling-services' },
    { text: 'cardboard', href: '/services/cardboard-recycling-services' },
    { text: 'aluminium beverage cans', href: '/sustainability' },
  ],
  'europe-international-domestic-moves-services': [
    { text: 'customs clearance documentation', href: '/services/project-management-services' },
    { text: 'bonded warehousing', href: '/services/document-storage-services' },
    { text: 'global executive relocations', href: '/services/business-relocations-services' },
  ],
  'heritage-relocations-storage-services': [
    { text: 'historic artifact transport', href: '/services/heritage-storage-services' },
    { text: 'seismic crating', href: '/services/laboratory-relocations-storage-services' },
    { text: 'conservator coordination', href: '/services/project-management-services' },
  ],
  'heritage-storage-services': [
    { text: 'Conservation-grade archival storage', href: '/services/vault-storage-services' },
    { text: 'national archives', href: '/sectors/central-government' },
    { text: 'rare manuscripts', href: '/services/heritage-relocations-storage-services' },
  ],
  'home-shredding-services': [
    { text: 'confidential waste postal sacks', href: '/services/off-site-shredding-services' },
    { text: 'doorstep collection', href: '/services/secure-collection-services' },
    { text: 'remote corporate workforces', href: '/it-support/remote-it-support' },
  ],
  'it-asset-disposition-services': [
    { text: 'risk mitigation', href: '/information-security-policy' },
    { text: 'residual value recovery', href: '/services/remarketing-recycling-services' },
  ],
  'it-asset-tracking-services': [
    { text: 'inventory reconciliation', href: '/services/it-asset-disposition-services' },
    { text: 'buffer stock storage', href: '/services/document-storage-services' },
    { text: 'pre-deployment configuration', href: '/it-support/it-equipment-procurement' },
  ],
  'it-relocations-specialist-services': [
    { text: 'Data centre migrations', href: '/services/moving-relocation-services' },
    { text: 'server rack de-installation', href: '/server-collection-services' },
    { text: 'structured cabling recommissioning', href: '/it-support/network-troubleshooting' },
  ],
  'laboratory-relocations-storage-services': [
    { text: 'Temperature-controlled specimen transit', href: '/sectors/nhs' },
    { text: 'vibration-dampened transport', href: '/services/it-relocations-specialist-services' },
    { text: 'ADR hazardous logistics', href: '/services/project-management-services' },
  ],
  'laptop-collection-services': [
    { text: 'business laptops', href: '/it-support/laptop-support' },
    { text: 'wipe them securely', href: '/services/secure-it-disposal-services' },
    { text: 'certificate to prove it', href: '/services/it-asset-tracking-services' },
  ],
  'mobile-device-collection-services': [
    { text: 'company phones', href: '/it-support/technical-support' },
    { text: 'wipe them securely', href: '/services/secure-it-disposal-services' },
    { text: 'paperwork to prove it', href: '/services/it-asset-tracking-services' },
  ],
  'monitor-collection-services': [
    { text: 'dual-screen setups', href: '/it-support/office-it-setup' },
    { text: 'careful handling', href: '/services/secure-collection-services' },
    { text: 'full compliance paperwork', href: '/environmental-policy' },
  ],
  'moving-relocation-services': [
    { text: 'safeguard sensitive assets', href: '/services/secure-collection-services' },
    { text: 'specialist relocation solutions', href: '/services/business-relocations-services' },
    { text: 'complex commercial environments', href: '/services/project-management-services' },
  ],
  'off-site-shredding-services': [
    { text: 'High-volume, cost-effective destruction', href: '/services/secure-destruction' },
    { text: 'secure high-capacity processing facilities', href: '/certifications-accreditations' },
    { text: 'large corporate clear-outs', href: '/services/business-relocations-services' },
  ],
  'on-site-shredding-services': [
    { text: 'Mobile industrial cross-cut shredding trucks', href: '/services/secure-destruction' },
    { text: 'confidential paper', href: '/services/off-site-shredding-services' },
    { text: 'at your premises', href: '/services/ultra-secure-hard-drive-destruction-services' },
  ],
  'printer-copier-collection-services': [
    { text: 'redundant office printers', href: '/it-support/printer-support-services' },
    { text: 'secure transportation', href: '/services/secure-collection-services' },
    { text: 'data protection', href: '/information-security-policy' },
  ],
  'product-shredding-services': [
    { text: 'counterfeit goods', href: '/services/secure-destruction' },
    { text: 'obsolete uniforms', href: '/services/off-site-shredding-services' },
    { text: 'patented prototypes', href: '/sectors/manufacturing-engineering' },
  ],
  'project-management-services': [
    { text: 'complex enterprise moves', href: '/services/business-relocations-services' },
    { text: 'risk registers', href: '/information-security-policy' },
    { text: 'stakeholder communications', href: '/services/moving-relocation-services' },
  ],
  'remarketing-recycling-services': [
    { text: 'Hardware refurbishment', href: '/it-support/hardware-repair-services' },
    { text: 'certified precious metal recovery', href: '/sustainability' },
    { text: 'revenue-sharing partnerships', href: '/services/it-asset-disposition-services' },
  ],
  'secure-collection-services': [
    { text: 'GPS-monitored secure transit vehicles', href: '/services/collection' },
    { text: 'BS 7858 security-cleared crews', href: '/certifications-accreditations' },
    { text: 'serialized roll-cage collections', href: '/services/it-asset-tracking-services' },
  ],
  'secure-it-disposal-services': [
    { text: 'serialized asset auditing', href: '/services/it-asset-tracking-services' },
    { text: 'guaranteed data sanitization', href: '/services/ultra-secure-hard-drive-destruction-services' },
  ],
  'server-collection-services': [
    { text: 'rackmount servers', href: '/services/it-relocations-specialist-services' },
    { text: 'certified data wiping', href: '/services/secure-it-disposal-services' },
  ],
  'simpler-recycling-services': [
    { text: 'workplace waste segregation solutions', href: '/services/dry-mixed-recycling-services' },
    { text: 'UK Simpler Recycling legislation', href: '/environmental-policy' },
    { text: 'dry recyclables', href: '/services/cardboard-recycling-services' },
  ],
  'tape-media-storage-services': [
    { text: 'Specialist vaulting', href: '/services/vault-storage-services' },
    { text: 'scheduled rotational transit', href: '/services/secure-collection-services' },
    { text: 'digital backup media', href: '/services/ultra-secure-hard-drive-destruction-services' },
  ],
  'ultra-secure-hard-drive-destruction-services': [
    { text: 'On-site mobile high-torque shredding', href: '/services/on-site-shredding-services' },
    { text: '6mm particles', href: '/services/secure-it-disposal-services' },
    { text: 'DIN 66399 H-5 certification', href: '/certifications-accreditations' },
  ],
  'vault-storage-services': [
    { text: 'Maximum-security biometric vaults', href: '/services/tape-media-storage-services' },
    { text: 'high-value intellectual property', href: '/services/heritage-storage-services' },
    { text: 'sensitive government deeds', href: '/sectors/legal-professional-services' },
  ],
};
