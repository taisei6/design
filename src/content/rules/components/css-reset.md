---
title: CSS reset
nav: CSS reset
lead: Atlassian のすべての見た目の土台になる、最初に読み込む CSS。
order: 1202
group: Libraries
updated: 2026-12-03
---

## よい使い方

CSS reset は、ブラウザーごとの違いを小さく消し、多くの HTML の要素にふだんの見た目を付ける CSS だ。すべての見た目は、この上に作る。Atlassian の部品もこの土台の上に作られているので、アプリに必ず入れる。

### いちばん最初に読み込む

CSS reset は、ページの最初の CSS にする。ほかの CSS は、すべてその後に読み込む。——Convention

### 本番ではアプリと一緒に配る

本番では、外の配信網（CDN）に頼らず、アプリと一緒にまとめて配る。CDN を使うときは、止まらずに動く度合いがアプリの求めに合うかを確かめる。——Convention

### ページ全体にかける見た目は、これだけ

ページ全体にかける見た目（グローバルな見た目）として認めるのは、この CSS reset だけだ（[UI Styling Standard](/design/components/eslint-plugin-ui-styling-standard/) の `no-global-styles`）。——Convention

## 詳細

### ふだんの見た目が付く要素

次の要素に、ふだんの見た目が付く。——Convention

| まとまり | 要素 |
|---|---|
| リンク | `a`（見出しやリストの中のリンクも） |
| リスト | `ul`、`ol`、`dl`、入れ子のリスト |
| 表 | `table`、`caption` |
| 引用 | `blockquote` と `cite`、`q` |
| コード | `pre`、`code` |
| そのほか | `time`、`dfn`、`abbr`、`ins`、`del`、`sub`、`sup`、`kbd`、`var`、`small` |

### `abbr` には説明を付ける

略語（`abbr`）には、`title` か [Tooltip](/design/components/tooltip/) で、正式な名前がわかるようにする。——Convention

### `small` は理由があるときだけ

`small` の小さな文字は、はっきりした理由があるときだけ使う。——Convention

## 媒体ごとの違い

### Web・Wiki

Atlassian の CSS reset そのものは使っていない。アプリを作るときに従う。——Draft

考え方は同じにする。ルールブックは base.css の最初で、すべての要素の余白を 0 にし、`box-sizing` をそろえている。リセットは最初に置き、ほかの見た目はその後に書く。ページ全体にかける見た目はリセットと土台（`body`、`a` など）だけにし、ほかは部品や本文の入れ物の中で書く。——Draft

### スライド

使わない。

### 印刷する文書

使わない。

## 値

新しい値はない。

## 根拠と出典

- [Atlassian Design System — CSS reset（Examples）](https://atlassian.design/components/css-reset/examples)：最初に読み込む、本番での配り方、ふだんの見た目が付く要素、`abbr`、`small`
- [Atlassian Design System — UI Styling Standard（no-global-styles）](https://atlassian.design/components/eslint-plugin-ui-styling-standard/no-global-styles)：グローバルな見た目は CSS reset だけ

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の CSS reset をトレースした |
