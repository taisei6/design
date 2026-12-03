---
title: Box
nav: Box
lead: トークンを使える、ふつうの入れ物。中身に余白と地の色を付ける。
order: 1102
group: Primitives
updated: 2026-12-03
---

## よい使い方

箱（Box）は、何にでも使える入れ物だ。余白や色をトークンで付けられ、Atlassian のよい使い方が初めから入っている。横並び（[Inline](/design/components/primitives/inline/)）や縦並び（[Stack](/design/components/primitives/stack/)）と組み合わせて、画面を組み立てる。

### 見た目を付ける入れ物があれば、箱を使う

デザインの中で、入れ物に見た目（余白、地の色）が付いている場所を探す。そこが箱の使いどころだ。大きさは問わない。ボタンほどの小さな要素から、区画全体を包む入れ物まで使える。——Convention

### もっと具体的な部品があれば、そちらを使う

箱は何にでも使えるので、使いすぎになりやすい。横の並びは Inline、縦の並びは Stack、自作のボタンは [Pressable](/design/components/primitives/pressable/)、自作のリンクは [Anchor](/design/components/primitives/anchor/) を使う。——Convention

### カードのような部品は、箱から組み立てる

Atlassian のアプリには、カードに似た部品が何十種類もある。だから決まったカードの部品は用意せず、箱・横並び・縦並びを組み合わせて、それぞれのカードを作る。こうすると、そろっていて、増えても崩れない。——Convention

## 詳細

### 付けられる見た目

箱に付けられるのは、内側の余白と地の色だ。——Convention

- 内側の余白：全体、左右（inline）、上下（block）、4辺それぞれ。値は余白のトークン（`space.0` から `space.1000` まで）から選ぶ。
- 地の色：色のトークン（`color.background.*` など）から選ぶ。

### 向きは論理的な名前で言う

余白の名前は、CSS の論理的なプロパティ（logical properties）に合わせて、上下を block、左右を inline と呼ぶ。縦書きなど、文字の向きが違う言語でも同じ指定で正しく並ぶようにするためだ。——Convention

### それ以外の見た目は、決まった書き方で足す

枠線や角の丸みなど、ほかの見た目は、Atlassian の CSS の書き方（[CSS](/design/components/css/) の `cssMap`）で足す。使えるのはトークンに沿った値だけだ。——Convention

### 状態で見た目を変えるときは、まとめて切り替える

条件によって見た目を変えるときは、1つ1つの値を条件で変えない。見た目のまとまりを先に作っておき、そのまとまりごと付け外しする。——Convention

## 媒体ごとの違い

### Web・Wiki

部品としては使わない。アプリを作るときに従う。——Draft

考え方は、ルールブックと Wiki の CSS に当てはまる。部品（`src/components` の `.astro`）では、地の色と内側の余白をいちばん外の要素に付け、値は `--space-*` と `--color-*`・`--elevation-*` の役割名で書く。カードのような囲みは、決まった形を1つ作るより、入れ物と並べ方の組み合わせで作る。——Draft

### スライド

部品としては使わない。Figma では、見た目と内側の余白を持つフレームが箱にあたる。——Draft

### 印刷する文書

使わない。

## 値

新しい値はない。内側の余白は[余白の段](/design/foundations/spacing/)（`--space-*`）、地の色は[色の役割](/design/foundations/color/)を使う。

## 根拠と出典

- [Atlassian Design System — Box（Usage）](https://atlassian.design/components/primitives/box/usage)：使う場所、使いすぎない、付けられる見た目
- [Atlassian Design System — Box（Examples）](https://atlassian.design/components/primitives/box/examples)：論理的な名前、状態の切り替え、カードの例

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Box をトレースした |
