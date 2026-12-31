/*
 * Site-wide switches. Each one is empty until the account behind it exists;
 * an empty value simply leaves that tag out of the page.
 */
export const SITE = 'https://www.geriatriciansguide.com';
export const SITE_NAME = 'The Geriatrician’s Guide';
export const INSTAGRAM_URL = 'https://www.instagram.com/geriatriciansguide/';

/*
 * Cloudflare Web Analytics (free, cookieless). In Cloudflare: Web Analytics > Manage site.
 * Paste only the token from the snippet. The Privacy Policy names this tool, so change both together.
 */
export const CLOUDFLARE_ANALYTICS_TOKEN = 'ed5a575042f04706a3d9ef4b23e24fee';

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
