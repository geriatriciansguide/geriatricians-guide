/*
 * Checks the built site in dist/: every internal link and anchor resolves, and every page
 * has one h1, a title, a description, and a share image. Run after `npm run build`.
 */
import fs from 'node:fs';
import path from 'node:path';

const root = 'dist';
const pages = fs.readdirSync(root, { recursive: true }).filter((f) => f.endsWith('.html'));
const html = Object.fromEntries(pages.map((f) => ['/' + f.replace(/(^|\/)index\.html$/, '').replace(/\.html$/, ''), fs.readFileSync(path.join(root, f), 'utf8')]));
const redirects = new Set(fs.readFileSync(`${root}/_redirects`, 'utf8').split('\n').filter((l) => l.startsWith('/')).map((l) => l.split(/\s+/)[0]));
const problems = [];

for (const [url, text] of Object.entries(html)) {
  const say = (m) => problems.push(`${url}  ${m}`);
  if (/<!--\/?(if|unless)/.test(text)) say('release marker left in the page');
  const h1 = (text.match(/<h1[\s>]/g) ?? []).length;
  if (h1 !== 1) say(`${h1} h1 headings`);
  const title = text.match(/<title>(.*?)<\/title>/)?.[1] ?? '';
  const description = text.match(/name="description" content="([^"]*)"/)?.[1] ?? '';
  if (!title || !description) say('missing title or description');
  if (!/noindex/.test(text) && description.length > 200) say(`description is ${description.length} characters`);
  const image = text.match(/og:image" content="https?:\/\/[^/]+([^"]+)"/)?.[1];
  if (!image || !fs.existsSync(root + image)) say(`share image missing: ${image}`);
  for (const [, href] of text.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (!/^[/#]/.test(href) || href === '#') continue;
    const [target, anchor] = href.replace(/&#38;|&amp;/g, '&').replace(/\?[^#]*/, '').split('#');
    const to = target === '' ? url : target.replace(/(.)\/$/, '$1');
    if (!(to in html)) {
      if (to === '/buy' && redirects.has(to)) continue; // sends buyers to Stripe by country
      if (redirects.has(to)) say(`links to a redirect: ${href}`);
      else if (!fs.existsSync(root + to) || fs.statSync(root + to).isDirectory()) say(`broken link: ${href}`);
    } else if (anchor && !html[to].includes(`id="${anchor}"`)) say(`missing anchor: ${href}`);
  }
}
/* The sitemap lists exactly the pages search engines may index. */
const listed = [...fs.readFileSync(`${root}/sitemap-0.xml`, 'utf8').matchAll(/<loc>https?:\/\/[^/]+([^<]*)<\/loc>/g)].map((m) => m[1] || '/');
for (const url of listed) if (!(url in html) || /content="noindex/.test(html[url])) problems.push(`${url}  should not be in the sitemap`);
for (const [url, text] of Object.entries(html)) if (!/content="noindex/.test(text) && !listed.includes(url)) problems.push(`${url}  missing from the sitemap`);

console.log(problems.length ? problems.join('\n') : `${pages.length} pages checked, no problems.`);
process.exit(problems.length ? 1 : 0);
