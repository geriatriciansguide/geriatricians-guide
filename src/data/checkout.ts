/*
 * The one place the buy link for The Long Road lives. Every "Buy Now" /
 * "Get Instant Access" button imports CHECKOUT_URL from here.
 *
 * Launch is moving from Lemon Squeezy to Stripe Managed Payments.
 * Until the Stripe Payment Link exists, this still points at the Lemon Squeezy
 * checkout so the site keeps working if this change merges first.
 *
 * To switch: paste the Stripe Payment Link (https://buy.stripe.com/...) below.
 * In Stripe, set the Payment Link's "After payment" redirect to
 * https://www.geriatriciansguide.com/the-long-road/order-complete
 */
export const CHECKOUT_URL =
  'https://geriatriciansguide.lemonsqueezy.com/checkout/buy/4c504e54-2b51-48a7-9fd5-b96570ded12d';
