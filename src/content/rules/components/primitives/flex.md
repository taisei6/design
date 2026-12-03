---
title: Flex
nav: Flex
lead: CSS の flexbox をそのまま使う入れ物。横並びや縦並びで足りないときに使う。
order: 1105
group: Primitives
updated: 2026-12-03
---

## よい使い方

Flex は、CSS の flexbox の仕組みを、ほぼそのまま部品にしたものだ。

### 横並び・縦並びより設定の少ない代わりとして使う

Flex は、[Inline](/design/components/primitives/inline/) や [Stack](/design/components/primitives/stack/) を、設定を減らして使う代わりになる。ふつうの横と縦の並びは Inline と Stack を使い、それで表しにくいときに Flex を使う。——Convention

### 間はトークンでだけ決める

Flex の間（`gap`）は、トークンの値しか受け付けない。Inline や Stack と同じで、並びの余白が[余白の段](/design/foundations/spacing/)にそろうようにするためだ。——Convention

## 詳細

### 決められること

| 項目 | CSS での名前 |
|---|---|
| 交わる向きのそろえ | `align-items` |
| 並ぶ向きのそろえ | `justify-content` |
| 折り返し | `flex-wrap`（部品では接頭の `flex` を外し、wrap と呼ぶ） |
| 向き | `flex-direction`（部品では direction と呼ぶ） |
| 間 | `gap`（トークンだけ） |

——Convention

## 媒体ごとの違い

### Web・Wiki

部品としては使わない。アプリを作るときに従う。——Draft

ルールブックと Wiki の CSS で `display: flex` を書くときも、`gap` には `--space-*` を使う。——Draft

### スライド

使わない。

### 印刷する文書

使わない。

## 値

新しい値はない。間は[余白の段](/design/foundations/spacing/)（`--space-*`）を使う。

## 根拠と出典

- [Atlassian Design System — Flex（Examples）](https://atlassian.design/components/primitives/flex/examples)：Inline と Stack の代わり、トークンだけの間、そろえ、折り返し、向き

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Flex をトレースした |
