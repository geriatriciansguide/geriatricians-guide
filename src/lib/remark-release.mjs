/*
 * Markdown support for dated releases.
 *
 *   <!--if:some-slug--> ... <!--/if-->           shown once /blog/some-slug is live
 *   <!--unless:some-slug--> ... <!--/unless-->   shown until /blog/some-slug is live
 *
 * They can sit inside a paragraph, around whole blocks, or start in one paragraph and end
 * in another, because they are settled on the text before it is parsed as Markdown.
 * They cannot be nested. A link to an article that is not live yet, outside any marker,
 * is reduced to its text so it can never 404.
 */
import { liveSlugs } from './release.mjs';

const MARKER = /<!--\s*(\/?)(if|unless)(?::([a-z0-9-]+))?\s*-->/g;
const POST_LINK = /^\/blog\/([a-z0-9-]+)(?:#.*)?$/;

/** Removes the markers, along with whatever they hide. */
export function applyMarkers(text, live) {
  let out = '', at = 0, open = null;
  for (const m of text.matchAll(MARKER)) {
    const [tag, slash, kind, slug] = m;
    if (slash ? open?.kind !== kind : open || !slug) throw new Error(`Release marker ${tag} is out of place${open ? ` (${open.tag} is open)` : ''}`);
    if (!open || open.shown) out += text.slice(at, m.index);
    at = m.index + tag.length;
    open = slash ? null : { kind, tag, shown: live.has(slug) === (kind === 'if') };
  }
  if (open) throw new Error(`Release marker ${open.tag} is never closed`);
  return out + text.slice(at);
}

export default function remarkRelease() {
  const parse = this.parser;
  this.parser = (text, file) => parse(applyMarkers(text, liveSlugs()), file);

  return (tree) => {
    const live = liveSlugs();
    const walk = (node) => {
      if (!node.children) return;
      node.children = node.children.flatMap((child) => {
        walk(child);
        const target = child.type === 'link' && child.url.match(POST_LINK);
        return target && target[1] !== 'topic' && !live.has(target[1]) ? child.children : [child];
      });
    };
    walk(tree);
  };
}
