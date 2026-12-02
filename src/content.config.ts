import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const rules = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/rules' }),
  schema: z.object({
    title: z.string(),
    lead: z.string(),
    // 左ナビでの並び順（章の中）
    order: z.number().default(100),
    // 章の中のまとまり。2段なら「レイアウト/Web」
    group: z.string().optional(),
    updated: z.coerce.date(),
  }),
});

export const collections = { rules };
