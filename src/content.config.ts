import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const rules = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/rules' }),
  schema: z.object({
    title: z.string(),
    // 左ナビに出す英語の名前（ない時は title）
    nav: z.string().optional(),
    lead: z.string(),
    // 左ナビでの並び順（章の中）
    order: z.number().default(100),
    // 章の中のまとまり（左ナビとパンくずに出るので英語）。2段なら「Layout/Web」
    group: z.string().optional(),
    // 左ナビの一番上の Quick Access に載せるときの順番（載せないページは書かない）
    quick: z.number().optional(),
    updated: z.coerce.date(),
  }),
});

export const collections = { rules };
