import { SITE } from '../data/site';

/** The public path of a page: no trailing slash, no .html (home stays "/"). */
export const cleanPath = (pathname: string) => pathname.replace(/(\/index)?\.html$/, '').replace(/\/+$/, '') || '/';
export const absolute = (path: string) => new URL(path, SITE).href;
