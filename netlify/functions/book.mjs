/*
 * Instant download for buyers of The Long Road.
 *
 * Stripe sends a buyer to /the-long-road/order-complete?session_id=cs_... The page asks this
 * function whether that checkout is a paid, unrefunded purchase of the book; only then does it
 * show the download button, which comes back here and is forwarded to the file.
 *
 * This repository is public, so the key and the file address live in Netlify's environment
 * variables, never here:
 *   STRIPE_BOOK_KEY    restricted live key, read-only
 *   BOOK_DOWNLOAD_URL  address of the current book PDF
 * If either is missing, or Stripe can't be reached, the page keeps its "check your email"
 * wording: Kit's purchase email always delivers the book too.
 */
const PRODUCT = 'ls-1381152-4c504e54-2b51-48a7-9fd5-b96570ded12d';
const SESSION = /^cs_live_[A-Za-z0-9]{20,200}$/;
const MAX_AGE_DAYS = 7; // after that, the emailed link is the way back to the file

const HEADERS = { 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer', 'X-Robots-Tag': 'noindex' };
const json = (status, body) => new Response(JSON.stringify(body), { status, headers: { ...HEADERS, 'Content-Type': 'application/json' } });

/* Pure rule, so it can be tested without Stripe. Returns 'paid', 'pending' or 'no'. */
export function verdict(s, now = Date.now()) {
  if (!s || s.object !== 'checkout.session' || s.livemode !== true) return 'no';
  if (!(s.line_items?.data ?? []).some((i) => i.price?.product === PRODUCT)) return 'no';
  if (now / 1000 - s.created > MAX_AGE_DAYS * 86400) return 'no';
  if (s.status !== 'complete') return 'no';
  if (s.payment_status === 'unpaid') return 'pending';
  const charge = s.payment_intent?.latest_charge;
  if (s.payment_status !== 'paid' || !charge || charge.paid !== true) return 'no';
  if (charge.refunded || charge.amount_refunded > 0 || charge.disputed) return 'no';
  return 'paid';
}

export async function handle(request, { key, file, fetcher = fetch, now } = {}) {
  if (request.method !== 'GET') return json(405, { ready: false });
  const url = new URL(request.url);
  const id = url.searchParams.get('session_id') ?? '';
  const checking = url.searchParams.has('check');
  const refuse = (status, reason) => (checking
    ? json(status, { ready: false, reason })
    : new Response(null, { status: 303, headers: { ...HEADERS, Location: '/the-long-road/order-complete' } }));

  if (!SESSION.test(id)) return refuse(400, 'invalid');
  if (!key || !file) return refuse(503, 'unavailable');

  let result;
  try {
    const query = new URLSearchParams([['expand[]', 'line_items'], ['expand[]', 'payment_intent.latest_charge']]);
    const res = await fetcher(`https://api.stripe.com/v1/checkout/sessions/${id}?${query}`, {
      headers: { Authorization: `Bearer ${key}` },
      signal: AbortSignal.timeout(6000),
    });
    if (res.status === 404) return refuse(404, 'invalid');
    if (!res.ok) {
      console.error('Stripe answered', res.status); // never log the key or the session
      return refuse(503, 'unavailable');
    }
    result = verdict(await res.json(), now);
  } catch (e) {
    console.error('Stripe check failed:', e?.name);
    return refuse(503, 'unavailable');
  }
  if (result === 'pending') return refuse(202, 'pending');
  if (result !== 'paid') return refuse(403, 'invalid');
  return checking ? json(200, { ready: true }) : new Response(null, { status: 302, headers: { ...HEADERS, Location: file } });
}

export default (request) => handle(request, { key: process.env.STRIPE_BOOK_KEY, file: process.env.BOOK_DOWNLOAD_URL });

export const config = { path: '/api/book' };
