---
title: AI color
nav: AI color
lead: AI が動いていることを示す、印としての色。Rovo では4つのブランド色と、濃い黒・白を使う。
order: 4
updated: 2026-12-03
---

このページは、土台の [Color](/design/foundations/color/) との差分だけを書く。AI の画面でも、文字、地、線のふつうの色は土台の決まりに従う。Atlassian の AI の決まり（Rovo UI）が足しているのは、AI だと見分けるための印の色だけだ。——Convention

## よい使い方

### AI の色は「AI が動いている」印にだけ使う

Rovo では、ブランドの4色を、何かを生成している、動いている、進んでいる途中だという印として使う。この色は AI の場面のためにとっておく。ふつうの製品の色の使い方と競わせないためだ。——Convention

### 色は広い面ではなく、決まった印に付ける

Rovo の色は、画面の広い面には塗らない。生成中の枠、ロゴ、小さな絵のような決まった印にだけ付ける。控えめに使うから、印が効く。——Convention

### 4色はべた塗りにし、混ぜない

AI が動いているときは、4色を薄めずに、はっきり区切った塊で置く。グラデーション、薄めた色、ぼかし、ふわっと消える飾りにはしない。——Convention

### 鮮やかな色には、黒か白を少しだけ添える

4色だけで組まない。少しの黒か白を添えて、くっきりした対比を作る。——Convention

### 色だけで AI だと伝えない

色の見分けにくい人がいる。AI の操作には、[AI icon](/design/rovo-ui/icon/) や言葉も付ける。——Standard

## 詳細

### Rovo のブランド色は4つ

Rovo では、Atlassian のブランド色から4つを組み合わせる。——Convention

| 色 | 線に使う名前 | アイコンに使う名前 |
|---|---|---|
| 青（blue） | `color.rovo.border.blue` | `color.rovo.icon.blue` |
| 紫（purple） | `color.rovo.border.purple` | `color.rovo.icon.purple` |
| サフラン（saffron、濃い黄） | `color.rovo.border.saffron` | `color.rovo.icon.saffron` |
| ライム（lime） | `color.rovo.border.lime` | `color.rovo.icon.lime` |

### 4色が出る場所と、並べる順

4色がよく出るのは、生成中の状態（[Generative border](/design/rovo-ui/generative-border/)）、Rovo のロゴ、Rovo の小さな絵（[AI illustration](/design/rovo-ui/illustration/)）の3つ。どれも Rovo の色のトークンを使う。並べる順は、時計回りに青 → 紫 → サフラン → ライムにする。——Convention

### 黒と白で、AI の操作をふつうの UI と分ける

Rovo では、明るいテーマで濃い黒、ダークで純白を、少しだけ使う。AI の操作を、ふつうの UI と見分けるためだ。塗る色は `color.rovo.background.brand.bold`。AI の主ボタン（[AI button](/design/rovo-ui/button/)）、カーソル、共同編集で相手の位置を示す印（telepointer）に使う。——Convention

### 土台の色との違い

| | 土台 | AI（Rovo） |
|---|---|---|
| 主ボタンの面 | `color.background.brand.bold`（青） | `color.rovo.background.brand.bold`（明るいとき黒、ダークで白） |
| 色が示すこと | 役割と意味（成功、注意、危険など） | 「AI が動いている」こと |
| 塗る範囲 | 役割に応じた文字、地、線 | 決まった印だけ |

——Convention

## 媒体ごとの違い

いま、AI の製品画面は作っていない。Rovo は Atlassian の AI のブランドで、4色と黒・白はそのブランドの色だ。

### Web・Wiki

Rovo の4色と黒・白は使わない。将来、AI が作った部分や AI でできる操作に印を付けるときは、考え方だけを借りる。印にだけ塗る、べた塗りで混ぜない、AI の場面にとっておく、の3つだ。色は自分たちで決める。——Draft

### スライド

使わない。AI の話をするスライドでも、Rovo の色で飾らない。——Draft

### 印刷する文書

使わない。

## 値

tokens.css に入れてある（2026-12-03）。名前は `color.rovo.border.blue` → `--color-rovo-border-blue` のように読み替える（`@atlaskit/tokens` 20.15.0）。

| Atlassian の名前 | 明るいとき | ダーク |
|---|---|---|
| `color.rovo.background.brand.bold` | `#000000` | `#FFFFFF` |
| `color.rovo.background.brand.bold.hovered` | `#1E1F21` | `#E2E3E4` |
| `color.rovo.background.brand.bold.pressed` | `#292A2E` | `#CECFD2` |
| `color.rovo.border.blue` / `color.rovo.icon.blue` | `#1868DB` | `#357DE8` |
| `color.rovo.border.purple` / `color.rovo.icon.purple` | `#AF59E1` | `#BF63F3` |
| `color.rovo.border.saffron` / `color.rovo.icon.saffron` | `#FCA700` | `#FCA700` |
| `color.rovo.border.lime` / `color.rovo.icon.lime` | `#6A9A23` | `#82B536` |

線とアイコンの4色は、同じ値。素の色では、明るいときが Blue700、Purple600、Orange400、Lime600、ダークが Blue600、Purple500、Orange400、Lime500 にあたる。黒の段は Neutral1200（`#000000`）、Neutral1100（`#1E1F21`）、Neutral1000（`#292A2E`）。このうち `#FCA700`、`#1E1F21`、`#000000` は、tokens.css の素の値にもまだない。

## 根拠と出典

- [Atlassian Design System — Rovo UI: Color](https://atlassian.design/rovo-ui/color)：4つのブランド色、べた塗り、時計回りの順、黒と白
- [Atlassian Design System — About Rovo UI](https://atlassian.design/rovo-ui/about-rovo-ui)：色は面ではなく印に付ける（Color as signal）
- [Atlassian Design System — All tokens（Rovo の色）](https://atlassian.design/components/tokens/all-tokens#color-rovo)
- [@atlaskit/tokens 20.15.0](https://www.npmjs.com/package/@atlaskit/tokens)（Apache-2.0）：`dist/esm/artifacts/themes/atlassian-light.js` と `atlassian-dark.js` の `--ds-rovo-*` の値、`tokens-raw` の素の色の名前
- [WCAG 2.2 — 1.4.1 Use of Color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html)：色だけで意味を伝えない

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Rovo UI の Color をトレースした |
