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
        return item;
      },
    }),
  ],
  /* Redirects live in public/_redirects, so they are real 301s. */
});
