import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    h1: z.string(),
    description: z.string(),
    primaryKeyword: z.string(),
    keywords: z.array(z.string()).min(2),
    category: z.enum([
      'Buying',
      'Basics',
      'Setup',
      'Apps',
      'Fixes',
      'Costs',
      'Channels & Sports',
      'Legal & Infrastructure',
    ]),
    tags: z.array(z.string()).min(1),
    datePublished: z.string(),
    dateModified: z.string(),
    readTime: z.string(),
    isMirrored: z.boolean().default(false),
    featured: z.boolean().default(false),
    ctaLabel: z.string().default('Try Free 24h Trial'),
    ctaHref: z.string().default('https://wa.me/12097559199?text=Hello%20My%20IPTV%20Sub%2C%0AI%20would%20like%20to%20get%20a%20free%20Trial.'),
    ctaNote: z.string().default('Test 4K live US channels and EPG stability on your own TV before paying a dime.'),
    imageAlt: z.string(),
    quickSummary: z.string().optional(),
    whoThisIsFor: z.string().optional(),
    faqs: z
      .array(
        z.object({
          question: z.string(),
          answer: z.string(),
        })
      )
      .optional(),
  }),
});

export const collections = { blog };
