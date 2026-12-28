/*
 * Run every morning by .github/workflows/release-articles.yml. When a scheduled article's
 * date has arrived, it adds the article to src/data/released.json. Committing that file is
 * what makes Netlify rebuild the site with the new article on it. On other days it does nothing.
 */
import fs from 'node:fs';
import { liveSlugs } from '../src/lib/release.mjs';

const FILE = 'src/data/released.json';
const before = fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, 'utf8')) : [];
const now = [...liveSlugs()].sort();
if (JSON.stringify(before) === JSON.stringify(now)) console.log('Nothing new today.');
else {
  fs.writeFileSync(FILE, JSON.stringify(now, null, 2) + '\n');
  console.log('New: ' + (now.filter((s) => !before.includes(s)).join(', ') || 'none (an article was removed)'));
}
