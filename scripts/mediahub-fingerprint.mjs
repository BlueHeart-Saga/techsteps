// Prints a short fingerprint of the published MediaHub insights (the posts
// behind /insights). The deploy workflow compares it with the fingerprint of
// the last deployed build, so the site is rebuilt when posts are added,
// removed or changed in MediaHub, and skipped when nothing changed.
//
// View and like counts are ignored, so traffic alone never triggers a deploy.
// Prints "unavailable" (exit code 0) if MediaHub cannot be read completely,
// so callers can avoid deploying an empty Insights section.
import { createHash } from 'node:crypto';

const API_BASE_URL = (
  process.env.PUBLIC_MEDIAHUB_API_URL ||
  'https://mediahub-backend-docker-hgh6hzgacraqbhb2.southindia-01.azurewebsites.net'
).replace(/\/+$/, '');
const COMPANY_ID = process.env.PUBLIC_COMPANY_ID || 'TS-381008';
const PAGE_SIZE = 50; // MediaHub rejects limit > 50
const TIMEOUT_MS = 30000;
const VOLATILE_FIELDS = new Set(['stats', 'like_count', 'likes', 'views', 'view_count']);

async function getPage(skip) {
  const url = `${API_BASE_URL}/api/public/${COMPANY_ID}/content?skip=${skip}&limit=${PAGE_SIZE}`;
  const res = await fetch(url, {
    headers: { Accept: 'application/json' },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`MediaHub responded ${res.status}`);
  return res.json();
}

function stable(value) {
  if (Array.isArray(value)) return value.map(stable);
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.keys(value)
        .filter((key) => !VOLATILE_FIELDS.has(key))
        .sort()
        .map((key) => [key, stable(value[key])]),
    );
  }
  return value;
}

export async function computeMediaHubFingerprint() {
  const first = await getPage(0);
  const items = Array.isArray(first.items) ? [...first.items] : [];
  const total = typeof first.total === 'number' ? first.total : items.length;
  for (let skip = PAGE_SIZE; skip < total; skip += PAGE_SIZE) {
    const page = await getPage(skip);
    if (!Array.isArray(page.items)) throw new Error(`Missing items at skip=${skip}`);
    items.push(...page.items);
  }
  if (items.length < total) throw new Error(`Got ${items.length} of ${total} items`);

  const published = items
    .filter((item) => (item.status || 'published').toLowerCase() === 'published' && item.is_deleted !== true)
    .map(stable)
    .sort((a, b) => String(a.id).localeCompare(String(b.id)));

  const hash = createHash('sha256').update(JSON.stringify(published)).digest('hex').slice(0, 16);
  return { hash, count: published.length };
}

const isCli = process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, '/').split('/').pop());
if (isCli) {
  try {
    const { hash, count } = await computeMediaHubFingerprint();
    console.error(`[mediahub-fingerprint] ${count} published posts`);
    console.log(hash);
  } catch (err) {
    console.error(`[mediahub-fingerprint] ${err.message}`);
    console.log('unavailable');
  }
}
