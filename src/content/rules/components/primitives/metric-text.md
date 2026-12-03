---
title: MetricText
nav: MetricText
lead: 大事な数、統計、データの値のような数字を、大きく見せる文字の部品。
order: 1111
group: Primitives
updated: 2026-12-03
---

## よい使い方

数字の文字（MetricText）は、大事な数、統計、データの値のような数字を見せるための、トークンで決まる文字の部品だ。使い方の決まりは [Applying typography](/design/foundations/typography/applying-typography/) の metric の節にある。

### 数字を見せるときだけ使う

数字の文字は、数字の情報を見せるために使う。ふつうの文字や見出しには使わない。——Convention

### 大きさは、置く場所で選ぶ

| 大きさ | 置く場所 |
|---|---|
| 大（large） | 大きな円グラフの真ん中の数字 |
| 中（medium） | 中くらいの円グラフの真ん中の数字 |
| 小（small） | 小さな円グラフの真ん中の数字、1つの値だけを示す枠 |

——Convention

## 詳細

### 数字のそばに、何の数かを書く

Atlassian の例では、数字のそばに何の数かを示す短い言葉を置いている（例：「93%」と「complete」）。——Convention

### そろえ

左（start）、中央、右（end）にそろえられる。——Convention

## 媒体ごとの違い

### Web・Wiki

部品としては使わない。数字を大きく見せる場面があれば、tokens.css の `--font-metric-*` を使う。——Draft

### スライド

部品としては使わない。数字を大きく見せる場面はあるが、文字の段は slides.css に従う。——Draft

### 印刷する文書

使わない。

## 値

| 大きさ | トークン | Atlassian の値 | tokens.css |
|---|---|---|---|
| 大 | `font.metric.large` | 28px / 32px、太さ 653 | `--font-metric-large`（28 / 32px、700） |
| 中 | `font.metric.medium` | 24px / 28px、太さ 653 | `--font-metric-medium`（24 / 28px、700） |
| 小 | `font.metric.small` | 16px / 20px、太さ 653 | `--font-metric-small`（16 / 20px、700） |

Atlassian の値は `@atlaskit/tokens` 20.15.0 の `token-default-values` による。

## 根拠と出典

- [Atlassian Design System — MetricText（Usage）](https://atlassian.design/components/primitives/metric-text/usage)：数字を見せる部品
- [Atlassian Design System — MetricText（Examples）](https://atlassian.design/components/primitives/metric-text/examples)：3つの大きさと置く場所、そろえ
- Atlassian の `@atlaskit/tokens` 20.15.0（`dist/cjs/artifacts/token-default-values.js`）：値

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の MetricText をトレースした |
