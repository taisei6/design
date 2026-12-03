---
title: Page header
nav: Page header
lead: ページの一番上に置き、そのページが何のためのものかを示す。
order: 402
group: Layout and structure
updated: 2026-12-03
---

## よい使い方

ページの頭（page header）を読めば、そのページで何がわかるか、下に何があるかを見通せるようにする。どのページでも同じ形にして、ページを移っても迷わないようにする。

### 1つのページに1つだけ

ページの頭は、1つのページに1つだけ置く。2つ以上置かない。——Convention

### ページの一番上に置く

ページの頭は、すべてのページの始まりに置く。ポップアップ、ダイアログ、引き出し（drawer）のような小さな入れ物の上には置かない。——Convention

### 題名は短く、ページの中身を表す

題名は短くし、そのページで何がわかるかを伝える。英語の題名は、固有名詞を除き、文の頭だけを大文字にする（sentence case）。——Convention

## 詳細

### 部分は5つ

題名のほかは、必要なときだけ置く。——Convention

| 部分 | 役割 | 必須か |
|---|---|---|
| ページの格子（page grid） | ページの頭を置く区画。ページの大きさと、幅を固定するか画面に合わせるかに応じて余白を決める | 必須 |
| パンくず（breadcrumbs） | サイトの中の現在地を示す。題名の上に置く | 任意 |
| 題名（title） | ページの中身をまとめた名前 | 必須 |
| 操作（actions） | ページとその中身を変えるボタン。題名の行の終わりに置く。ボタンは主、副、控えめ、詰めた版など、[Button](../button/) の決まりにあるものを使う | 任意 |
| 検索と絞り込み（search bar and filters） | ページの中身を検索や選択で絞る。題名の下に置く | 任意 |

### 題名は省略しない

幅を画面に合わせる格子では、長い題名は折り返す。幅を固定する格子では、末尾が省略される。省略された文字は読めないので、題名はできるだけ省略されない長さにする。——Convention

### 題名にフォーカスを戻せるようにする

アクセシビリティのため、プログラムから題名へフォーカスを移せるようにしておく。——Convention

### 題名を書き換えられるようにするときは、その場で編集する部品を使う

題名をページの上で直せるようにするときは、[その場で編集する部品](../inline-edit/)を題名に使う。——Convention

## 媒体ごとの違い

### Web・Wiki

ルールブックでは、題名の帯（パンくず、題名、導入文、更新日）がページの頭に当たる。1つのページに1つだけ置く。題名は `h1` にする（[Heading](../heading/)）。Wiki（Quartz）でも、パンくずと題名をページの一番上に1回だけ置く。——Draft

### スライド

スライドの見出し帯（小見出しと題名）が、ページの頭に当たる。1枚に1つだけ置く。文字の大きさは [Typography](../../foundations/typography/) の「スライド」の節に従う。——Draft

### 印刷する文書

文書の始まりに、題名を1回だけ置く。——Draft

## 値

Atlassian の部品の値。ルールブックの題名の帯は、[Typography](../../foundations/typography/) の `--font-h1` を使っていて、この値とは違う。

| 部分 | 値 | 補足 |
|---|---|---|
| 題名の文字 | `font.heading.large`（653 24px / 28px） | 色は `--color-text` |
| ページの頭の上 / 下の余白 | 24px / 16px | `--space-6` / `--space-4` |
| 題名と操作の下の余白 | 8px | `--space-2` |
| 題名と操作の間 | 32px 以上 | `--space-8` |
| 題名と検索・絞り込みの間 | 16px | `--space-4` |

## 根拠と出典

- [Atlassian Design System — Page header（Usage）](https://atlassian.design/components/page-header/usage)：部分、1ページに1つ、置く場所、題名の書き方
- [Atlassian Design System — Page header（Examples）](https://atlassian.design/components/page-header/examples)：パンくず・操作・絞り込みの位置、題名の編集、フォーカス
- Atlassian の `@atlaskit/page-header` 13.3.5（`*.compiled.css`）：余白と題名の文字

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-02 | 初版。Atlassian の Page header をトレースした |
| 2026-12-03 | Atlassian と照合し、操作のボタンは Button の決まりに従うことを足した |
