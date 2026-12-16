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

  // Data security, ITAD and recycling terms used across collection and service copy
  { href: '/services/secure-it-disposal-services', phrases: ['secure data erasure', 'data erasure', 'data sanitisation', 'data wiping'] },
  {
    href: '/services/ultra-secure-hard-drive-destruction-services',
    phrases: ['physical destruction', 'hard drive shredding', 'data destruction'],
  },
  { href: '/services/remarketing-recycling-services', phrases: ['WEEE recycling', 'WEEE', 'refurbishment', 'remarketing'] },
  { href: '/services/secure-collection-services', phrases: ['chain of custody', 'chain-of-custody', 'secure logistics', 'tracked vehicles'] },
  { href: '/services/it-asset-tracking-services', phrases: ['asset register', 'asset tracking'] },
  { href: '/services/it-relocations-specialist-services', phrases: ['IT relocation', 'office relocation'] },
  { href: '/sustainability', phrases: ['circular economy', 'zero landfill', 'zero-to-landfill', 'landfill'] },

  // Free Collection sub-pages (canonical URLs)
  { href: '/laptop-collection-services', phrases: ['laptop collection services', 'laptop collections', 'laptop collection'] },
  { href: '/computer-collection-services', phrases: ['computer collection services', 'computer collections', 'computer collection', 'desktop collection'] },
  { href: '/server-collection-services', phrases: ['server collection services', 'server collections', 'server collection', 'data centre decommissioning'] },
  {
    href: '/printer-copier-collection-services',
    phrases: ['printer and copier collection', 'printer & copier collection', 'printer collection', 'copier collection'],
  },
  {
    href: '/monitor-screen-collection-services',
    phrases: ['monitor and screen collection', 'monitor & screen collection', 'monitor collection', 'screen collection'],
  },
  { href: '/mobile-device-collection-services', phrases: ['mobile device collection', 'smartphone collection', 'tablet collection'] },
  {
    href: '/av-media-equipment-collection-services',
    phrases: ['AV and media equipment collection', 'AV & media equipment collection', 'AV equipment collection'],
  },
  { href: '/request-a-collection', phrases: ['free collection', 'book a collection', 'request a collection'] },
  { href: '/request-a-quote', phrases: ['free quote', 'request a quote', 'get a quote'] },

  // IT support
  { href: '/it-support', phrases: ['managed IT support', 'IT support services', 'IT support'] },
  { href: '/it-support/remote-it-support', phrases: ['remote IT support'] },
  { href: '/it-support/onsite-it-support', phrases: ['onsite IT support', 'on-site IT support'] },
  { href: '/it-support/hardware-repair-services', phrases: ['hardware repair', 'laptop repair'] },
  { href: '/it-support/it-equipment-procurement', phrases: ['IT equipment procurement', 'IT procurement', 'hardware procurement'] },
  { href: '/it-support/microsoft-365-support', phrases: ['Microsoft 365'] },
  { href: '/it-support/network-troubleshooting', phrases: ['network troubleshooting'] },
  { href: '/it-support/patch-management', phrases: ['patch management'] },
  { href: '/it-support/it-monitoring', phrases: ['IT monitoring'] },
  { href: '/it-support/office-it-setup', phrases: ['office IT setup'] },
  { href: '/it-support/proactive-it-maintenance', phrases: ['proactive IT maintenance'] },

  // Sectors
  { href: '/sectors/nhs', phrases: ['NHS trusts', 'NHS', 'healthcare providers', 'healthcare organisations'] },
  { href: '/sectors/education-universities', phrases: ['schools and colleges', 'universities', 'schools'] },
  { href: '/sectors/finance', phrases: ['financial services', 'financial institutions'] },
  { href: '/sectors/central-government', phrases: ['central government', 'government departments', 'public sector'] },
  { href: '/sectors/legal-professional-services', phrases: ['law firms', 'legal firms', 'professional services'] },
  { href: '/sectors/defence', phrases: ['defence'] },
  { href: '/sectors/manufacturing-engineering', phrases: ['manufacturing'] },
];

const phraseToHref = new Map<string, string>();
for (const definition of serviceLinks) {
  for (const phrase of definition.phrases) {
    phraseToHref.set(phrase.toLowerCase(), definition.href);
  }
}

const phrases = [...phraseToHref.keys()].sort((left, right) => right.length - left.length);
// Whole words only, so short phrases such as "NHS" never match inside other words.
const phrasePattern = new RegExp(
  `(?<![A-Za-z0-9-])(${phrases.map((phrase) => phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})(?![A-Za-z0-9-])`,
  'gi',
);

const routeAliases = new Map([
  ['/information-management', '/services/information-management'],
  ['/services/it-lifecycle', '/it-lifecycle-services-destruction'],
  ['/services/secure-destruction', '/secure-shredding-document-integrity'],
  ['/moving-relocation-services', '/services/relocation'],
  ['/services/moving-relocation-services', '/services/relocation'],
  // Collection pages are served at two URLs; both count as the canonical page.
  ['/collection/laptop-collection', '/laptop-collection-services'],
  ['/collection/computer-collection', '/computer-collection-services'],
  ['/collection/server-collection', '/server-collection-services'],
  ['/collection/printer-copier-collection', '/printer-copier-collection-services'],
  ['/collection/monitor-screen-collection', '/monitor-screen-collection-services'],
  ['/collection/mobile-device-collection', '/mobile-device-collection-services'],
  ['/collection/av-media-equipment-collection', '/av-media-equipment-collection-services'],
  ['/laptop-collection', '/laptop-collection-services'],
  ['/computer-collection', '/computer-collection-services'],
  ['/server-collection', '/server-collection-services'],
  ['/printer-copier-collection', '/printer-copier-collection-services'],
  ['/monitor-screen-collection', '/monitor-screen-collection-services'],
  ['/mobile-device-collection', '/mobile-device-collection-services'],
  ['/av-media-equipment-collection', '/av-media-equipment-collection-services'],
  ['/book-pickup', '/request-a-collection'],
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
  /** Optional shared budget, e.g. { remaining: 5 } per page section. */
  budget?: { remaining: number },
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
    if (count >= maxLinksPerTarget || (budget && budget.remaining <= 0)) {
      return { text: part };
    }

    if (budget) budget.remaining -= 1;
    usedInParagraph.add(href);
    linkCounts.set(href, count + 1);
    return { text: part, href };
  });
}

export interface PhraseLink {
  text: string;
  href: string;
}

export interface LinkTextOptions {
  /** One map per page: limits how often a dictionary target repeats. */
  counts: Map<string, number>;
  currentPath: string;
  /** One object per section: caps the total links in that section. */
  budget?: { remaining: number };
  /** Hand-picked phrases (case-sensitive, whole words), tried before the dictionary. */
  extra?: PhraseLink[];
  /** One set per page: each hand-picked phrase is linked once, at its first occurrence. */
  used?: Set<string>;
  maxPerTarget?: number;
  /** Set false to link only the hand-picked phrases (no dictionary pass). */
  dictionary?: boolean;
}

const escapePhrase = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const normalisePath = (value: string) => value.replace(/\/$/, '') || '/';

/**
 * Splits existing copy into plain and linked parts without changing a word:
 * hand-picked phrases first, then the general service-phrase dictionary.
 * Never links a page to itself.
 */
export function linkTextWithPhrases(text: string, options: LinkTextOptions): ServiceTextPart[] {
  const { counts, currentPath, budget, extra = [], used = new Set<string>(), maxPerTarget = 1 } = options;
  if (!text) return [];

  const here = normalisePath(currentPath);
  let parts: ServiceTextPart[] = [{ text }];

  for (const link of extra) {
    if (used.has(link.text) || (budget && budget.remaining <= 0) || normalisePath(link.href) === here) continue;
    const pattern = new RegExp(`(?<![A-Za-z0-9-])${escapePhrase(link.text)}(?![A-Za-z0-9-])`);
    const index = parts.findIndex((part) => !part.href && pattern.test(part.text));
    if (index === -1) continue;

    const part = parts[index];
    const start = part.text.match(pattern)!.index ?? 0;
    const end = start + link.text.length;
    parts.splice(
      index,
      1,
      ...[
        { text: part.text.slice(0, start) },
        { text: part.text.slice(start, end), href: link.href },
        { text: part.text.slice(end) },
      ].filter((piece) => piece.text),
    );
    used.add(link.text);
    counts.set(link.href, (counts.get(link.href) || 0) + 1);
    if (budget) budget.remaining -= 1;
  }

  if (options.dictionary === false) return parts;
  return parts.flatMap((part) =>
    part.href ? [part] : linkServiceText(part.text, counts, currentPath, maxPerTarget, budget),
  );
}

const htmlInlineLinkClass =
  'font-semibold text-[#146B5C] no-underline hover:underline decoration-2 underline-offset-4 hover:text-[#0F623A] transition-colors';

export function escapeTextForHtml(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/**
 * Adds inline links to an HTML fragment (copy that is rendered with set:html).
 * Only text outside existing <a> elements is linked; tags and existing links
 * are kept exactly as they are, so the visible wording never changes.
 */
export function linkHtmlWithPhrases(html: string, options: LinkTextOptions & { linkClass?: string }): string {
  if (!html) return html;
  const linkClass = options.linkClass ?? htmlInlineLinkClass;
  let insideLink = 0;
  return html
    .split(/(<[^>]+>)/)
    .map((piece) => {
      if (piece.startsWith('<')) {
        if (/^<a\b/i.test(piece)) insideLink += 1;
        else if (/^<\/a>/i.test(piece)) insideLink = Math.max(0, insideLink - 1);
        return piece;
      }
      if (insideLink || !piece.trim()) return piece;
      return linkTextWithPhrases(piece, options)
        .map((part) => (part.href ? `<a href="${part.href}" class="${linkClass}">${part.text}</a>` : part.text))
        .join('');
    })
    .join('');
}

/** Number of existing <a> links in a list of HTML fragments. */
export function countHtmlLinks(fragments: Array<string | undefined>): number {
  return fragments.reduce((total, html) => total + ((html || '').match(/<a\b/gi)?.length ?? 0), 0);
}
