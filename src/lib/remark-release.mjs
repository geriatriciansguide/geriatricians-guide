/*
 * Markdown support for dated releases.
 *
 *   <!--if:some-slug--> ... <!--/if-->           shown once /blog/some-slug is live
 *   <!--unless:some-slug--> ... <!--/unless-->   shown until /blog/some-slug is live
 *
 * Both work inside a paragraph or around whole blocks. A link to an article that is
 * not live yet, outside any marker, is reduced to its text so it can never 404.
 */
import { liveSlugs } from './release.mjs';

const OPEN = /^<!--\s*(if|unless):([a-z0-9-]+)\s*-->$/;
const CLOSE = /^<!--\s*\/(if|unless)\s*-->$/;
const POST_LINK = /^\/blog\/([a-z0-9-]+)(?:#.*)?$/;

export default function remarkRelease() {
  return (tree, file) => {
    const live = liveSlugs();

    const walk = (node) => {
      if (!node.children) return;
      const out = [];
      let hiding = null; // the marker kind currently hiding content
      let open = null;
      for (const child of node.children) {
        if (child.type === 'html') {
          const start = child.value.trim().match(OPEN);
          if (start) {
            if (open) file.fail(`Release marker "${start[2]}" opens inside another one`, child);
            open = start[1];
            const shown = live.has(start[2]) === (start[1] === 'if');
            hiding = shown ? null : start[1];
            continue;
          }
          const end = child.value.trim().match(CLOSE);
          if (end) {
            if (open !== end[1]) file.fail(`Release marker closes "${end[1]}" but "${open}" is open`, child);
            open = hiding = null;
            continue;
          }
        }
        if (hiding) continue;
        walk(child);
        const target = child.type === 'link' && child.url.match(POST_LINK);
        if (target && target[1] !== 'topic' && !live.has(target[1])) out.push(...child.children);
        else out.push(child);
      }
      if (open) file.fail(`Release marker "${open}" is never closed`, node);
      node.children = out;
    };
    walk(tree);
  };
}
