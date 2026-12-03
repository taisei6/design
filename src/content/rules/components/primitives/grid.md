---
title: Grid
nav: Grid
lead: CSS の grid をそのまま使う入れ物。行と列のそろった並びを作る。
order: 1106
group: Primitives
updated: 2026-12-03
---

## よい使い方

Grid は、CSS の grid の仕組みを、ほぼそのまま部品にしたものだ。

### 行と列でそろえたいときに使う

Grid は、[Flex](/design/components/primitives/flex/)、[Inline](/design/components/primitives/inline/)、[Stack](/design/components/primitives/stack/) の代わりに使える。行と列の両方でそろえたい並びに使う。——Convention

### 間はトークンでだけ決める

行の間（`rowGap`）、列の間（`columnGap`）、両方の間（`gap`）は、トークンの値しか受け付けない。書きやすくするためと、格子の空きを余白の仕組みとそろえるためだ。——Convention

## 詳細

### 決められること

| 項目 | CSS での名前 |
|---|---|
| 列の型 | `grid-template-columns`（部品では templateColumns） |
| 行の型 | `grid-template-rows`（部品では templateRows） |
| 区画の型 | `grid-template-areas`（部品では templateArea） |
| 自動で置く向き | `grid-auto-flow`（部品では autoFlow） |
| 間 | `gap`、`row-gap`、`column-gap`（トークンだけ） |

部品では、CSS の名前の頭にある `grid` を外して呼ぶ。——Convention

### 画面の幅で列の数を変えられる

画面の幅に応じて、1列から4列へのように列の数を変えられる。区切りの幅は [Responsive](/design/components/primitives/responsive/) を使う。——Convention

### ページ全体の格子とは別

ページ全体の格子（古いページの格子）は別の仕組みだ。ページの格子の決まりは [Grid](/design/foundations/grid/) を見る。——Convention

## 媒体ごとの違い

### Web・Wiki

部品としては使わない。アプリを作るときに従う。——Draft

ルールブックと Wiki の CSS で `display: grid` を書くときも、`gap` には `--space-*` を使う。——Draft

### スライド

使わない。

### 印刷する文書

使わない。

## 値

新しい値はない。間は[余白の段](/design/foundations/spacing/)（`--space-*`）を使う。

## 根拠と出典

- [Atlassian Design System — Grid（Examples）](https://atlassian.design/components/primitives/grid/examples)：代わりとして使う、トークンだけの間、型の名前、画面の幅で変える格子、古いページの格子

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Grid をトレースした |
