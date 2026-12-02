import { getCollection, type CollectionEntry } from 'astro:content';
import { CHAPTERS } from './site';

export type Rule = CollectionEntry<'rules'>;
export const chapterOf = (r: Rule) => r.id.split('/')[0];

// 章の順 → まとまりの順（最初に出た順）→ order の順に並べた全ページ
export async function orderedRules(): Promise<Rule[]> {
  const all = await getCollection('rules');
  const out: Rule[] = [];
  for (const ch of CHAPTERS) {
    const pages = all
      .filter((r) => chapterOf(r) === ch.id)
      .sort((a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title, 'ja'));
    out.push(...pages);
  }
  return out;
}
