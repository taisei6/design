---
title: Link icon button
nav: Link icon button
lead: アイコンだけのボタンの形をした、よく行くページや場所へ移るためのリンク。
order: 101.3
group: Forms and inputs/Button
updated: 2026-12-03
---

## よい使い方

リンクのアイコンボタン（Link icon button）は、見た目はアイコンボタン、中身はリンクである。押すと、新しいページ、別のサイト、ページの中の別の場所へ移る。アイコンだけで伝えるので、[Icon button](/design/components/button/icon-button/) と同じく、意味のはっきりしたアイコンと名前が欠かせない。

### 移るときだけ使う

ページの場所を変える、メールのアプリを開くなど、どこかへつなぐアイコンボタンが要るときに使う。いまのページの中だけに効く動作には、ふつうの [Icon button](/design/components/button/icon-button/) を使う。——Convention

### まずリンクで済まないかを考える

ボタンはページの中の動作のため、リンクは場所や URL を変えるためのもの。どこかへ移るなら、まず文の中のリンク（[Link](/design/components/link/)）で足りないかを考える。ボタンの形のほうが合うときにだけ、このボタンにする。こうすると、支援技術を使う人が、思ったとおりにリンクとして操作できる。——Convention

### 意味のはっきりしたアイコンのときだけ使う

アプリをまたいで意味が通じるアイコンはとても少ない。場所があるとき、または移る先がとても大事なときは、文字のある [Link button](/design/components/button/link-button/) にする。ふさわしいアイコンを思いつくのに5秒より長くかかるなら、文字のボタンにする。文化や地域が違う人にも同じ意味で伝わるかを考える。——Convention

### 既存のアイコンを使い、名前を必ず付ける

独自のアイコンを作らず、用意されたアイコン（[Icon](/design/components/icon/)）から選ぶ。すべてに、行き先をはっきり書いた名前（label）を付ける。名前は画面読み上げとヒントの両方に使い、目に見えない文としてボタンの中に置く。`aria-label` は翻訳の道具で訳されないことがあるため使わない。——Convention

## 詳細

### 部分

| 部分 | 役割 |
|---|---|
| ボタン | 押せる範囲。たいてい正方形。上部のナビの一部だけが丸い |
| アイコン | 用意されたアイコンから選ぶ |
| ヒント（Tooltip） | 名前を見せる。すべてに要る |

### 種類・大きさ・形

[Icon button](/design/components/button/icon-button/) と同じ決まりに従う。——Convention

- 種類は、ふつう、主（primary）、控えめ（subtle）。主はまれにしか使わない。大事な行き先は文字のボタンのほうが伝わる。
- 大きさは、ふつうと、表の中や狭い場所のための詰めた形（compact）。
- 丸い形は、すでに丸いボタンが並ぶ場所（上部のナビなど）でだけ使う。
- 線のアイコンを使う。塗ったアイコンは、選んでいることを示すときに使う。

### ヒントは組み込みのものを使う

ヒントは組み込みのものを使い、外から自分で包まない。中身は名前と同じになる。Atlassian では、いまは既定で切ってあり、のちの版で既定で入るようになる。——Convention

### 状態

選んだ状態（selected）を示せる。押せなくはできるだけしない。決まりは[ボタン](/design/components/button/)と同じである。——Convention

リンクには押せない状態の仕組みがない。そのため押せなくするときは、`href` を外し、`aria-disabled="true"` と `role="link"` を付ける。——Convention

### アプリの中の移動

アプリ全体で決めたページの移り方（router link）を使う。外のサイト、`mailto:`・`tel:`・`sms:` のような HTTP でないリンク、ページの中の場所（`#`）へのリンクは、ふつうの `<a>` として描く。——Convention

### 名前の書き方

- 英語なら文の形の大文字（最初の語と固有名詞だけ大文字）にする。——Convention
- できるだけ、何に対するものかまで書く。「表示」ではなく「プロフィールを表示」と書く。——Convention

## 媒体ごとの違い

### Web・Wiki

いまの媒体では使わない。使う場面ができたら、このページに従う。——Draft

### スライド

使わない。

### 印刷する文書

使わない。

## 値

[Icon button](/design/components/button/icon-button/) と同じ値を使う。

## 根拠と出典

- [Atlassian Design System — Link icon button（Usage）](https://atlassian.design/components/button/link-icon-button/usage)：使う場面、リンクとの使い分け、部分、アイコン、名前
- [Atlassian Design System — Link icon button（Examples）](https://atlassian.design/components/button/link-icon-button/examples)：アプリの中の移動、ヒント、種類、大きさ、形、押せない状態の作り方

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Link icon button をトレースした |
