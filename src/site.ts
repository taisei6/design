export const SITE_TITLE = 'TK Design Book';
export const SITE_DESCRIPTION = 'Rules for the shape and color of documents, figures, web pages and UI.';

// 章の順番と名前。ページは src/content/rules/<id>/ に置く。
// nav は左ナビとパンくずに出す英語の名前。
export const CHAPTERS = [
  { id: 'intro', title: 'Getting started', nav: 'Getting started', lead: 'How to read the rules' },
  { id: 'structure', title: 'Structure', nav: 'Structure', lead: 'How sites and documents are divided' },
  { id: 'foundations', title: 'Foundations', nav: 'Foundations', lead: 'Base values for shape and color' },
  { id: 'components', title: 'Components', nav: 'Components', lead: 'Parts by role' },
  { id: 'patterns', title: 'Patterns', nav: 'Patterns', lead: 'Common tasks' },
  { id: 'gallery', title: 'Gallery', nav: 'Gallery', lead: 'Favorite designs, measured' },
] as const;

export type ChapterId = (typeof CHAPTERS)[number]['id'];

// base（/design/）を付けたURLを作る
export const url = (path = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
