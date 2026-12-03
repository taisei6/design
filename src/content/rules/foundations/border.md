---
title: Border
nav: Border
lead: 境目を示し、部品を分け、強調するための線。太さと色の組で決める。
order: 13
updated: 2026-12-02
---

## よい使い方

### 太さは3つだけ

線の太さは、ふつうの 1px、選択中の 2px、フォーカスの 2px の3つにする。——Convention

### 太さは目立ち方、色は意味

太さで線の目立ち方を決め、色でその線の意味（状態や大事さ）を伝える。線を引くときは、いつも太さと色を組で選ぶ。——Convention

### 選択中は、2px と選択中の色を組にする

選んだものには、`--border-width-selected` と `--color-border-selected` を必ず一緒に使う。選択中のタブや、リストで選んだ項目がそれにあたる。——Convention

### フォーカスの輪は、2px とフォーカスの色を組にする

キーボードのフォーカスの輪には、`--border-width-focused` と `--color-border-focused` を必ず一緒に使う。Tab キーで移る人が、いまどこにいて何を操作できるかを、いつも見えるようにする。——Convention

キーボードで操作できる画面では、フォーカスのある場所が目に見えなければならない。——Standard

### 淡い地には、色の付いた線を足す

淡い背景だけでは、まわりとの明るさの差が 3:1 に届かないことがある。そのときは、同じ色の系統の線を足して 3:1 を満たす。——Standard

## 詳細

### 太さの一覧

| 名前 | 使う場面 | 値 |
|---|---|---|
| `--border-width` | ふつうの部品の縁と区切り線。すべての線の基準 | 1px |
| `--border-width-selected` | 群の中から選んだもの。選択中のタブ、選んだ項目 | 2px |
| `--border-width-focused` | 押せる部品のフォーカスの輪 | 2px |

Atlassian は、値は変わることがあり、目安として見るようにと書いている。値ではなく名前で選ぶ。——Convention

### ドラッグの落とし先は、選択中と分ける

ドラッグして置く先の印は、どこに置かれるかを示すもので、選択中やフォーカスとは意味が違う。Atlassian の Pragmatic drag and drop が用意する落とし先の印を使う。——Convention

### フォーカスの輪の作り方

自分で作る押せる部品には、コードでは Focusable 部品を、デザインでは Figma のライブラリの Focus Ring 部品を使う。輪の位置と角の丸みは [Radius](../radius/) の「フォーカスの輪」に従う。——Convention

### 部品が持つ線は、そのまま使う

Atlassian の部品が自分で縁やフォーカスの輪を持っているときは、まずそれを使う。描かれた後の画面で、使う側やページ側の上書きで崩れていないかを確かめる。——Convention

### 選べる部品は、状態を1つずつ確かめる

次の3つを別々に確かめる。——Convention

- 選択中で、フォーカスなし
- フォーカスあり、選択なし
- 選択中で、キーボードのフォーカスもある

フォーカスが加わっても、選択中の印は見えたままにする（[Color](../color/) の「選択中と現在地」）。キーボードの動きと、明るいとき・ダークの両方を確かめる。——Convention

### 線の色

線の色は、役割の名前で選ぶ。ふつうの区切りと縁は `--color-border`、3:1 が要る線は `--color-border-bold`、状態の線は `--color-border-success` などを使う。使い分けは [Color](../color/) に従う。——Convention

## 媒体ごとの違い

### Web・Wiki

上のとおり。——Convention

### スライド

スライドは余白を Web の2倍で組む（[Spacing](../spacing/)）。線も、タグの縁（`--slide-tag-border-width`）と要の箱の縁（`--slide-highlight-border-width`）は 2px にしている。キーボードの操作がないので、フォーカスの輪は使わない。——Draft

### 印刷する文書

ふつうの線（1px）だけを使う。操作がないので、選択中の線とフォーカスの輪は使わない。——Draft

## 値

| 名前 | 値 | 組にする色 |
|---|---|---|
| `--border-width` | 1px | `--color-border` など |
| `--border-width-selected` | 2px | `--color-border-selected`（明るいとき `#0B7A8F`、ダーク `#6DC3DA`） |
| `--border-width-focused` | 2px | `--color-border-focused`（明るいとき `#4688EC`、ダーク `#8FB8F6`） |

ほかの線の色は [tokens.css](/design/tokens.css) にある。

## 根拠と出典

- [Atlassian Design System — Border](https://atlassian.design/foundations/border)：太さの3段、太さと色の組、選択中とフォーカス、確かめ方
- [@atlaskit/tokens 20.15.0](https://www.npmjs.com/package/@atlaskit/tokens)（Apache-2.0）：`dist/esm/artifacts/themes/atlassian-shape.js` の太さの値
- [WCAG 2.2 — 2.4.7 Focus Visible、1.4.11 Non-text Contrast](https://www.w3.org/TR/WCAG22/)：フォーカスが見えること、線と部品の 3:1

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-02 | 初版。Atlassian の Border をトレースした |
| 2026-12-03 | ブランドの色を Teal（`#0B7A8F`）にしたのに合わせ、ブランド・選択中・リンクの値を書き直した（[Color](/design/foundations/color/) の「ブランドの色は Teal」） |
