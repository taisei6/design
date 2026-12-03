---
title: Design tokens
nav: Design tokens
lead: デザインの決めごとに名前を付けてしまう仕組みを、コードで使うための道具。全トークンの一覧もここにある。
order: 1203
group: Libraries
updated: 2026-12-03
---

デザイントークン（design token）は、デザインの決めごとに名前を付けてしまう、ただ1つのよりどころだ。考え方と tokens.css の組み立ては [Tokens](/design/foundations/tokens/) に書いた。このページには、`@atlaskit/tokens` をコードで使うときの決まりと、トークンの使い方の例を置く。

全トークンの一覧は、ここには写さない。私たちの値は [tokens.css](/design/tokens.css) にある。Atlassian の一覧は [All tokens](https://atlassian.design/components/tokens/all-tokens) にある。

## よい使い方

### 値ではなく、トークンの名前で書く

色、余白、文字、角の丸み、影、動きは、トークンの名前で書く。色は必ずトークンにする。そうしないと、テーマを切り替えたとき、画面の一部だけがテーマに付いてこない事故が起きる。余白と形のトークンも、強くすすめる。見た目がそろい、後の変更が楽になる。——Convention

### 組み合わせが表にないときは、コントラストを確かめる

トークンの組み合わせ（地と文字など）には、Atlassian が示す例がある。例にない組み合わせを使うときは、WCAG の AA を満たすかを確かめる。——Standard

### 負の余白は、余白のトークンに -1 を掛けるだけ

負の余白が要るときは、`calc` で余白のトークンに -1 を掛ける。足す、引く、割るなどの計算はしない。-1 以外の数も掛けない。——Convention

### 角の丸みは、迷ったら小さいもの

角の丸みは、迷ったら初めの `radius.small` を使う。要素を入れ子にするときは、外側の要素の丸みをいちばん大きくする。——Convention

## 詳細

### トークンの使い方の例

| 例 | 使うトークン |
|---|---|
| ボタン | 地、文字などのトークン。状態（重ねた、押した）ごとに別のトークンを当てる |
| ダイアログ | 面（surface）と影（shadow）のトークンで高さ（elevation）を示す。面のトークンで、下の中身が透けないようにする |
| 札（Tag） | 決まった意味のない色には、アクセントの色を使う |
| 表 | 横にスクロールする表に、隠れた中身があることを示す影を付ける |
| グラフ | データを表す部分には、グラフの色のトークンを使う（[Data visualization color](/design/foundations/color/data-visualization-color/)） |

——Convention

### 面の高さは5つ

ふつうに使う面の高さは5つある。沈んだ（sunken）、ふつう（default）、入れ物（container）、浮いた（raised）、重なる（overlay）だ。浮いたと重なるは、面の色と、それに合う影を組みで使う。——Convention

### コードでの使い方

- `token()` は、点で区切ったトークンの名前を受け取り、CSS の変数を返す。知らない名前には警告を出す。——Convention
- `token()` には、予備の値（fallback）を渡せる。テーマの CSS がないときに、その値が出る。予備の値は、いまアプリで見えている色にしておく。——Convention
- `<canvas>` のように CSS の変数を受け継げない所では、`getTokenValue()` でいまのテーマの値を取る。——Convention

### テーマの切り替え

`setGlobalTheme()` は、ページの `<html>` の `data-theme` と `data-color-mode` を書き換え、要るテーマの CSS を読み込む。色の切り替え（colorMode）を `auto` にすると、OS の設定に従って明るいかダークかが決まる。——Convention

### 選択の状態の色

機能の切り替え（`platform-dst-tokens-finesse`）を入れると、選択の状態の色のトークンが、青ではなく中立の色になる。——Convention

## 媒体ごとの違い

### Web・Wiki

`@atlaskit/tokens` そのものは使っていない。ルールブックと Wiki は、tokens.css の CSS の変数を直接使う。アプリを作るときは、このページの決まりに従う。——Draft

考え方は同じにする。値ではなく役割名で書く。例にない色の組み合わせはコントラストを確かめる。負の余白は -1 を掛けるだけ。入れ子の角は外側をいちばん丸くする。——Draft

### スライド

slides.css の値を使う。考え方（値ではなく名前で使う、組み合わせのコントラストを確かめる）は同じ。——Draft

### 印刷する文書

考え方は同じ。——Draft

## 値

全トークンは [tokens.css](/design/tokens.css) にある。tokens.css の組み立てと、Atlassian の名前との対応は [Tokens](/design/foundations/tokens/) にある。

## 根拠と出典

- [Atlassian Design System — Design tokens（All tokens）](https://atlassian.design/components/tokens/all-tokens)：全トークンの一覧、選択の状態の色
- [Atlassian Design System — Design tokens（Examples）](https://atlassian.design/components/tokens/examples)：使い方の例、組み合わせ、面の高さ、角の丸み、負の余白
- [Atlassian Design System — Design tokens（Code）](https://atlassian.design/components/tokens/code)：`token()`、`setGlobalTheme()`、`getTokenValue()`
- [Atlassian Design System — ESLint plugin（ensure-design-token-usage）](https://atlassian.design/components/eslint-plugin-design-system/ensure-design-token-usage)：色は必ずトークン、余白と形は強くすすめる

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Design tokens をトレースした |
