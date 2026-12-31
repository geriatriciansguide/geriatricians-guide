/*
 * Site-wide switches. Each one is empty until the account behind it exists;
 * an empty value simply leaves that tag out of the page.
 */
export const SITE = 'https://www.geriatriciansguide.com';
export const SITE_NAME = 'The Geriatrician’s Guide';

/*
 * Plausible (cookieless analytics). In Plausible: Site settings > Site installation.
 * Paste the script address from the snippet, e.g. https://plausible.io/js/pa-XXXXXXXX.js
 */
export const PLAUSIBLE_SRC = '';

/*
 * Google Search Console. Only needed if the domain is verified with an HTML tag
 * rather than a DNS record. Paste the content value of the tag, not the whole tag.
 */
export const GOOGLE_SITE_VERIFICATION = '';

export { LAUNCH_DATE } from '../lib/release.mjs';

/* Shown on Terms and Privacy. Attorney instruction: this is the day they are published. */
import { LAUNCH_DATE } from '../lib/release.mjs';
export const LEGAL_LAST_MODIFIED = new Date(LAUNCH_DATE).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
// The Privacy Policy changes on its own schedule. Set this to the day a change is published.
export const PRIVACY_LAST_MODIFIED = 'December 31, 2026';
