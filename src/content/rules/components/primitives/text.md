---
title: Text
nav: Text
lead: 見出し以外のすべての文字に使う、トークンで決まる文字の部品。
order: 1110
group: Primitives
updated: 2026-12-03
---

## よい使い方

文字（Text）は、本文、詳しい説明、部品の中の文字など、見出し以外のすべての文字に使う。見出しには [Heading](/design/components/heading/) を使う。本文の文字の決まりは [Typography](/design/foundations/typography/) と [Applying typography](/design/foundations/typography/applying-typography/) にある。

### 大きさは3つから選ぶ

| 大きさ | 使う場面 |
|---|---|
| 大（large） | 長い文章。ブログのように、楽に読ませたいとき |
| 中（medium） | ふだんの大きさ。部品の中や場所の限られた所の、詳しい説明（知らせの説明など） |
| 小（small） | 細かい注記や、意味を補う知らせなどの二次的な中身。控えめに使う |

大きさごとに、アクセシビリティの基準を満たす行の高さが自動で決まる。——Convention

### 文字の色はコントラスト 4.5:1 以上

文字は、地とのコントラストを 4.5:1 以上にする。——Standard

### 文字を途中で切らない

文字を「…」で切るのは、できるだけ避ける。利用者が書いた中身を出すときのように避けられない場合だけ、何行で切るかを決めて切る。——Convention

## 詳細

### 色

文字の色は、初めは `color.text` だ。明るいときとダークのときで、読める色に自動で切り替わる。強い色の地の箱（[Box](/design/components/primitives/box/)）の中に置くと、反転した色（inverse）に自動で変わる。文字の中に文字を入れると、色は親から受け継ぐ。色は文字の色のトークンで変えられる。——Convention

### 太さ

太さは、初めはふつう（400）。半太（semibold）も選べるが、OS によって字の組み合わせが違い、太字に見えることがある。ふつう、中太（medium）、太字（bold）を使うのがよい。文の中の一部の語だけ太さを変えるときは、文字を入れ子にする。——Convention

### そろえ

左（start）、中央、右（end）にそろえられる。——Convention

### 出す要素

初めは `<span>` として出す。段落なら `<p>`、強調なら `<strong>` や `<em>` のように、意味に合う要素を選ぶ。——Convention

### ほかの中身との間は、縦並びで決める

文字は上下に余白を持たない。文字とほかの中身の間は、縦並び（[Stack](/design/components/primitives/stack/)）で決める。段落の間の値は [Typography](/design/foundations/typography/) にある。——Convention

### 変えてよい見た目は限られている

文字の部品で変えてよいのは、次のものだけだ。——Convention

- 数字の形：桁をそろえた数字（`tabular-nums`）、斜線入りのゼロ（`slashed-zero`）
- 打ち消し線（`text-decoration-line`）
- 長い語の折り返し（`overflow-wrap`）。初めは、はみ出さないように長い語でも折り返す

## 媒体ごとの違い

### Web・Wiki

部品としては使わない。アプリを作るときに従う。——Draft

決まりは、ルールブックと Wiki の本文にも当てはまる。文字の段は tokens.css の `--font-body`、`--font-ui`、`--font-body-small` などから選ぶ。表で数字を縦にそろえたいときは `font-variant-numeric: tabular-nums` を使う。文字を「…」で切らない。——Draft

### スライド

部品としては使わない。文字の段は slides.css に従う。コントラスト 4.5:1 以上と、文字を切らない決まりは同じ。——Draft

### 印刷する文書

部品としては使わない。コントラストと、文字を切らない決まりは同じ。——Draft

## 値

| Atlassian の大きさ | トークン | 値（大きさ / 行の高さ） | tokens.css で近いもの |
|---|---|---|---|
| 大 | `font.body.large` | 16px / 24px | `--font-body`（16 / 1.8） |
| 中 | `font.body` | 14px / 20px | `--font-ui`（14 / 1.45） |
| 小 | `font.body.small` | 12px / 16px | `--font-body-small`（12 / 16px） |

対応の詳しい表は [Typography](/design/foundations/typography/) にある。

## 根拠と出典

- [Atlassian Design System — Text（Usage）](https://atlassian.design/components/primitives/text/usage)：見出し以外の文字に使う、行の高さ、コントラスト 4.5:1
- [Atlassian Design System — Text（Examples）](https://atlassian.design/components/primitives/text/examples)：大きさ、色、太さ、そろえ、出す要素、余白を持たない、切らない、変えてよい見た目
- [WCAG 2.2 — 1.4.3 Contrast (Minimum)](https://www.w3.org/TR/WCAG22/#contrast-minimum)：4.5:1

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Text をトレースした |
