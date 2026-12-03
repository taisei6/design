---
title: CSS
nav: CSS
lead: トークンに沿った値だけを使える、Atlassian の見た目の書き方（Compiled CSS-in-JS）。
order: 1201
group: Libraries
updated: 2026-12-03
---

## よい使い方

`@atlaskit/css` は、Atlassian のトークンと組みで使う、見た目の書き方の道具だ。Compiled という CSS-in-JS（JavaScript の中で CSS を書き、ビルドのときに CSS へ変える仕組み）で動く。ふつうの HTML の要素にも、Atlassian の部品（[Primitives](/design/components/primitives/overview/) を含む）にも使える。[XCSS](/design/components/primitives/xcss/) の後継だ。

### 使える値は、トークンに沿ったものだけ

この道具は、値の範囲を固く絞っている。`color: 'rgba(123, 45, 67)'` や `padding: 8` のような、その場の値は書けない。ふつうはトークンの値だけを使える。`zIndex` のように、決まった数しか受け付けない性質もある。——Convention

### 見た目は `cssMap` でまとめて作る

見た目は `cssMap` で、名前付きのまとまり（style map）として作る。Atlassian でのふつうのやり方だ。ふつうの要素には `css`、部品には `xcss` で渡す。見た目は、ファイルの頭で、使う前に定義する。——Convention

1つだけの見た目には、低い段の `css()` も使える。ただし、使い回しやすさと型の安全のために、ふつうは `cssMap()` を使う。——Convention

### トークンにない見た目は、例外として扱う

トークンにない値や、この道具の範囲の外の見た目が要るときは、Compiled の `cssMap()` をふつうの HTML の要素に直接使える。基本部品には使えない。決まりの範囲で書くのがいちばんよく、これは特別な場合のための手だ。ふだんは使わない。——Convention

## 詳細

### 画面の幅による見た目

メディアクエリは、`@atlaskit/css/at-rules/*` の型付きの書き方で書く。区切りは [Responsive](/design/components/primitives/responsive/) の表から選ぶ。——Convention

### 基本部品と組むとき

この道具は、Emotion で作った基本部品とは組めない。Compiled で作った基本部品（`@atlaskit/primitives/compiled`）を使う。部品と書き方は同じだ。`xcss` で見た目を組み合わせるときは `cx` 関数を使い、型を正しく保つ。——Convention

### 使い回す部品を作るとき

外から見た目を足せる部品を作るときも、同じ固い範囲（Compiled の `createStrictAPI`）を使える。Atlassian の部品も、この形で作られている。——Convention

### 移し方

Emotion から Compiled への移行には、自動で書き換える道具（codemod）がある。ただし、動的な見た目や読み込みの書き方など、両者で違う所がある。[UI Styling Standard](/design/components/eslint-plugin-ui-styling-standard/) の ESLint の決まりを手引きにする。`xcss` の中の論理の演算子は自動で直せないので、手で直す。——Convention

### 準備が要る

Compiled の CSS-in-JS で配られる Atlassian の部品を使うには、プロジェクトの設定が要る。設定は Atlassian の Get started の案内に従う。——Convention

## 媒体ごとの違い

### Web・Wiki

使わない。ルールブック（Astro）と Wiki（Quartz）は、ふつうの CSS で書いている。アプリを作るときに従う。——Draft

ただし「使える値はトークンに沿ったものだけ」は、ルールブックと Wiki の CSS にも当てはめる。色、余白、文字、角の丸み、動きは、tokens.css の役割名で書き、色コードや px の数を直接書かない。いまの base.css には、表の内側の余白のように、px を直接書いた所が少し残っている。直すときはトークンに置き換える。——Draft

### スライド

使わない。

### 印刷する文書

使わない。

## 値

新しい値はない。使える値は [tokens.css](/design/tokens.css) の役割名だ（[Tokens](/design/foundations/tokens/)）。

## 根拠と出典

- [Atlassian Design System — CSS（Overview）](https://atlassian.design/components/css/overview)：固い範囲、`cssMap` と `css`、メディアクエリ、基本部品、`cx`、使い回す部品、範囲の外の見た目、準備
- [Atlassian Design System — CSS（Migration）](https://atlassian.design/components/css/migration)：移し方

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の CSS をトレースした |
