import { getCollection, type CollectionEntry } from 'astro:content';
import { isLive } from './release.mjs';
import { TOPICS } from '../data/topics';

export type Post = CollectionEntry<'blog'>;
export const HUB_SLUG = 'senior-care-decisions';

/** Everything live today: newest release first, then the editorial `order` within a release. */
export async function livePosts(): Promise<Post[]> {
  const all = await getCollection('blog', ({ data }) => isLive(data));
  return all.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf() || a.data.order - b.data.order);
}

export const articlesOnly = (posts: Post[]) => posts.filter((p) => !p.data.hub);

/** Topics with at least one live article, in reading order. */
export const liveTopics = (posts: Post[]) =>
  TOPICS.map((topic) => ({ ...topic, posts: posts.filter((p) => p.data.topic === topic.name) })).filter((t) => t.posts.length);

/** Up to `max` articles to read next: the named ones first, then the same topic, then the rest. */
export function relatedPosts(post: Post, posts: Post[], max = 3): Post[] {
  const others = articlesOnly(posts).filter((p) => p.slug !== post.slug);
  const named = post.data.related.map((slug) => others.find((p) => p.slug === slug)).filter((p): p is Post => !!p);
  const sameTopic = others.filter((p) => p.data.topic === post.data.topic);
  return [...new Set([...named, ...sameTopic, ...others])].slice(0, max);
}

const month = (d: Date) => d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', timeZone: 'UTC' });
export const updatedLabel = (post: Post) => `Last updated ${month(post.data.updated ?? post.data.pubDate)}`;
