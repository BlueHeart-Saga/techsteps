import type { InlineLink } from '../data/itSupportInlineLinks';

export interface TextSegment {
  text: string;
  href?: string;
}

const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * Splits a group of paragraphs into plain and linked segments without
 * changing any wording. Each link wraps the first whole-word occurrence of
 * its phrase across the paragraphs (in order) that does not overlap another
 * link. Joining every segment's text gives back the original paragraphs.
 *
 * Throws if a phrase cannot be found, so a copy edit that removes a linked
 * phrase fails the build instead of silently dropping the link.
 */
export function segmentWithLinks(paragraphs: string[], links: InlineLink[], context = ''): TextSegment[][] {
  const ranges: { start: number; end: number; href: string }[][] = paragraphs.map(() => []);

  for (const link of links) {
    const pattern = new RegExp(`(?<![A-Za-z0-9-])${escapeRegExp(link.text)}(?![A-Za-z0-9-])`, 'g');
    let placed = false;

    for (let p = 0; p < paragraphs.length && !placed; p++) {
      for (const match of paragraphs[p].matchAll(pattern)) {
        const start = match.index ?? 0;
        const end = start + link.text.length;
        const overlaps = ranges[p].some((r) => start < r.end && end > r.start);
        if (!overlaps) {
          ranges[p].push({ start, end, href: link.href });
          placed = true;
          break;
        }
      }
    }

    if (!placed) {
      throw new Error(`[inline-links] ${context}: phrase not found in copy: "${link.text}"`);
    }
  }

  return paragraphs.map((paragraph, p) => {
    const sorted = ranges[p].sort((a, b) => a.start - b.start);
    const segments: TextSegment[] = [];
    let cursor = 0;
    for (const range of sorted) {
      if (range.start > cursor) segments.push({ text: paragraph.slice(cursor, range.start) });
      segments.push({ text: paragraph.slice(range.start, range.end), href: range.href });
      cursor = range.end;
    }
    if (cursor < paragraph.length) segments.push({ text: paragraph.slice(cursor) });
    return segments;
  });
}
