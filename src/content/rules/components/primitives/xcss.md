---
title: XCSS
nav: XCSS
lead: 基本部品に見た目を足す、トークンを先に置いた CSS の書き方。廃止の予定があり、新しくは CSS を使う。
order: 1108
group: Primitives
updated: 2026-12-03
---

Atlassian では XCSS を廃止する予定だ。代わりは [CSS](/design/components/css/)（`@atlaskit/css`）を使う。そのうえで、XCSS の決まりを写す。——Convention

## よい使い方

XCSS は、Atlassian のトークンと基本部品に組み込まれた、見た目の書き方だ。ほかの CSS-in-JS（JavaScript の中で CSS を書く仕組み）の `css` と似ているが、使える書き方を絞っている。

### ESLint の決まりを入れ、UI Styling Standard に従う

XCSS は変わっていく。それに付いていけるように、Atlassian の ESLint の決まり（[ESLint plugin](/design/components/eslint-plugin-design-system/) と [UI Styling Standard](/design/components/eslint-plugin-ui-styling-standard/)）を入れる。見た目は、その場で、型が合っていて、変わらない形で書く。——Convention

### トークンの名前は、合う性質にだけ使える

XCSS の値の型は、トークンの定義から作られる。だから、正しいトークンを正しい性質に当てやすい。たとえば余白のトークン `space.200` は `padding` には使えるが、色や文字には使えない。トークンを違う性質に当てる間違いを防ぐ。——Convention

### 入れ子のセレクタで、ほかの要素に見た目を付けない

XCSS では、セレクタを入れ子にしたり、見た目を付ける要素の外の要素を狙ったりできない。部品の中身を閉じ込め、思わぬ影響を減らし、変更に強くするためだ。——Convention

入れ子が問題になるのは、親が子の文字の見た目を暗に決めるような書き方が、部品やファイルの境目を越えて起きるからだ。どこが何に頼っているかが見えにくくなり、変更に弱くなる。見た目は、影響を受ける要素に直接付ける。入れ子しか手がない場合もある。そのときは最小限にし、影響を考えてから使う。——Convention

## 詳細

### 付け方

XCSS で作った見た目は、基本部品の `xcss` に渡す。`className` や `css` には渡せない。見た目が出ないときは、渡し先を確かめる。——Convention

### 状態で変える見た目

`:hover` や `:focus-visible` のような、よく知られた状態のセレクタは使える。条件で見た目を変えるときは、見た目のまとまりを組み合わせて切り替える。——Convention

### 画面の幅による見た目

画面の幅による見た目は、決まった区切り（[Responsive](/design/components/primitives/responsive/) の表）でだけ書ける。メディアクエリの中に、もう1つメディアクエリを入れられない。状態のセレクタの中にもメディアクエリを入れられない。両方を使うときは、メディアクエリの中に状態のセレクタを入れる。——Convention

### XCSS へ移すとき

| 移す元 | 進め方 |
|---|---|
| トークンになっていない値 | 先にトークンへ移してから XCSS へ移すか、両方を一度に移す |
| `styled` の書き方 | オブジェクトの書き方にし、（できれば）トークンへ移し、それから XCSS へ移す |

——Convention

## 媒体ごとの違い

### Web・Wiki

使わない。アプリを作るときは、XCSS ではなく [CSS](/design/components/css/) に従う。——Draft

「入れ子のセレクタでほかの要素に見た目を付けない」は、ルールブックと Wiki の CSS にも当てはまる。部品の中では、見た目を付けたい要素に直接クラスを付けて書く。ただし Markdown から作られる本文の要素にはクラスを付けられないので、本文の入れ物（`.prose`）から子を狙う書き方は例外として認める。——Draft

### スライド

使わない。

### 印刷する文書

使わない。

## 値

新しい値はない。

## 根拠と出典

- [Atlassian Design System — XCSS（Usage）](https://atlassian.design/components/primitives/xcss/usage)：廃止の予定、型、入れ子の禁止、メディアクエリ
- [Atlassian Design System — XCSS（Examples）](https://atlassian.design/components/primitives/xcss/examples)：状態、画面の幅、条件による見た目
- [Atlassian Design System — XCSS（Migration）](https://atlassian.design/components/primitives/xcss/migration)：入れ子がなぜ問題か、移し方

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の XCSS をトレースした |
