export interface ServiceTextPart {
  text: string;
  href?: string;
}

interface ServiceLinkDefinition {
  href: string;
  phrases: string[];
}

const serviceLinks: ServiceLinkDefinition[] = [
  { href: '/services', phrases: ['IT services'] },
  { href: '/services/information-management', phrases: ['information management'] },
  { href: '/services/digital-mailroom-services', phrases: ['digital mailroom services', 'digital mailroom'] },
  { href: '/services/document-management-services', phrases: ['document management services', 'document management'] },
  { href: '/services/document-scanning-services', phrases: ['document scanning services', 'document scanning'] },
  { href: '/services/document-storage-services', phrases: ['document storage services', 'document storage'] },
  { href: '/services/heritage-storage-services', phrases: ['heritage storage services', 'heritage storage'] },
  { href: '/services/tape-media-storage-services', phrases: ['tape and media storage'] },
  { href: '/services/vault-storage-services', phrases: ['vault storage services', 'vault storage'] },
  { href: '/it-lifecycle-services-destruction', phrases: ['IT lifecycle services'] },
  { href: '/services/it-asset-disposition-services', phrases: ['IT asset disposition (ITAD)', 'IT asset disposition'] },
  { href: '/services/it-asset-tracking-services', phrases: ['IT asset tracking (ITAM)', 'IT asset tracking'] },
  { href: '/services/remarketing-recycling-services', phrases: ['remarketing and recycling'] },
  { href: '/services/secure-collection-services', phrases: ['secure collection services'] },
  { href: '/services/secure-it-disposal-services', phrases: ['secure IT disposal'] },
  {
    href: '/services/ultra-secure-hard-drive-destruction-services',
    phrases: ['ultra secure hard drive destruction', 'ultra-secure hard drive destruction', 'hard drive destruction'],
  },
  { href: '/secure-shredding-document-integrity', phrases: ['secure shredding'] },
  { href: '/services/cardboard-recycling-services', phrases: ['cardboard recycling'] },
  { href: '/services/disposal-services', phrases: ['disposal services'] },
  { href: '/services/dry-mixed-recycling-services', phrases: ['dry mixed recycling (DMR)', 'dry mixed recycling'] },
  { href: '/services/home-shredding-services', phrases: ['home shredding'] },
  { href: '/services/off-site-shredding-services', phrases: ['off-site shredding'] },
  { href: '/services/on-site-shredding-services', phrases: ['on-site shredding'] },
  { href: '/services/product-shredding-services', phrases: ['product shredding'] },
  { href: '/services/simpler-recycling-services', phrases: ['simpler recycling services'] },
  {
    href: '/services/relocation',
    phrases: ['moving and relocation services', 'moving & relocation services'],
  },
  { href: '/services/business-relocations-services', phrases: ['business relocations', 'business relocation'] },
  {
    href: '/services/europe-international-domestic-moves-services',
    phrases: ['Europe and international domestic moves'],
  },
  { href: '/services/heritage-relocations-storage-services', phrases: ['heritage relocations and storage'] },
  { href: '/services/it-relocations-specialist-services', phrases: ['IT relocations specialist'] },
  { href: '/services/laboratory-relocations-storage-services', phrases: ['laboratory relocations and storage'] },
  { href: '/services/project-management-services', phrases: ['project management services'] },
];

const phraseToHref = new Map<string, string>();
for (const definition of serviceLinks) {
  for (const phrase of definition.phrases) {
    phraseToHref.set(phrase.toLowerCase(), definition.href);
  }
}

const phrases = [...phraseToHref.keys()].sort((left, right) => right.length - left.length);
const phrasePattern = new RegExp(
  `(${phrases.map((phrase) => phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`,
  'gi',
);

const routeAliases = new Map([
  ['/information-management', '/services/information-management'],
  ['/services/it-lifecycle', '/it-lifecycle-services-destruction'],
  ['/services/secure-destruction', '/secure-shredding-document-integrity'],
  ['/moving-relocation-services', '/services/relocation'],
  ['/services/moving-relocation-services', '/services/relocation'],
]);

function normalizePath(path: string): string {
  const normalizedPath = path.replace(/\/+$/, '').toLowerCase() || '/';
  return routeAliases.get(normalizedPath) || normalizedPath;
}

export function linkServiceText(
  text: string,
  linkCounts: Map<string, number>,
  currentPath: string,
  maxLinksPerTarget = 2,
): ServiceTextPart[] {
  const usedInParagraph = new Set<string>();

  return text.split(phrasePattern).map((part, index) => {
    if (index % 2 === 0) {
      return { text: part };
    }

    const href = phraseToHref.get(part.toLowerCase());
    if (!href || normalizePath(href) === normalizePath(currentPath) || usedInParagraph.has(href)) {
      return { text: part };
    }

    const count = linkCounts.get(href) || 0;
    if (count >= maxLinksPerTarget) {
      return { text: part };
    }

    usedInParagraph.add(href);
    linkCounts.set(href, count + 1);
    return { text: part, href };
  });
}
