---
group: Typography
title: App typefaces and scale
nav: App typefaces and scale
lead: 書体の性質と、文字の大きさと行送りの段の決め方。
order: 7.2
updated: 2026-12-03
---

このルールブックの書体の決定（游ゴシック体 × Helvetica Neue。Figma のスライドも同じ）は [Typography](/design/foundations/typography/) に書く。このページは、書体の性質と、大きさの段をどう作るかを書く。

## よい使い方

段を1つ1つ目で決めると、段どうしの差がばらばらになる。決まった比で段を作り、行送りも決まった割合で決めると、どの大きさでも釣り合いがそろい、余白やアイコンの寸法ともかみ合う。

### 書体は2つの役割に分ける

書体は、見出しと本文に使う書体と、コードに使う等幅の書体の2つに分ける。コードの書体は、コードを示すときだけに使う。——Convention

### 大きさは決まった比で作った段から選ぶ

文字の大きさは、16px を基準に決まった比で大きく（小さく）した段から選ぶ。段の値は 4 の倍数に丸める。——Convention

### 行送りも決まった割合で決める

行送りは、見出しと本文で別の割合を使い、4 の倍数に丸める。余白やアイコンの寸法と同じ 4 の倍数にそろうので、ほかの土台とかみ合う。——Convention

## 詳細

### Atlassian では、Atlassian Sans と Atlassian Mono を使う

Atlassian のアプリは、見出しと本文に Atlassian Sans を、コードに Atlassian Mono を使う。——Convention

| 書体 | もとにした書体 | 使う所 |
|---|---|---|
| Atlassian Sans | Inter Variable。字形の設定を絞り、ブランドの書体と合うように整えたもの | コードを除く、アプリのすべての画面 |
| Atlassian Mono | JetBrains Mono。Atlassian Sans となじむように整えたもの | アプリの中のすべてのコード |

### 字形の設定（OpenType の機能）

Atlassian Sans は、読みやすさのために、決めた字形の設定だけを使う。ほとんどはいつも使い、一部は場面を選んで使う。——Convention

| 設定 | 使い方 |
|---|---|
| 大文字の I にセリフ（横棒）を付ける | いつも使う |
| 大文字の G にひげ（spur）を付ける | いつも使う |
| 3 の上を平らにする | いつも使う |
| ドイツ語の ß を別の字形にする | いつも使う |
| 約物と引用符を角ばった形にする | いつも使う |
| 0 に斜線を入れる（slashed zero） | データの値で、選んで使う |
| 数字の幅をそろえる（tabular figures） | 表と一覧で使う |

Atlassian Mono は、実際の使い方で読みやすくなる設定を使う。——Convention

| 設定 | 使い方 |
|---|---|
| 0 に斜線を入れる | いつも使う |
| 合字（ligature） | 使わない |

### 大きさの比は 1.2

Atlassian の大きさの段は、短三度（minor third）の比で作る。16px（1rem）を基準に 1.2 倍ずつ大きく（小さく）し、いちばん近い 4 の倍数に丸める。——Convention

### 行送りは見出し 1.2倍、本文 1.5倍

見出しの行送りは大きさの約1.2倍、本文の行送りは大きさの約1.5倍にし、いちばん近い 4 の倍数に丸める。余白やアイコンの段と合わせるためだ。——Convention

このルールブックの本文の行送りは 1.8倍で、Atlassian より広い。和文は行間を文字の50〜100%（行送り1.5〜2.0倍）にし、行が長いときは広めにする。——Standard

## 媒体ごとの違い

### Web・Wiki

書体は [Typography](/design/foundations/typography/) の決定（`--family-sans`、`--family-mono`）に従う。Atlassian Sans の字形の設定は、私たちの書体にはそのまま当てはまらない。表の数字の幅をそろえる設定だけは、`font-variant-numeric: tabular-nums` で同じことができる。——Draft

### スライド

書体は [Typography](/design/foundations/typography/) の「スライド」の決定（游ゴシック体 × Helvetica Neue。Figma でも同じ）に従う。スライドの7段は 1.2倍の比で作っていない。行送りは 4 ではなく 8 の倍数にそろえている。——Convention

### 印刷する文書

まだ決めていない。

## 値

新しい値はない。書体は tokens.css の `--family-sans` と `--family-mono` にある（[Typography](/design/foundations/typography/) の「値」）。

## 根拠と出典

- [Atlassian Design System — App typefaces and scale](https://atlassian.design/foundations/typography/product-typefaces-and-scale)：Atlassian Sans と Atlassian Mono、字形の設定、1.2倍の比、行送りの決め方
- [W3C — 日本語組版処理の要件（JLReq）](https://www.w3.org/TR/jlreq/)：和文の行間
- [WCAG 2.2 — 1.4.8 Visual Presentation](https://www.w3.org/TR/WCAG22/)：行送り

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の App typefaces and scale をトレースした。[Typography](/design/foundations/typography/) にあった大きさの比と行送りをここへ移し、書体と字形の設定を足した |
| 2026-12-04 | Figma のスライドの書体を游ゴシック体 × Helvetica Neue に直した（[Typography](/design/foundations/typography/) の「Figma でも游ゴシック体 × Helvetica Neue」） |
