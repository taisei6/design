// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import rehypeEvidence from './src/rehype-evidence.mjs';

export default defineConfig({
  site: 'https://taisei6.github.io',
  base: '/design',
  trailingSlash: 'always',
  integrations: [mdx()],
  markdown: { rehypePlugins: [rehypeEvidence] },
  devToolbar: { enabled: false },
});
