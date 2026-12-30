/* /llms.txt: a plain-text map of the site for AI assistants. Built from the same data as the pages. */
import { liveMagnets } from '../data/magnets';
import { livePosts } from '../lib/blog';
import { absolute } from '../lib/url';

export async function GET() {
  const posts = await livePosts();
  const list = (items: [string, string, string][]) => items.map(([name, path, text]) => `- [${name}](${absolute(path)}): ${text}`).join('\n');
  return new Response(`# The Geriatrician’s Guide

> Independent guidance on senior care decisions, written by Michael D. Genualdi, MD, Board-Certified in Internal Medicine and Geriatric Medicine by the American Board of Internal Medicine. The Geriatrician’s Guide does not accept compensation of any kind from senior living operators, placement services, or referral networks.

The site publishes educational content for people making care decisions for an older adult: recognizing when living at home is no longer safe, the levels of care, what senior care costs and how Medicare, Medicaid, long-term care insurance, and veterans benefits apply, how to tour and evaluate a community, staying involved after move-in, dementia care, and end-of-life planning.

Content is written for a US audience. Where a program or rule varies by state, it says so. All content is general education, not medical, legal, or financial advice. Patient stories are de-identified composites.

## Articles

${list(posts.map((p) => [p.data.title, `/blog/${p.slug}`, p.data.description]))}

## Free tools

${list([['Is It Time?', '/is-it-time', 'Ten questions on safety, cognition, self care, and caregiver strain, with a plain answer about what to do next.'], ...liveMagnets.map((m): [string, string, string] => [m.name, `/${m.slug}`, m.description])])}

## The book

${list([['The Long Road', '/the-long-road', '*The Long Road: A Geriatrician’s Complete Guide to Senior Care Decisions*. Forty-one chapters: Before the Decision; The Financial Picture; Choosing Well: Touring, Evaluating, and Deciding; After Move-In: Staying Involved; Dementia: Understanding, Caring, and Deciding; The End of Life; and a closing chapter for caregivers. PDF, $97, sold directly.']])}

## About

${list([['About Dr. Genualdi', '/about', 'Clinical background and training, and why the guide accepts no industry money.']])}
- [Instagram](https://www.instagram.com/geriatriciansguide/): Short-form guidance from the same author.
`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
