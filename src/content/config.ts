import { defineCollection, z } from 'astro:content';
import { TOPIC_NAMES } from '../data/topics';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    /* A shorter title for search results and browser tabs. The headline on the page stays `title`. */
    searchTitle: z.string().max(60).optional(),
    /* The release date. The article appears on the site that morning, Pacific time. */
    pubDate: z.date(),
    updated: z.date().optional(),
    description: z.string(),
    /* Set on anything that must not go live whatever its date says. */
    draft: z.boolean().default(false),
    topic: z.enum(TOPIC_NAMES).optional(),
    /* The stage-by-stage guide that organizes every other article. */
    hub: z.boolean().default(false),
    /* Position among articles released on the same day. */
    order: z.number().default(50),
    lead: z.string().optional(),
    related: z.array(z.string()).default([]),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
  }),
});

export const collections = { blog };
