export const SITE_TITLE = 'デザインルールブック';
export const SITE_DESCRIPTION = '文書・図・Webページ・UIを作るときの、形と色のルール。';

// 章の順番と名前。ページは src/content/rules/<id>/ に置く。
export const CHAPTERS = [
  { id: 'intro', title: 'はじめに', lead: '読み方と根拠の印' },
  { id: 'structure', title: '構造', lead: 'サイトや文書の分け方' },
  { id: 'foundations', title: '基礎', lead: '形と色の素になる値' },
  { id: 'components', title: '部品', lead: '役割ごとの部品' },
  { id: 'patterns', title: '型', lead: 'よくある作業の組み方' },
  { id: 'gallery', title: '図鑑', lead: '好きなデザインと実測' },
] as const;

export type ChapterId = (typeof CHAPTERS)[number]['id'];

// base（/design/）を付けたURLを作る
export const url = (path = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
