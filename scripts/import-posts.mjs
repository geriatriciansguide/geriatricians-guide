/*
 * Turns the editorial source files into site articles.
 *
 *   node scripts/import-posts.mjs <posts-dir> [--draft]
 *
 * For each .md file: keeps the title, slug, topic and description; takes the release date
 * from its `release:` line; removes the duplicate headline and the closing bio (the page adds
 * its own author card); makes links to this site relative; puts the closing free-tool paragraph
 * in the call-to-action box; and builds the FAQ markup from the article's own question headings.
 * It overwrites src/content/blog/<slug>.md.
 *
 * --draft keeps the articles off the site until `draft: true` is removed.
 */
import fs from 'node:fs';
import path from 'node:path';
import { LAUNCH_DATE, POSTS_DIR } from '../src/lib/release.mjs';

const args = process.argv.slice(2);
const draft = args.includes('--draft');
const [srcDir] = args.filter((a) => !a.startsWith('--'));
if (!srcDir) throw new Error('Usage: node scripts/import-posts.mjs <posts-dir> [--draft]');

const warn = (file, message) => console.warn(`  ! ${file}: ${message}`);
const quote = (s) => JSON.stringify(s);
const curl = (s) => s.replace(/(^|[\s(\[“‘])"/g, '$1“').replace(/"/g, '”').replace(/(^|[\s(\[“])'/g, '$1‘').replace(/'/g, '’');
const strip = (s) => curl(s.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[*_`]|^[->\s]+/g, '')).trim();

function frontmatter(text) {
  const [, head, ...rest] = text.split(/^---\s*$/m);
  const data = {};
  for (const line of head.split('\n')) {
    const m = line.match(/^(\w+):\s*(.*)$/);
    if (m) data[m[1]] = m[2].replace(/^"((?:[^"\\]|\\.)*)".*$/, '$1').replace(/\\"/g, '"').trim();
  }
  return { data, body: rest.join('---') };
}

/* The FAQ markup is read off the article itself, so it always matches what the page says:
   every heading that asks a question, answered by the first paragraph under it. Wording that
   changes with release dates is left out. */
function faqFrom(body) {
  const text = body.replace(/<!--(if|unless):[\s\S]*?<!--\/\1-->/g, '').replace(/<!--[\s\S]*?-->/g, '').replace(/<(aside|div)[\s\S]*?<\/\1>/g, '');
  return [...text.matchAll(/^## (.+\?)\s*\n+([^\n]+)/gm)]
    .map(([, q, a]) => ({ q: strip(q), a: strip(a) }))
    .filter(({ a }) => a.length > 60 && !/:$/.test(a));
}

for (const file of fs.readdirSync(srcDir).filter((f) => f.endsWith('.md')).sort()) {
  const { data, body: raw } = frontmatter(fs.readFileSync(path.join(srcDir, file), 'utf8'));
  if (/HELD/.test(data.release ?? '')) { warn(file, 'held, not imported'); continue; }
  let body = raw.trim()
    .replace(/^# .*\n+/, '')
    .replace(/https?:\/\/(?:www\.)?geriatriciansguide\.com(?=[/)"\s])\/?/g, '/')
    .replace(/(\[(?:[^\]]*Chapter 11[^\]]*|[^\]]*\bfree)\])\(\/the-long-road\)/g, '$1(/the-long-road#free-chapter)')
    .replace(/\n---\s*\n+\*(?:[^*]|\n)*Genualdi(?:[^*]|\n)*\*\s*$/, '');
  if (/^\*[^*]*Genualdi/m.test(body.slice(-900))) warn(file, 'the closing bio was not recognized, remove it by hand');

  /* The closing pitch: everything after the last rule. The free-tool paragraph goes in the box. */
  const cut = body.lastIndexOf('\n---\n');
  if (cut > -1) {
    const main = body.slice(0, cut).trimEnd();
    const box = [], after = [];
    for (const para of body.slice(cut + 5).trim().split(/\n{2,}/)) {
      const isPitch = /\]\(\/(is-it-time|tour-kit|starting-the-conversation|medication-audit|the-long-road#free-chapter)\b/.test(para) && /^\*\*/.test(para);
      (isPitch && !box.length ? box : after).push(para);
    }
    const [, headline, text] = box[0]?.match(/^\*\*(.+?)\*\*\s*([\s\S]*)$/) ?? [];
    /* A link that ends the paragraph becomes the button. */
    const button = text?.match(/\s*\[([^\]]+?)\.?\]\(([^)]+)\)\.?\s*$/);
    const cta = headline ? `<aside class="post-cta" aria-label="Free tool">\n<p class="post-cta__title">${curl(headline)}</p>\n\n${button ? text.slice(0, button.index) : text}\n${button ? `\n<p><a class="btn btn--on-dark" href="${button[2]}">${curl(button[1].replace(/ here$/, ''))}</a></p>\n` : ''}\n</aside>` : box.join('\n\n');
    if (!box.length) warn(file, 'no closing free-tool paragraph found');
    body = [main, cta, ...after].filter(Boolean).join('\n\n');
  }
  /* A line in italics that points to a free tool gets its own box, so it doesn't read as body text. */
  body = body.replace(/^\*([^*\n]*(?:\*[^*\n]+\*[^*\n]*)*\]\(\/(?:is-it-time|tour-kit|starting-the-conversation|medication-audit|the-long-road#free-chapter)\b[^*\n]*)\*$/gm,
    (_, text) => `<div class="post-tool">\n\n${text.replace(/^([^.?!]+\?)/, '**$1**')}\n\n</div>`);
  body = body.trim();

  const release = data.release?.match(/\d{4}-\d{2}-\d{2}/)?.[0];
  if (!release) warn(file, 'no release date, imported as a draft');
  const pubDate = release ?? LAUNCH_DATE;
  if (!data.topic && data.page_type === undefined) warn(file, 'no topic');
  if ((data.search_title ?? data.title).length > 60) warn(file, 'search results may cut off this title: add a search_title of 60 characters or fewer');
  const faq = faqFrom(body);
  const out = [
    '---',
    `title: ${quote(curl(data.title))}`,
    ...(data.search_title ? [`searchTitle: ${quote(curl(data.search_title))}`] : []),
    `slug: ${quote(data.slug)}`,
    `pubDate: ${pubDate}`,
    ...(data.date_modified > pubDate ? [`updated: ${data.date_modified}`] : []),
    ...(draft || !release ? ['draft: true'] : []),
    `description: ${quote(curl(data.meta_description))}`,
    ...(data.topic ? [`topic: ${quote(data.topic)}`] : []),
    ...(data.page_type?.includes('hub') ? ['hub: true'] : []),
    `order: ${Number(file.match(/^\d+/)?.[0] ?? 50)}`,
    ...(faq.length ? ['faq:', ...faq.flatMap(({ q, a }) => [`  - q: ${quote(q)}`, `    a: ${quote(a)}`])] : []),
    '---',
    '',
    body,
    '',
  ].join('\n');
  fs.mkdirSync(POSTS_DIR, { recursive: true });
  fs.writeFileSync(path.join(POSTS_DIR, `${data.slug}.md`), out);
  console.log(`${pubDate}  ${data.slug}${faq.length ? `  (${faq.length} FAQ)` : ''}`);
}
