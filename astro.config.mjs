import fs from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import remarkRelease from './src/lib/remark-release.mjs';

export default defineConfig({
  site: 'https://www.geriatriciansguide.com',
  /* /about is written as about.html, so Netlify serves /about directly instead of
     redirecting to /about/. That keeps every address identical to its canonical form. */
  build: { format: 'file' },
  trailingSlash: 'never',
  /* Turns straight quotes in the articles into curly ones. */
  markdown: { remarkPlugins: [remarkRelease], smartypants: true },
  integrations: [
    sitemap({
      /* Keep the noindex pages out of the sitemap. */
      filter: (page) => !/\/(thanks|order-complete|us-only|404|links|the-long-road\/is-it-time)\/?$/.test(page),
      /* Canonical form has no trailing slash (home stays "/"). */
      serialize: (item) => {
        const u = new URL(item.url);
        if (u.pathname !== '/') u.pathname = u.pathname.replace(/\/+$/, '').replace(/\.html$/, '');
        item.url = u.href;
        /* The finished page decides the rest: one marked noindex (such as a topic with a single
           article) is left out, and an article is listed with the date it last changed. */
        const html = fs.readFileSync(`dist${u.pathname === '/' ? '/index' : u.pathname}.html`, 'utf8');
        if (/name="robots" content="noindex/.test(html)) return undefined;
        const changed = html.match(/"dateModified":"([\d-]+)"/)?.[1];
        if (changed) item.lastmod = changed;
        return item;
      },
    }),
  ],
  /* Redirects live in public/_redirects, so they are real 301s. */
});
