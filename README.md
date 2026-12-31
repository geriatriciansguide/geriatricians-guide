# The Geriatrician's Guide website

Astro static site, deployed by Netlify from `main`. Anything merged to `main` is live on
www.geriatriciansguide.com a minute or two later. This repository is public: never put the paid
book or its bonus files in it.

## Run it

```bash
npm install
npm run dev            # local site
npm run check          # build, then check every link, anchor, title and share image
npm run share-images   # redraw public/og/ after adding a page or changing a headline
```

To see the site as it will look on a later date: `PREVIEW_DATE=2027-03-01 npm run dev`

## Where things live

| What | Where |
| --- | --- |
| Buy link | `src/data/checkout.ts` |
| Cloudflare analytics token, Search Console code | `src/data/site.ts` |
| Free tools (landing and thank-you pages) | `src/data/magnets.ts` |
| Topics | `src/data/topics.ts` |
| Articles | `src/content/blog/*.md` |
| Colors and type (Brand Spec v3.0) | `src/styles/global.css` |
| Redirects | `public/_redirects` |
| Terms, Privacy, Disclaimer | `src/pages/` (attorney text, do not reword) |
| Review password for preview copies | `netlify/edge-functions/password-gate.js` holds its fingerprint and how to change it (the public domain is open) |

## Articles

`pubDate` is the release date. A future date schedules the article: it appears that morning, along
with everything that links to it. `.github/workflows/release-articles.yml` runs daily and triggers
the rebuild. `draft: true` keeps an article off the site whatever its date says.

Articles can change their wording as others are released:

```markdown
<!--if:memory-care-cost-->See [what memory care costs](/blog/memory-care-cost).<!--/if-->
<!--unless:memory-care-cost-->Chapter 11 of the book covers what memory care costs.<!--/unless-->
```

A plain link to an article that isn't live yet shows as ordinary text until it is.

To bring in finished source files: `node scripts/import-posts.mjs <folder>` (add `--draft` to hold them).
Merging to `main` is the launch: the public domain opens and every launch article shows. Before
merging, run `node scripts/set-launch-date.mjs <that day>`, which also sets the Last Modified date on
Terms and Privacy, and confirm `src/data/checkout.ts` holds the live Stripe link.

## Adding a free tool

Put the PDFs in `public/downloads/` and a 660px-wide cover in `public/images/tools/<slug>.webp`,
create the Kit form, add an entry to `src/data/magnets.ts` and a card in
`scripts/make-share-images.mjs`, then run `npm run share-images`.

## Instant book download

After payment, Stripe sends buyers to `/the-long-road/order-complete?session_id=...`. The page calls
`netlify/functions/book.mjs`, which confirms with Stripe that the sale is paid and not refunded, then
shows a download button. Two Netlify environment variables turn it on (Production and Deploy Previews):

- `STRIPE_BOOK_KEY`: a restricted live key with Read access to Checkout Sessions, PaymentIntents and Charges.
- `BOOK_DOWNLOAD_URL`: the link to the current book PDF. Update it whenever the file in Kit's purchase email changes.

Changes to either take effect on the next deploy. Without them, the page tells buyers to watch for the email.
