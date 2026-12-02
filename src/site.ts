export const SITE_TITLE = 'TK Design Book';
export const SITE_DESCRIPTION = '文書・図・Webページ・UIを作るときの、形と色のルール。';

// 章の順番と名前。ページは src/content/rules/<id>/ に置く。
// nav は左ナビとパンくずに出す英語の名前。
export const CHAPTERS = [
  { id: 'intro', title: 'はじめに', nav: 'Getting started', lead: '読み方と根拠の印' },
  { id: 'structure', title: '構造', nav: 'Structure', lead: 'サイトや文書の分け方' },
  { id: 'foundations', title: '基礎', nav: 'Foundations', lead: '形と色の素になる値' },
  { id: 'components', title: '部品', nav: 'Components', lead: '役割ごとの部品' },
  { id: 'patterns', title: '型', nav: 'Patterns', lead: 'よくある作業の組み方' },
  { id: 'gallery', title: '図鑑', nav: 'Gallery', lead: '好きなデザインと実測' },
] as const;

export type ChapterId = (typeof CHAPTERS)[number]['id'];

// base（/design/）を付けたURLを作る
export const url = (path = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
