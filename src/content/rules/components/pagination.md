---
title: Pagination
nav: Pagination
lead: 多すぎる結果を、いくつかのページに分けて、ページの間を行き来できるようにする。
order: 705
group: Navigation
updated: 2026-12-03
---

## よい使い方

ページ送り（pagination）は、1ページに出しきれない数の結果を分けるための部品である。一度に多くを見せて、読む人を圧倒しないために使う。表の一覧、検索の結果、名簿などに使う。

### 「多すぎる」かは、3つで決める

1ページに出す数は、次の3つで決める。——Convention

- 読み込みにかかる時間
- 1件あたりの情報の量
- 使える画面の広さ

### 結果の下に置く

ページ送りは、一覧の下に置く。——Convention

### 見せるページ番号の数に上限を設ける

「…」も数に入れて、せまい画面では 7 つまで、広い画面では 14 まで。——Convention

## 詳細

### 部分

| 部分 | 役割 |
|---|---|
| 前へ・次へ | いまのページから1つ前・1つ後へ移る矢印 |
| ページ番号 | 押すとそのページへ移る数字 |
| 省略（truncation） | ページが多いとき、間を「…」にまとめる |

### 省略の動き

- 「…」は押せない。省いたページへ行くには、その近くの番号を選ぶ。たとえば 1〜5 が見えているなら、5 を選ぶと 6 が出てくる。——Convention
- いまのページが、最初のページからも最後のページからも 5 ページより離れているときは、両側を「…」にする（二重の省略）。——Convention

### 番号はボタンのリンク

各ページ番号は、結果をすばやく行き来するためのボタン（控えめな形）である。いまのページの番号は、選んでいる状態の見た目にする。——Convention

### はじめに選ぶページを決めてよい

開いたときに選んでおくページは、1ページ目でなくてもよい。決めた番号のページを選んだ状態で出せる。——Convention

### 関係する部品

ページ送りは、たいてい表と一緒に使う。表の中での使い方は [Dynamic table](/design/components/dynamic-table/) の例を見る。——Convention

### アクセシビリティ

- ページ送り全体と、前へ・次へ・各番号に、支援技術向けの名前（`aria-label`）を付ける。日本語のサイトなら名前も日本語にする。——Convention
- せまい画面で使う人のために、見せる番号の数を減らす。——Convention

## 媒体ごとの違い

### このルールブックと Wiki

いまは使わない。どちらも、ページ送りが要るほど長い一覧がない。——Draft

ルールブックの本文の下にある「Previous・Next」（`src/components/Pager.astro`）は、章の中を順に読むための部品で、この部品ではない。——Draft

### スライド

使わない。

### 印刷する文書

使わない。

## 値

| 名前 | 値 | 補足 |
|---|---|---|
| `--color-background-neutral-subtle-hovered` | `#0515240F` | 番号にマウスを重ねたとき |
| `--color-background-selected` | `#0515240F` | いまのページの番号の地 |
| `--color-text-selected` | `#292A2E` | いまのページの番号の文字 |
| `--color-border-selected` | `#EF5600` | いまのページの番号の縁。太さ 1px（`--border-width`） |
| 見せる数の既定 | 7 | `@atlaskit/pagination` の `max` の既定値 |

## 根拠と出典

- [Atlassian Design System — Pagination（Usage）](https://atlassian.design/components/pagination/usage)：使う場面、部品、見せる数、省略の動き
- [Atlassian Design System — Pagination（Examples）](https://atlassian.design/components/pagination/examples)：省略と二重の省略、はじめに選ぶページ
- Atlassian の `@atlaskit/pagination` 17.3.6：番号は控えめな形のボタン、見せる数の既定
- Atlassian の `@atlaskit/button`（standard-button）：選んでいる状態の地・文字・縁

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-02 | 初版。Atlassian の Pagination をトレースした |
| 2026-12-03 | Atlassian と照合し、はじめに選ぶページと、表（Dynamic table）との関係を足した |
| 2026-12-03 | Web の地を灰（`#EEEEEE`）にしたのに合わせ、値の表の明るいときの値を tokens.css の新しい値にした（[Color](/design/foundations/color/) の「Web の地は明るい灰」） |
