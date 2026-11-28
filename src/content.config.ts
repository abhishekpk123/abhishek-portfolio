import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Case studies. One Markdown file per project in src/content/work/.
 * `draft: true` keeps an entry out of the production build and the sitemap (it still renders
 * in `npm run dev` so you can preview it). Flip it to false to publish: the project card then
 * links to /work/<slug> with a shared-element transition instead of the Framer portfolio.
 */
const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      slug: z.string(),
      client: z.string(),
      type: z.string(),
      year: z.string(),
      summary: z.string(),
      role: z.string(),
      /** For example "Jun to Oct 2026, then monthly releases". */
      timeline: z.string().optional(),
      /** Where the project stands today, for example "Live at the counter since 23 Oct 2026". */
      status: z.string().optional(),
      stack: z.array(z.string()),
      chips: z.array(z.string()),
      /** Optional cover image (put it in src/assets/work/). Without it the card's CSS art is used. */
      cover: image().optional(),
      coverAlt: z.string().optional(),
      draft: z.boolean().default(true),
      order: z.number(),
    }),
});

export const collections = { work };
