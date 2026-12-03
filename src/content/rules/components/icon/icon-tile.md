---
title: Icon tile
nav: Icon tile
lead: アイコンを色の付いた四角い地に載せ、大きく目立たせる。
order: 203.1
group: Images and icons/Icon
updated: 2026-12-03
---

## よい使い方

アイコンタイル（Icon tile）は、アイコンを色の付いた四角い地に載せる部品。大きさや角の丸みは [Tile](/design/components/tile/) から受け継ぐ。見出しや文のまとまりの横で、アイコンを目立たせたいときに使う。ふつうの [Icon](/design/components/icon/) は大きさが決まっているが、Icon tile は大きくして使える。

### 濃い版は控えめに

濃い（bold）版は、ひとつだけで立つ要素を目立たせるときだけ使う。一覧や表のような詰まった場所には使わない。——Convention

### 大きさは、横に並ぶ中身の高さに合わせる

大きさは 20px から 48px まである。横に並ぶ中身の高さに近いものを選ぶ。それより小さいタイルを選ばない。——Convention

### 小さな要素の横には置かない

Icon tile は、大きな中身のまとまりを支える目印になる。1行の本文のような小さな要素の横には置かず、ふつうの [Icon](/design/components/icon/) を使う。——Convention

## 詳細

### 部位は2つ

| 部位 | 内容 |
|---|---|
| 前のアイコン | アイコンの一覧から、どれでも選べる |
| 地 | 既定の版は中立の地（`--color-background-neutral`）。濃い版は、決まったアクセント色の組から選ぶ |

### 大きさは5段

| 名前 | 大きさ |
|---|---|
| xsmall | 20px |
| small | 24px |
| medium（既定） | 32px |
| large | 40px |
| xlarge | 48px |

20px より小さいものはない。小さくしたいときは、ふつうの [Icon](/design/components/icon/) を使う。——Convention

### 色は決まった版から選ぶ

色は、アクセント色の色相ごとに、既定の版と濃い版がある（青、灰、緑、ライム、マゼンタ、橙、紫、赤、青緑、黄）。アプリ全体でそろえるため、独自の色に変えない。——Convention

### ほかの部品との使い分け

- ページやバグなど、Atlassian 固有の内容の種類を表すときは [Object tile](/design/components/object/object-tile/)。——Convention
- アイコン以外のものを載せるときは [Tile](/design/components/tile/)。——Convention
- 地のないアイコンは [Icon](/design/components/icon/)。内容の種類の記号は [Object](/design/components/object/)。——Convention

## 媒体ごとの違い

親（[Icon](/design/components/icon/)）と同じ。

## 値

| 版 | 地 | アイコンの色 | 補足 |
|---|---|---|---|
| 既定（例：青） | Tile の既定の地（`--color-background-neutral`） | `--color-icon-accent-blue` | 色相ごとに `--color-icon-accent-〈色〉` |
| 濃い（例：青） | `--color-background-accent-blue-subtle` | `--color-icon` | 色相ごとに `--color-background-accent-〈色〉-subtle` |
| 既定の灰 | Tile の既定の地 | `--color-icon-subtle` | |
| 濃い灰 | `--color-background-neutral-bold` | `--color-icon-inverse` | |

角の丸みと大きさは [Tile](/design/components/tile/) の値を使う。

## 根拠と出典

- [Atlassian Design System — Icon tile（Usage）](https://atlassian.design/components/icon/icon-tile/usage)：役割、部位、大きさ、色、濃い版の使いどころ、大きさの選び方、小さな要素と組ませない、関係する部品
- [Atlassian Design System — Icon tile（Examples）](https://atlassian.design/components/icon/icon-tile/examples)：大きさの段、色の版
- [@atlaskit/icon 38.3.0](https://unpkg.com/@atlaskit/icon@38.3.0/dist/es2019/components/icon-tile/index.js)：版ごとの地とアイコンの色（`components/icon-tile`）

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Icon tile をトレースした。Icon のページにあった決まりを移した |
