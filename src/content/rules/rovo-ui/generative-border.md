---
title: Generative border
nav: Generative border
lead: AI がいま中身を作っていることを示す、動く枠。
order: 9
updated: 2026-12-03
---

生成中の枠（generative border）は、Rovo のモザイク模様を動かした枠だ。AI がいま生成している中身に、目を向けてもらうために使う。Atlassian の中だけで使える部品。——Convention

## よい使い方

### 生成が進んでいる間だけ使う

この枠は表情が強く、よく目を引く。だから、生成がいま進んでいる場面にとっておく。——Convention

### 飾りや、目立たせるためには使わない

生成中を伝えるために使う。機能を目立たせる飾りにはしない。——Convention

### 生成中の印を重ねない

目を引く生成中の印を、いくつも組み合わせない。色も控えめに使う。——Convention

### 4色はべた塗りで、境目をくっきり切る

Rovo の色のトークンを、混ぜずに、境目をはっきり切って並べる。グラデーション、ぼかし、薄めた色にしない。——Convention

## 詳細

### 色の順は、時計回りに青・紫・サフラン・ライム

枠の色は Rovo の色のトークンで作り、時計回りに青 → 紫 → サフラン → ライムの順に並べる。色の決まりは [AI color](/design/rovo-ui/color/) と同じ。——Convention

### 動き続ける

枠は、生成している間ずっと動き続ける。[AI motion](/design/rovo-ui/motion/) の3つの強さのうち「目的のある」段にあたる。動きを減らす設定のときは、動きを切る。——Convention

### 枠だけで生成中を伝えない

色と動きだけでは、見えない人や動きを切った人に伝わらない。生成中であることは、言葉でも示し、読み上げにも伝える。——Standard

### 土台の線との違い

| | 土台の [Border](/design/foundations/border/) | 生成中の枠 |
|---|---|---|
| 示すこと | 境目、選択中、フォーカスなど | AI が生成していること |
| 色 | 役割の色を1つ | Rovo の4色を決まった順に |
| 動き | 動かない | 生成中は動き続ける |

——Convention

## 媒体ごとの違い

### Web・Wiki

使わない。AI が中身を生成する画面がない。AI の製品画面を作るときに従う。——Draft

### スライド

使わない。AI の話をするスライドでも、4色の枠で飾らない。飾りに使わない決まりと同じ理由だ。——Draft

### 印刷する文書

使わない。

## 値

枠の色は、Rovo の線の色のトークンを使う。tokens.css の `--color-rovo-border-*` にある（`@atlaskit/tokens` 20.15.0）。

| Atlassian の名前 | 明るいとき | ダーク | 順 |
|---|---|---|---|
| `color.rovo.border.blue` | `#1868DB` | `#357DE8` | 1 |
| `color.rovo.border.purple` | `#AF59E1` | `#BF63F3` | 2 |
| `color.rovo.border.saffron` | `#FCA700` | `#FCA700` | 3 |
| `color.rovo.border.lime` | `#6A9A23` | `#82B536` | 4 |

枠の太さ、角の丸み、動きの速さは、Atlassian のページに書いていない。ここでも決めない。

## 根拠と出典

- [Atlassian Design System — Rovo UI: Generative border](https://atlassian.design/rovo-ui/generative-border)：使う場面、色の順、べた塗り、飾りに使わない、印を重ねない
- [Atlassian Design System — Rovo UI: Motion](https://atlassian.design/rovo-ui/motion)：動き続ける枠は「目的のある」段
- [@atlaskit/tokens 20.15.0](https://www.npmjs.com/package/@atlaskit/tokens)（Apache-2.0）：`--ds-rovo-border-*` の値
- [WCAG 2.2 — 4.1.3 Status Messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html)：状態の変化を読み上げに伝える
- [WCAG 2.2 — 1.4.1 Use of Color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html)：色だけで意味を伝えない

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Rovo UI の Generative border をトレースした |
