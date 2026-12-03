export const SITE_TITLE = 'TK Design Book';
export const SITE_DESCRIPTION = 'Rules for the shape and color of documents, figures, web pages and UI.';

// 章の順番と名前。ページは src/content/rules/<id>/ に置く。
// nav は左ナビとパンくずに出す英語の名前。
export const CHAPTERS = [
  // Atlassian Design System（atlassian.design）の左ナビと同じ章と順番
  { id: 'get-started', title: 'Get started', nav: 'Get started', lead: 'How to start with the design system' },
  { id: 'foundations', title: 'Foundations', nav: 'Foundations', lead: 'Base values for shape and color' },
  { id: 'components', title: 'Components', nav: 'Components', lead: 'Parts by role' },
  { id: 'rovo-ui', title: 'Rovo UI', nav: 'Rovo UI', lead: 'Rules for AI experiences' },
  { id: 'tools', title: 'Tools', nav: 'Tools', lead: 'Tools and patterns' },
  { id: 'release-phases', title: 'Release phases', nav: 'Release phases', lead: 'How parts mature' },
  // Atlassian にない、私たちの決まり（読み方、根拠の印、構造、スライド、図など）
  { id: 'tk', title: 'TK additions', nav: 'TK additions', lead: 'Our own rules, beyond Atlassian' },
] as const;

export type ChapterId = (typeof CHAPTERS)[number]['id'];

// base（/design/）を付けたURLを作る
export const url = (path = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
