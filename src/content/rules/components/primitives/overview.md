---
title: Primitives
nav: Overview
lead: 並べ方、見た目、操作の土台になる、いちばん小さな部品の集まり。ほかの部品もこれで組み立てる。
order: 1101
group: Primitives
updated: 2026-12-03
---

基本部品（primitive）は、要素の置き方と見た目を受け持つ、組み合わせて使う部品だ。アイコンのまわりの余白のような小さな判断から、ページ全体の組み立てのような大きな判断まで、同じ部品の組み合わせで作る。Atlassian では、ほかの部品もこれで組み立てている。

考え方（3つの部品の役割、Figma のオートレイアウトとの対応、引き渡し）は [Layout primitives](/design/foundations/spacing/primitives/) に書いた。このページと下のページには、コードで使う部品の決まりを置く。

## よい使い方

### 基本部品はトークンで動く

基本部品は、余白と色を[トークン](/design/foundations/tokens/)で受け取る。決まった値の中から選ぶので、毎回の判断が減り、うっかりした間違いも防げる。——Convention

### 画面を、まず箱に分け、次に横と縦に分ける

基本部品を使う最初の仕事は、デザインのどこに部品が当てはまるかを見つけることだ。基本部品は Figma のライブラリにはない。だからデザインを、役に立つところまで細かく、並べ方の単位に分けて読む。——Convention

1. 同じ働きをするまとまり、1つの目的を持つまとまりを見つけ、箱（[Box](/design/components/primitives/box/)）で囲む。
2. 箱の中と箱のまわりの並びを、横並び（[Inline](/design/components/primitives/inline/)）と縦並び（[Stack](/design/components/primitives/stack/)）に分ける。

### 3つで足りない並べ方は、ほかの基本部品で作る

箱・横並び・縦並びで表しにくい並べ方は、[Flex](/design/components/primitives/flex/)（CSS の flexbox）、[Grid](/design/components/primitives/grid/)（CSS の grid）、[Bleed](/design/components/primitives/bleed/)（はみ出し）で作る。——Convention

### 操作できるものは、専用の基本部品で作る

自作のボタンは [Pressable](/design/components/primitives/pressable/)、自作のリンクは [Anchor](/design/components/primitives/anchor/) で作る。ただし、どちらも既存の部品で足りないときだけ使う。——Convention

## 詳細

### 基本部品の一覧

| 部品 | 受け持つこと |
|---|---|
| [Box](/design/components/primitives/box/) | トークンを使える、ふつうの入れ物 |
| [Inline](/design/components/primitives/inline/) | 子を横に並べる |
| [Stack](/design/components/primitives/stack/) | 子を縦に積む |
| [Flex](/design/components/primitives/flex/) | CSS の flexbox をそのまま使う |
| [Grid](/design/components/primitives/grid/) | CSS の grid をそのまま使う |
| [Bleed](/design/components/primitives/bleed/) | 親の余白を打ち消して、外へはみ出す |
| [XCSS](/design/components/primitives/xcss/) | 基本部品に見た目を足す書き方（廃止の予定） |
| [Responsive](/design/components/primitives/responsive/) | 画面の幅で見た目や表示を変える |
| [Text](/design/components/primitives/text/) | 見出し以外の文字 |
| [MetricText](/design/components/primitives/metric-text/) | 大きな数字 |
| [Pressable](/design/components/primitives/pressable/) | 自作のボタン |
| [Anchor](/design/components/primitives/anchor/) | 自作のリンク |
| [Focusable](/design/components/primitives/focusable/) | フォーカスの枠を付ける |

——Convention

### 段階

基本部品は Beta（新しく、使ってよい。大きな変更には連絡と支えがある）の段階にある。——Convention

### 並べ方を見つける手助け

ESLint の規則 `use-primitives` は、どの基本部品が当てはまりそうかを提案する（[ESLint plugin](/design/components/eslint-plugin-design-system/)）。——Convention

## 媒体ごとの違い

### Web・Wiki

部品としては使わない。このルールブック（Astro）と Wiki（Quartz）は、Atlassian の部品で作っていない。アプリを作るときに従う。——Draft

ただし考え方は、ルールブックと Wiki の CSS にもそのまま当てはまる。次のように読み替える。——Draft

- 余白は入れ物が持つ。部品の外側に余白を付けず、並べる親が `gap` や内側の余白で間を決める。ルールブックの本文で、段落の間を `.prose > * + *` が `--gap-paragraph` で一括して決めているのは、この形だ。
- 値はトークンで書く。余白は `--space-*`、色は `--color-*` と `--elevation-*` の役割名を使い、生の値を書かない。
- 並べ方は、まず箱、次に横か縦に分けてから CSS を書く。横は `display: flex`、縦は `display: flex; flex-direction: column`、間は `gap` にする。

### スライド

部品としては使わない。Figma のオートレイアウトで同じ組み立てをする（[Layout primitives](/design/foundations/spacing/primitives/) のスライドの節）。——Draft

### 印刷する文書

使わない。

## 値

新しい値はない。余白は[余白の段](/design/foundations/spacing/)（`--space-*`）を使う。

## 根拠と出典

- [Atlassian Design System — Primitives（About）](https://atlassian.design/components/primitives/overview/about)：基本部品の目的、一覧、使い方の手順、`use-primitives`
- [Atlassian Design System — Layout primitives](https://atlassian.design/foundations/spacing/primitives)：考え方

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Primitives をトレースした |
