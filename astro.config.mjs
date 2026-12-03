// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import rehypeEvidence from './src/rehype-evidence.mjs';
import rehypeTableScroll from './src/rehype-table-scroll.mjs';

export default defineConfig({
  site: 'https://taisei6.github.io',
  base: '/design',
  trailingSlash: 'always',
  // MDX でも表（GFM）を使えるようにする。指定しないと .mdx の表が文字のまま出る
  integrations: [mdx({ gfm: true })],
  // コードの色分けは明るい地の github-light にする（地の色は base.css で sunken に上書き）
  markdown: { rehypePlugins: [rehypeEvidence, rehypeTableScroll], shikiConfig: { theme: 'github-light' } },
  devToolbar: { enabled: false },
});
