/*
 * Dated releases.
 *
 * An article is live when its `pubDate` has arrived (Pacific time) and it is not a draft.
 * Everything written for launch day or earlier always shows, so the site can be reviewed
 * behind the password before launch.
 *
 * To see the site as it will look on a later date: PREVIEW_DATE=2027-03-01 npm run dev
 *
 * Plain JavaScript because astro.config.mjs and the release script use it too.
 */
import fs from 'node:fs';
import path from 'node:path';

export const LAUNCH_DATE = '2027-01-01';
export const POSTS_DIR = path.resolve('src/content/blog');

export function today() {
  if (process.env.PREVIEW_DATE) return process.env.PREVIEW_DATE;
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Los_Angeles' }).format(new Date());
}

/** @param {{ pubDate: string | Date, draft?: boolean }} data */
export function isLive(data, on = today()) {
  if (data.draft) return false;
  const date = data.pubDate instanceof Date ? data.pubDate.toISOString().slice(0, 10) : String(data.pubDate).slice(0, 10);
  return date <= (on > LAUNCH_DATE ? on : LAUNCH_DATE);
}

/** Reads just enough frontmatter to know what is scheduled when. */
export function readSchedule(dir = POSTS_DIR) {
  return fs.readdirSync(dir).filter((f) => f.endsWith('.md')).map((file) => {
    const front = fs.readFileSync(path.join(dir, file), 'utf8').split(/^---$/m)[1] ?? '';
    const field = (name) => front.match(new RegExp(`^${name}:\\s*["']?([^"'\\n]+)["']?\\s*$`, 'm'))?.[1].trim();
    return { slug: field('slug') ?? file.replace(/\.md$/, ''), pubDate: field('pubDate') ?? '', draft: field('draft') === 'true' };
  });
}

export const liveSlugs = (on = today()) => new Set(readSchedule().filter((p) => isLive(p, on)).map((p) => p.slug));
