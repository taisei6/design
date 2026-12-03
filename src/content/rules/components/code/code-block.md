---
title: Code block
nav: Code block
lead: 何行もあるコードを、書式を保ったまま、ひとかたまりで示す。
order: 1001.1
group: Text and data display/Code
updated: 2026-12-03
---

## よい使い方

コードのかたまり（code block）は、何行もあるコードを、字下げや改行を保ったまま見せる部品。文中のコード（[Code](/design/components/code/)）に長いコードを入れると、書式が崩れて読めない。だから、1行を超えるコードはかたまりにする。

### 1行を超えるコードは、かたまりにする

関数やファイル全体など、1行や1つの式を超えるコードは、書式を保ったまま、コードのかたまりで示す。——Convention

### 見てほしい行は、強く示す

特定の行に注意を向けたいときは、その行を強く示す（line highlighting）。——Convention

### 文字と地のコントラストは 4.5:1 以上

見た目を変えるときも、すべての文字と地のコントラストを 4.5:1 以上にする。——Standard

## 詳細

### 部分

| 部分 | 役割 | 必須か |
|---|---|---|
| コード（code snippet） | 等幅の文字で書いたコードの行 | 必須 |
| 行番号（line numbers） | コードの左に出す番号。既定では出す | 任意 |

### 行番号は、元のコードに合わせて始めてよい

行番号は、出しても出さなくてもよい。既定では出す。すでにあるコードの一部を引くときは、行番号を元のファイルの行から始めてよい。——Convention

### 強く示す行の選び方

強く示す行は、1行、範囲、いくつかの範囲を選べる。指定は次の形で書く。——Convention

| 選び方 | 書き方の例 |
|---|---|
| 1行 | `3` |
| 範囲 | `1-5` |
| いくつかの範囲 | `1-5,7,10,15-20`（行と範囲をコンマで区切る） |

強く示した行の始まりと終わりには、読み上げ用の文を付けられる。目で見えない人にも、どこからどこまでが強く示した行かを伝える。——Convention

### 長い行は、横に送るのが既定

長い行は、既定ではかたまりを横にスクロールして見せる。折り返す設定もある。強く示す行と折り返しは、いっしょに使える。——Convention

横にスクロールするかたまりには、スクロールできる中身であることを伝える読み上げ用の名前を付ける（既定は「Scrollable content」）。——Convention

### 言語を指定して色を付ける

コードの言語を指定すると、言語に合わせて色が付く（構文の色分け）。指定しないときや、対応していない言語のときは、ただの文字として色を付けずに出す。——Convention

### 向きを変える文字に警告を出す

文字の並ぶ向きを変える特殊な文字（bidirectional characters）は、見た目の順と実際の順をずらし、悪意のあるコードを隠すのに使われうる。かたまりは、既定でこの文字に印と警告のヒントを付ける。——Convention

## 媒体ごとの違い

親（[Code](/design/components/code/)）と同じ。ルールブック・Wiki でのかたまりの地や文字の大きさ、スライドでの文字の大きさは、親のページに書く。

## 値

| 部分 | トークン | 値 | 補足 |
|---|---|---|---|
| 書体 | `--family-mono` | ui-monospace, SFMono-Regular, Menlo, monospace | Atlassian は `font.code` |
| 地 | `--color-background-neutral` | `#0515240F` | |
| 角の丸み | `--radius-8` | 8px | `radius.large` |
| 行の高さ | — | 20px | |
| 上下の余白 | `--space-2` | 8px | |
| 強く示す行の地 | `--color-background-neutral` | `#0515240F` | |
| 強く示す行の左の印 | `--color-border-focused` | 4px の線 | |

## 根拠と出典

- [Atlassian Design System — Code block（Usage）](https://atlassian.design/components/code/code-block/usage)：使う場面、部分、行の強調、コントラスト
- [Atlassian Design System — Code block（Examples）](https://atlassian.design/components/code/code-block/examples)：行番号、始まりの行、行の強調の書き方、長い行
- [Atlassian Design System — Code block（Code）](https://atlassian.design/components/code/code-block/code)：強く示す行の読み上げ用の文、スクロールの名前、言語の指定、向きを変える文字の警告
- Atlassian の `@atlaskit/code` 20.1.0（`code-block.compiled.css`）：地、角の丸み、余白、行の高さ、強く示す行
- [WCAG 2.2 — 1.4.3 Contrast (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)：4.5:1

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Code block をトレースした。Code のページにあった決まりを移した |
