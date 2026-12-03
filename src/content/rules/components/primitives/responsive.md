---
title: Responsive
nav: Responsive
lead: 画面の幅に応じて、見た目を変えたり、中身を出し入れしたりする。
order: 1109
group: Primitives
updated: 2026-12-03
---

## よい使い方

Responsive は、画面の幅に応じた画面を作るための、区切りの値と部品の集まりだ。

### 区切りは決まった6つから選ぶ

画面の幅の区切り（breakpoint）は、Atlassian が決めた6つから選ぶ。その場で区切りの値を作らない。——Convention

### 見た目の切り替えは、CSS の決まった書き方で書く

画面の幅で見た目を変えるときは、[CSS](/design/components/css/)（`@atlaskit/css`）の型付きのメディアクエリを使う。基本部品の `media.above`・`media.below`・`media.only` は、見た目の切り替えには使わない（非推奨）。——Convention

### 中身の出し入れには Show と Hide を使う

画面の幅によって中身を出したり隠したりするときは、Show と Hide を使う。この2つは引き続き使える。——Convention

## 詳細

### Show と Hide

| 部品 | 働き |
|---|---|
| Show | 指定の区切りより広いときに、中身を出す。それ以外は隠す |
| Hide | 指定の区切りより広いときに、中身を隠す（`display: none`） |

——Convention

### 隠しても、中身はページに残る

Show と Hide で隠した中身も、ページの中（DOM）には作られる。描かれないだけなので、速さの得はほとんどない。——Convention

### 向きをそろえて書く

Show と Hide を混ぜるときは、「より広い（above）」か「より狭い（below）」のどちらかにそろえる。読みやすく、食い違いが起きにくい。——Convention

### Tab の順を変えたいときに使う

並びの順を画面の幅で変えたいとき、CSS で順を逆にすると Tab の順とずれる。Show と Hide で順の違う2つを切り替える（[Inline](/design/components/primitives/inline/)、[Stack](/design/components/primitives/stack/)）。——Convention

## 媒体ごとの違い

### Web・Wiki

部品としては使わない。アプリを作るときに従う。——Draft

ルールブックと Wiki の区切りは、Atlassian の区切りと違う。合わせるかどうかは決めていない（[Grid](/design/foundations/grid/)）。——Draft

### スライド

使わない。1920×1080 の決まった大きさで作る。

### 印刷する文書

使わない。

## 値

区切りの値（Atlassian の Breakpoints の表）。tokens.css にはない。

| 名前 | 下限の幅 | 下限（rem） |
|---|---|---|
| xxs | 0px | 0 |
| xs | 480px | 30rem |
| sm | 768px | 48rem |
| md | 1024px | 64rem |
| lg | 1440px | 90rem |
| xl | 1768px | 110.5rem |

「その区切りだけ（only）」は、次の区切りの手前まで。たとえば sm だけは 48rem 以上 63.99rem 以下。

## 根拠と出典

- [Atlassian Design System — Responsive（Usage）](https://atlassian.design/components/primitives/responsive/usage)：`media` の非推奨、Show と Hide は使える
- [Atlassian Design System — Responsive（Examples）](https://atlassian.design/components/primitives/responsive/examples)：メディアクエリの書き方
- [Atlassian Design System — Breakpoints](https://atlassian.design/components/primitives/responsive/breakpoints)：区切りの表
- [Atlassian Design System — Show](https://atlassian.design/components/primitives/responsive/show)、[Hide](https://atlassian.design/components/primitives/responsive/hide)：働き、DOM に残る、向きをそろえる

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Responsive をトレースした |
