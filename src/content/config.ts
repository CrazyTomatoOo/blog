import { z, defineCollection } from 'astro:content';

const postsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    // Transform string to Date object
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.string().default('Anonymous'),
    // In YAML, you can use a comma-separated list or an array
    tags: z.array(z.string()).default([]),
    // Series for organizing related posts
    series: z.string().optional(),
    seriesOrder: z.number().optional(),
    // Draft status
    draft: z.boolean().default(false),
    // Cover image
    cover: z.string().optional(),
    // SEO
    ogImage: z.string().optional(),
    canonicalURL: z.string().optional(),
  }),
});

const pagesCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    pubDate: z.coerce.date().optional(),
    updatedDate: z.coerce.date().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = {
  'posts': postsCollection,
  'drafts': postsCollection,
  'pages': pagesCollection,
};
