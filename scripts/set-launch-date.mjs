/*
 * Moves launch day: node scripts/set-launch-date.mjs 2027-01-04
 * Updates the launch date, the "Last modified" date on Terms and Privacy (which follows it),
 * and the publish date of every article in the launch set.
 */
import fs from 'node:fs';
import path from 'node:path';
import { LAUNCH_DATE, POSTS_DIR } from '../src/lib/release.mjs';

const date = process.argv[2];
if (!/^\d{4}-\d{2}-\d{2}$/.test(date ?? '')) throw new Error('Give a date like 2027-01-04');
const edit = (file, from, to) => fs.writeFileSync(file, fs.readFileSync(file, 'utf8').replace(from, to));
edit('src/lib/release.mjs', `LAUNCH_DATE = '${LAUNCH_DATE}'`, `LAUNCH_DATE = '${date}'`);
for (const f of fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith('.md'))) edit(path.join(POSTS_DIR, f), `pubDate: ${LAUNCH_DATE}`, `pubDate: ${date}`);
console.log(`Launch date is now ${date}.`);
