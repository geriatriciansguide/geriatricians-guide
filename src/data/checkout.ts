/*
 * Every buy button links to /buy. The rules in public/_redirects send visitors in the
 * United States and its territories on to the live Stripe Payment Link (Managed Payments),
 * and everyone else to /the-long-road/us-only, because the Terms limit sales to the U.S.
 * To change the Stripe link, edit public/_redirects. After payment, Stripe sends the buyer to
 * https://www.geriatriciansguide.com/the-long-road/order-complete
 */
export const CHECKOUT_URL = '/buy';
