/* schema.org entities shared by the pages. The author, publisher and site come from StructuredData.astro. */
import { SITE } from '../data/site';
import { absolute } from './url';

export const PERSON_ID = `${SITE}/#author`;
export const ORG_ID = `${SITE}/#organization`;
export const SITE_ID = `${SITE}/#website`;

const iso = (d: Date) => d.toISOString().slice(0, 10);

export const breadcrumbs = (trail: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: trail.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.name, item: absolute(t.path) })),
});

export const faqPage = (faq: { q: string; a: string }[]) => ({
  '@type': 'FAQPage',
  mainEntity: faq.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
});

export const article = (a: { title: string; description: string; path: string; published: Date; updated?: Date; section?: string; summary?: string; reviewed?: Date }) => ({
  '@type': 'Article',
  '@id': `${absolute(a.path)}#article`,
  headline: a.title,
  description: a.description,
  datePublished: iso(a.published),
  dateModified: iso(a.updated && a.updated > a.published ? a.updated : a.published),
  image: absolute(`/og/${a.path.split('/').pop()}.jpg`),
  ...(a.section ? { articleSection: a.section } : {}),
  author: { '@id': PERSON_ID },
  publisher: { '@id': ORG_ID },
  isPartOf: { '@id': SITE_ID },
  ...(a.summary ? { abstract: a.summary } : {}),
  mainEntityOfPage: a.reviewed
    ? { '@type': 'MedicalWebPage', '@id': absolute(a.path), url: absolute(a.path), reviewedBy: { '@id': PERSON_ID }, lastReviewed: iso(a.reviewed) }
    : absolute(a.path),
  inLanguage: 'en-US',
});

export const collection = (c: { name: string; description: string; path: string; items: { title: string; path: string }[] }) => ({
  '@type': 'CollectionPage',
  '@id': `${absolute(c.path)}#page`,
  name: c.name,
  description: c.description,
  url: absolute(c.path),
  isPartOf: { '@id': SITE_ID },
  mainEntity: { '@type': 'ItemList', itemListElement: c.items.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.title, url: absolute(x.path) })) },
});

export const book = {
  '@type': 'Book',
  '@id': `${SITE}/#the-long-road`,
  name: 'The Long Road',
  alternativeHeadline: 'A Geriatrician’s Complete Guide to Senior Care Decisions',
  author: { '@id': PERSON_ID },
  publisher: { '@id': ORG_ID },
  image: `${SITE}/images/the-long-road-cover.webp`,
  bookFormat: 'https://schema.org/EBook',
  bookEdition: 'First Edition',
  inLanguage: 'en-US',
  url: `${SITE}/the-long-road`,
  description:
    'Forty-one chapters on senior care decisions, from the first signs that living at home is no longer safe through choosing a community, paying for care, dementia, and the end of life. Written by Michael D. Genualdi, MD, Board-Certified in Internal Medicine and Geriatric Medicine by the American Board of Internal Medicine, with no financial ties to senior living operators.',
  offers: { '@type': 'Offer', price: '97.00', priceCurrency: 'USD', availability: 'https://schema.org/InStock', url: `${SITE}/the-long-road` },
};
