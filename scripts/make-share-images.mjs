/*
 * Draws the 1200x630 images shown when a page is shared, one per page, into public/og/.
 * Run after adding a page or changing a headline: npm run share-images
 * Needs Playwright (npx playwright install chromium); the site build does not.
 */
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { POSTS_DIR } from '../src/lib/release.mjs';

const { chromium } = createRequire(import.meta.url)('playwright');
const font = (f) => `url(data:font/woff2;base64,${fs.readFileSync(`public/fonts/${f}.woff2`).toString('base64')})`;
const picture = (f) => `data:image/webp;base64,${fs.readFileSync(`public/images/${f}`).toString('base64')}`;
const cover = picture('the-long-road-cover.webp');

const cards = [
  { slug: 'home', label: 'Independent guidance on senior care', title: 'An insider’s view of senior care, from a geriatrician with no agenda but yours.', image: picture('hero-genualdi.webp') },
  { slug: 'about', label: 'About', title: 'Michael D. Genualdi, MD', image: picture('hero-genualdi.webp') },
  { slug: 'the-long-road', label: 'The complete guide', title: 'The Long Road: A Geriatrician’s Complete Guide to Senior Care Decisions', image: cover },
  { slug: 'is-it-time', label: 'Free assessment', title: 'Is It Time? Ten questions, and a plain answer about what to do next.' },
  { slug: 'blog', label: 'Articles', title: 'A geriatrician’s articles on senior care decisions' },
  { slug: 'starting-the-conversation', label: 'Free guide', title: 'Starting the Conversation: six steps to prepare for the hardest talk', image: picture('tools/starting-the-conversation.webp') },
  { slug: 'tour-kit', label: 'Free download', title: 'The Tour Day Kit: 57 questions a geriatrician would ask', image: picture('tools/tour-kit.webp') },
  { slug: 'medication-audit', label: 'Free download', title: 'The Medication Audit Kit: the nine-step review I run with every new patient', image: picture('tools/medication-audit.webp') },
];
for (const file of fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith('.md'))) {
  const text = fs.readFileSync(`${POSTS_DIR}/${file}`, 'utf8');
  const field = (name) => { const v = text.match(new RegExp(`^${name}: (.*)$`, 'm'))?.[1]; return v?.startsWith('"') ? JSON.parse(v) : v; };
  cards.push({ slug: field('slug'), label: field('topic') ?? 'Start here', title: field('title') });
}

const html = ({ label, title, image }) => `<style>
@font-face{font-family:Lora;font-weight:400 700;src:${font('Lora')}}
@font-face{font-family:Sans;font-weight:200 900;src:${font('SourceSans3')}}
*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;background:#1A2C40;color:#F5F0E6;font-family:Sans;display:flex;border-bottom:12px solid #A85535}
.t{flex:1;padding:60px 64px 52px;display:flex;flex-direction:column}
.w{align-self:flex-start;font-family:Lora;font-weight:500;font-size:36px;letter-spacing:-.015em;line-height:1.05;border-bottom:3px solid #C4962A;padding-bottom:10px}
.w i{display:block;font:600 14px Sans;letter-spacing:.28em;color:#C4962A;margin-bottom:5px}
.l{margin-top:auto;font-weight:600;font-size:23px;letter-spacing:.14em;text-transform:uppercase;color:#C4962A}
h1{margin:14px 0 auto;font-family:Lora;font-weight:500;font-size:${title.length > 62 ? 50 : 60}px;line-height:1.18;letter-spacing:-.01em;text-wrap:balance}
.b{font-size:24px;color:rgba(245,240,230,.86)}
.p{width:${image ? 400 : 0}px;display:flex;align-items:center}.p img{width:340px;border-radius:2px;box-shadow:0 4px 40px rgba(0,0,0,.3)}
</style><div class="t"><div class="w"><i>THE</i>Geriatrician’s Guide</div><div class="l">${label}</div><h1>${title}</h1><div class="b">No placement commissions. No facility money. Ever.</div></div>${image ? `<div class="p"><img src="${image}"></div>` : ''}`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
fs.mkdirSync('public/og', { recursive: true });
for (const card of cards) {
  await page.setContent(html(card));
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `public/og/${card.slug}.jpg`, type: 'jpeg', quality: 86 });
}
await browser.close();
console.log(`${cards.length} share images written to public/og/`);
