---
group: Spacing
title: Layout primitives
nav: Layout primitives
lead: 並べ方の部品（primitive）の考え方。箱、横並び、縦並びの3つを組み合わせて、余白と配置を決める。
order: 4.1
updated: 2026-12-03
---

並べ方の部品（primitive）は、子の要素をどう置くかを受け持つ、組み合わせて使う部品だ。アイコンのまわりの余白のような小さな判断から、ページ全体の組み立てのような大きな判断まで、同じ部品の組み合わせで作る。

## よい使い方

並べ方の判断を毎回その場でしていると、同じ並びでも画面ごとに余白が変わる。並べ方の部品は、よくある並べ方の答えを部品にしたものだ。部品に任せると、[トークン](/design/foundations/tokens/)と決まりがそのまま守られる。

### 並べ方は3つの部品の組み合わせで作る

並べ方の部品は、いま3つある。箱（Box）、横並び（Inline）、縦並び（Stack）だ。それぞれが別の並べ方を受け持つ。込み入った画面は、1つの部品で作らず、いくつかを入れ子にして作る。——Convention

### 余白と色はトークンで渡す

並べ方の部品は、トークンと組みで使うように作られている。要素の間の余白は[余白の段](/design/foundations/spacing/)から、地の色は[色の役割](/design/foundations/color/)から選んで渡す。生の値を書かない。——Convention

### デザインでは、オートレイアウトで同じ組み立てをする

並べ方の部品はコードの部品で、Figma のライブラリには出てこない。それでもデザインする人は、部品の働きを知っておく。デザインの中でオートレイアウト（auto layout）を考えて使い、間の余白に余白の段を使うと、デザインとコードの組み立てがそろう。——Convention

## 詳細

### 3つの部品

| 部品 | 受け持つこと | 例 |
|---|---|---|
| 箱（[Box](https://atlassian.design/components/primitives/box/examples)） | トークンを使える、ふつうの入れ物。中身に地の色や外側の余白などの見た目を付ける | カードの並びを囲み、外側の余白と地の色を付ける。カード1枚1枚にも使える |
| 横並び（[Inline](https://atlassian.design/components/primitives/inline/examples)） | 子の要素を横に並べる | カードを横に並べ、カードの間の余白を決める |
| 縦並び（[Stack](https://atlassian.design/components/primitives/stack/examples)） | 子の要素を縦に積む | 見出しとカードの並びの間を1つの縦並びで、カードとカードの間を別の縦並びで、それぞれ違う余白で分ける |

——Convention

### Figma のオートレイアウトとの対応

並べ方の部品は、Figma のオートレイアウトをかけたフレームとほぼ同じ働きをする。——Convention

| 部品 | Figma で近いもの |
|---|---|
| 箱 | 中身に見た目を付け、縦と横の内側の余白を取ったフレーム |
| 横並び | 横方向で、要素の間の余白を決めたフレーム |
| 縦並び | 縦方向で、要素の間の余白を決めたフレーム |

Figma では、1つのフレームが「入れ物（箱）」と「並べ方（横か縦）」を兼ねる。コードでは2つを分け、外側の箱の中に横並びか縦並びを入れる（その中にさらに部品を入れることもある）。デザインで1つのフレームだけで画面を作ることがないのと同じで、並べ方の部品も組み合わせて使う。——Convention

### 引き渡し

デザインする人が並べ方の部品を直接使うことはない。引き渡しを助けるのは、オートレイアウトを考えて組むことと、余白にできるだけ余白の段を使うことの2つだ。そうすると、コードを書く人がそのまま部品に置き換えられる。——Convention

## 媒体ごとの違い

### Web・Wiki

部品としては使わない。このルールブックと Wiki は Atlassian の部品で作っていない。アプリを作るときに従う。——Draft

### スライド

Figma で作るスライドは、箱や項目の並びをオートレイアウトで組み、間の余白に[スライドの余白の段](/design/foundations/spacing/)（16・32・48・64、箱の内側 40）を使う。——Draft

### 印刷する文書

使わない。

## 値

新しい値はない。間の余白は[余白の段](/design/foundations/spacing/)（`--space-*`）を使う。

## 根拠と出典

- [Atlassian Design System — Layout primitives](https://atlassian.design/foundations/spacing/primitives)：3つの部品、トークンとの組み、Figma のオートレイアウトとの対応、引き渡し
- [Atlassian Design System — Primitives](https://atlassian.design/components/primitives/overview)：コードでの使い方（Box、Inline、Stack）

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Layout primitives をトレースした |
