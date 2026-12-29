import test from 'node:test';
import assert from 'node:assert/strict';
import { handle } from '../netlify/functions/book.mjs';

const ID = 'cs_live_' + 'a1B2'.repeat(12);
const NOW = 1_800_000_000_000;
const FILE = 'https://files.example/book.pdf';
const sale = (over = {}, charge = {}) => ({
  object: 'checkout.session', livemode: true, status: 'complete', payment_status: 'paid', created: NOW / 1000 - 60,
  line_items: { data: [{ price: { product: 'ls-1381152-4c504e54-2b51-48a7-9fd5-b96570ded12d' } }] },
  payment_intent: { latest_charge: { paid: true, refunded: false, amount_refunded: 0, disputed: false, ...charge } }, ...over,
});
const run = async (body, { id = ID, check = true, status = 200, ...opts } = {}) => {
  const calls = [];
  const fetcher = async (url, init) => { calls.push([url, init]); if (body instanceof Error) throw body; return new Response(JSON.stringify(body), { status }); };
  const res = await handle(new Request(`https://x.test/api/book?session_id=${encodeURIComponent(id)}${check ? '&check=1' : ''}`), { key: 'k', file: FILE, fetcher, now: NOW, ...opts });
  return { res, calls };
};

test('a paid sale is ready, and the download goes to the file', async () => {
  const a = await run(sale());
  assert.equal(a.res.status, 200);
  assert.deepEqual(await a.res.json(), { ready: true }); // the check never reveals the file address
  const b = await run(sale(), { check: false });
  assert.equal(b.res.status, 302);
  assert.equal(b.res.headers.get('location'), FILE);
  assert.match(b.res.headers.get('cache-control'), /no-store/);
});

test('refunded, disputed, old, test-mode, unfinished and other-product sales are refused', async () => {
  const cases = [
    sale({}, { refunded: true, amount_refunded: 9700 }), sale({}, { amount_refunded: 100 }), sale({}, { disputed: true }),
    sale({ created: NOW / 1000 - 8 * 86400 }), sale({ livemode: false }), sale({ status: 'open', payment_status: 'unpaid' }),
    sale({ line_items: { data: [{ price: { product: 'prod_other' } }] } }), sale({ payment_intent: null }), {},
  ];
  for (const c of cases) {
    assert.equal((await run(c)).res.status, 403);
    const { res } = await run(c, { check: false });
    assert.equal(res.status, 303);
    assert.equal(res.headers.get('location'), '/the-long-road/order-complete');
  }
});

test('made-up ids never reach Stripe', async () => {
  for (const id of ['', 'cs_live_x', 'cs_test_' + 'a'.repeat(40), ID + '/../../charges', '{CHECKOUT_SESSION_ID}']) {
    const { res, calls } = await run(sale(), { id });
    assert.equal(res.status, 400);
    assert.equal(calls.length, 0);
  }
  assert.equal((await run({}, { status: 404 })).res.status, 404);
});

test('missing settings, Stripe errors and pending payments fall back to the email', async () => {
  assert.equal((await run(sale(), { key: '' })).res.status, 503);
  assert.equal((await run(sale(), { file: '' })).res.status, 503);
  assert.equal((await run({}, { status: 401 })).res.status, 503);
  assert.equal((await run(new Error('down'))).res.status, 503);
  assert.equal((await run(sale({ payment_status: 'unpaid' }))).res.status, 202);
});
