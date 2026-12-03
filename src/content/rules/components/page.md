---
title: Page
nav: Page
lead: 1つの画面全体を包み、格子と列で区画に分ける。
order: 401
group: Layout and structure
updated: 2026-12-03
---

Atlassian はこの部品を廃止する予定で、使い方（Usage）のページを置いていない。代わりに [Page layout](/design/components/page-layout/) を勧めているが、その Page layout もすでに非推奨で、いまの後継は[ナビゲーションの骨格（Navigation system）](../navigation-system/)。このページには、見本（Examples）と部品の値から読み取れることだけを書く。

## よい使い方

### 画面全体を1つの骨組みで包む

骨組み（page）は、1つの画面の全体を包む。その中を、格子（grid）と列（grid column）で区画に分ける。区画ごとに別の骨組みを入れない。——Convention

### 区画の幅は列の数で決める

区画の幅は、12列のうち何列を使うかで決める。たとえば本文に8列、横の補足に4列を使う。列の数を決めない区画は、残りの幅をすべて使う。——Convention

## 詳細

### 格子は12列

格子は12列ある。1列の幅は 80px で、固定の幅（fixed）にすると、格子の最大の幅は 12 × 80 = 960px になる。幅を画面に合わせる（fluid）と、最大の幅は画面の幅になる。——Convention

### 列の間は3段

列の間のすき間は、場所の広さに合わせて3段から選ぶ。既定は「ふつう（cosy）」。——Convention

| 段 | 列の間 |
|---|---|
| 広い（comfortable） | 40px |
| ふつう（cosy） | 16px |
| 狭い（compact） | 4px |

## 媒体ごとの違い

### Web・Wiki

ルールブックと Wiki の骨組み（枠、左ナビ、本文の列、目次）は、[Grid](../../foundations/grid/) のページで決める。この部品の12列の格子は、そのまま使わない。——Draft

### スライド

スライドの12列の格子は、[Grid](../../foundations/grid/) のページの「スライド」の節に従う。区画の幅を列の数で決める考え方は、この部品と同じ。——Draft

### 印刷する文書

使わない。

## 値

| 名前 | 値 | 補足 |
|---|---|---|
| 列の数 | 12 | `@atlaskit/page` の `defaultGridColumns` |
| 1列の幅 | 80px | `defaultGridColumnWidth`（8 × 10） |
| 列の間：広い / ふつう / 狭い | 40px / 16px / 4px | `spacingMapping`。tokens.css の `--space-10` / `--space-4` / `--space-1` と同じ値 |

## 根拠と出典

- [Atlassian Design System — Page（Examples）](https://atlassian.design/components/page/examples)：骨組み・格子・列の組み合わせ、廃止の予定
- Atlassian の `@atlaskit/page` 15.3.0（`constants.js`、`spacing-mapping.js`）：列の数、列の幅、列の間

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-02 | 初版。Atlassian の Page をトレースした |
| 2026-12-03 | 後継の案内を Navigation system に直した（Page layout も非推奨になっていた） |
| 2026-12-03 | 非推奨の Page layout のページへのリンクを足した |
