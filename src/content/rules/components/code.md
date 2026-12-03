---
title: Code
nav: Code
lead: 文中の短いコードと、何行もあるコードを、本文と見分けて示す。
order: 1001
group: Text and data display
updated: 2026-12-03
---

Atlassian の Code には、文中に置く短いコード（code）と、何行もあるコードのかたまり（code block）の2つがある。このページでは両方を扱う。

## よい使い方

### コードを示すときだけ使う

コードの書式は、コードを示すときだけに使う。文中でも、かたまりでも同じ。強調や飾りには使わない。——Convention

### 文中のコードは、短いものだけ

文中のコードは、変数の名前やコマンドなど、短いコードを本文から目立たせるときに使う（例：`yarn changeset` を実行する）。——Convention

### 1行を超えるコードは、かたまりにする

関数やファイル全体など、1行や1つの式を超えるコードは、書式を保ったまま、コードのかたまりで示す。——Convention

### 文字と地のコントラストは 4.5:1 以上

見た目を変えるときも、すべての文字と地のコントラストを 4.5:1 以上にする。——Standard

## 詳細

### コードのかたまりの部分

| 部分 | 役割 | 必須か |
|---|---|---|
| コード（code snippet） | 等幅の文字で書いたコードの行 | 必須 |
| 行番号（line numbers） | コードの左に出す番号。既定では出す | 任意 |

### 行番号は、元のコードに合わせて始めてよい

すでにあるコードの一部を引くときは、行番号を元のファイルの行から始めてよい。——Convention

### 見てほしい行は、強く示す

特定の行に注意を向けたいときは、その行を強く示す（line highlighting）。1行、範囲、いくつかの範囲を選べる。——Convention

### 長い行は、横に送るのが既定

長い行は、既定ではかたまりを横にスクロールして見せる。折り返す設定もある。——Convention

### 文中のコードは、本文の文字に合わせて縮む

文中のコードの文字は、まわりの本文の 0.875 倍の大きさにする。行の高さは本文に合わせる。行をまたぐときも、地と角の丸みは行ごとに付ける。——Convention

## 媒体ごとの違い

### Web・Wiki

Markdown では、バッククォート1つで囲んだものが文中のコード、3つ並べた行で囲んだものがコードのかたまりになる。ルールブックは、文中のコードを本文の 0.8125 倍、地を `--color-background-neutral`、角の丸み 4px にしている。コードのかたまりは、地を `--elevation-surface-sunken`、角の丸み 8px、文字を 13px にしている。かたまりの地は Atlassian（`--color-background-neutral`）と違う。——Draft

Wiki のコードは、文中もかたまりも本文の 0.875 倍の文字にしている。かたまりの地は Atlassian と同じ `--color-background-neutral`、内側 8px、行送り 20px。——Convention

### スライド

コードの文字も、[Typography](../../foundations/typography/) の「スライド」の節の段（本文 32px、補足 24px）に合わせる。20px より小さくしない。スライドに置くコードの書体は、まだ決めていない。——Draft

### 印刷する文書

Web と同じく、文中のコードとかたまりを分ける。——Draft

## 値

| 部分 | トークン | 値 | 補足 |
|---|---|---|---|
| 書体 | `--family-mono` | ui-monospace, SFMono-Regular, Menlo, monospace | Atlassian は `font.code`（400、本文の 0.875 倍 / 行の高さ 1、Atlassian Mono） |
| 文字の色 | `--color-text` | `#292A2E` | |
| 地（文中もかたまりも） | `--color-background-neutral` | `#0515240F` | |
| 文中の角の丸み | `--radius-4` | 4px | `radius.small` |
| 文中の内側の余白 | — | 上下 2px、左右 0.5 文字 | |
| かたまりの角の丸み | `--radius-8` | 8px | `radius.large` |
| かたまりの行の高さ | — | 20px | |
| かたまりの上下の余白 | `--space-2` | 8px | |
| 強く示す行の左の印 | `--color-border-focused` | 4px の線 | |

## 根拠と出典

- [Atlassian Design System — Code（Usage）](https://atlassian.design/components/code/usage)：コントラスト
- [Atlassian Design System — Code（Examples）](https://atlassian.design/components/code/examples)：文中のコードを使う場面
- [Atlassian Design System — Code block（Usage）](https://atlassian.design/components/code/code-block/usage)：かたまりを使う場面、部分
- [Atlassian Design System — Code block（Examples）](https://atlassian.design/components/code/code-block/examples)：行番号、行の強調、長い行
- [Atlassian Design System — Applying typography](https://atlassian.design/foundations/typography/applying-typography)：コードの書式はコードだけに使う
- Atlassian の `@atlaskit/code` 20.1.0（`code.compiled.css`、`code-block.compiled.css`）：地、角の丸み、余白
- [WCAG 2.2 — 1.4.3 Contrast (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)：4.5:1

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-02 | 初版。Atlassian の Code と Code block をトレースした |
| 2026-12-03 | Wiki の節を、Atlassian に合わせた Wiki の今の値（_wiki 8838820）に書き直した |
