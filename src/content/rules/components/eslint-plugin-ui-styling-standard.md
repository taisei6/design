---
title: UI Styling Standard
nav: UI Styling Standard
lead: 見た目のコードを、型が合い、その場で読めて、結果が決まる形で書くための原則と、それを守らせる ESLint の決まり。
order: 1305
group: Tooling
updated: 2026-12-03
---

## よい使い方

UI Styling Standard は、Atlassian のフロントエンドで見た目のコードを書くための原則の集まりだ。ESLint の決まり（`@atlaskit/eslint-plugin-ui-styling-standard`）が、それを守らせ、教える。

目的は、ほかのプログラミング言語と同じように、見た目のコードにも、範囲の閉じ込め、型の安全、決まった結果を持たせることだ。大きな見た目の変更や移し替えを、安全に短い時間でできるようにする。思わぬ見た目の崩れを減らし、道具で確かめ、直し、移すのを速くする。動いている間に見た目を計算しない仕組みで、速くする。

### 見た目のコードの原則

見た目のコードは、次のようにする。——Convention

- 型が合っている
- 動かさなくても、その場で読み取れる
- 使い回せ、組み合わせられる
- 閉じた範囲にとどまる
- 結果が決まっている。単独で見て、どう見えるかがわかる
- CSS の仕様を深く知らなくても、見つけられ、読める

### 見た目はこう書く

すべての見た目は、次のようにする。——Convention

- `css` か `xcss` で渡す。
- `css()` か `xcss()` で、オブジェクトとして書く。
- ファイルのいちばん外の段で書く。
- 使うのと同じファイルで書く。
- 動的にせず、決まった形で書く。

### 見た目でしてはいけないこと

見た目は、次のようにしない。——Convention

- ページ全体にかけない。例外は、リポジトリ全体のリセット（[CSS reset](/design/components/css-reset/)）だけ。
- ファイルの間で、書き出したり読み込んだりしない。
- 展開の演算子（`...`）で組み合わせない。
- 入れ子のセレクタで書かない。

## 詳細

### 4つの書き分け

| 見た目の種類 | 書き方 |
|---|---|
| 決まった見た目（props や状態で変わらない） | `css()` か `xcss()` で書き、いつも付ける |
| 付け外しする見た目 | 決まった見た目として書き、条件で付ける |
| 前もってわかる種類の見た目 | `cssMap`（または `xcss()` のオブジェクト）で書き、種類で選ぶ |
| 本当に動的な見た目（使う人の入力から決まる、外の道具が `style` を渡す） | `style` 属性で渡す。見た目の 1% ほどにしか要らない。よく使っているなら、どこかが間違っている |

——Convention

### `!important` を使わない

うまく組み立てた見た目には、`!important` は要らない。`!important` は、違う範囲をまたいで優先順位を無理に上げるためのもので、読みやすさと結果の決まりを大きく損なう。——Convention

### 入れ子のセレクタを使わない

見た目は、それが当たる要素に直接付ける。ほかの要素の文脈に頼る見た目にしない。——Convention

### Atlassian の部品の見た目を上書きしない

Atlassian の部品（プラットフォームの見た目）を、入れ子のセレクタで上書きしない。上書きは安全でなく、壊れる。全員への変更の配布も止めてしまう。API を変えてでも、見た目は要素に直接付ける。——Convention

### 見た目を書き出さず、部品を共有する

共通の見た目を書き出して使い回さない。部品にして、部品を共有する。——Convention

### 機能の切り替えで見た目を変えるとき

動的な見た目は使えないので、機能の切り替え（feature flag）で見た目を変えるときは、付け外しする見た目にするか、2つの部品を切り替える。コードの重なりが少ない、付け外しする見た目を選ぶ。——Convention

### 外の道具で守れないとき

外の道具が描き方を選ばせてくれないときは、回り道を探す。たとえば React の層の道具なら、もっと低い段の JavaScript だけの道具を考える。手を尽くしても無理なら、決まりを止めて進めてよい。ただし、それは技術的な借りとして扱う。——Convention

### 移し方

Emotion や styled-components は使わず、Compiled（[CSS](/design/components/css/)）を使う（`use-compiled`）。`styled` の書き方も使わない（`no-styled`）。移すときは、上の4つの書き分けを組み合わせる。——Convention

## 媒体ごとの違い

### Web・Wiki

ESLint の決まりとしては使わない。アプリを作るときに従う。——Draft

原則は、ルールブックと Wiki の CSS に当てはめる。次のように読み替える。——Draft

- ページ全体にかける見た目は、リセットと土台（`body`、`a` など）だけ。ほかは部品か、本文の入れ物（`.prose`）の中で書く。
- 部品の見た目は、その部品のファイルの中で書く。ほかの部品の要素を外から上書きしない。
- 入れ子のセレクタを使わない。例外は、クラスを付けられない Markdown の本文を、本文の入れ物から狙うときだけ。
- `!important` を使わない。いまの base.css には、コードの色付け（Shiki）が要素に直接付ける `style` を上書きするための `!important` がある。外の道具の `style` に負けないための例外で、増やさない。
- 見た目の種類は、付け外しできるクラスか属性で切り替える。値をその場で計算しない。

### スライド

使わない。

### 印刷する文書

使わない。

## 値

新しい値はない。

## 根拠と出典

- [Atlassian Design System — UI Styling Standard（Overview）](https://atlassian.design/components/eslint-plugin-ui-styling-standard/overview)：目的、原則、守ること、してはいけないこと、得られること
- [Atlassian Design System — UI Styling Standard（Migration guide）](https://atlassian.design/components/eslint-plugin-ui-styling-standard/migration-guide)：4つの書き分け、機能の切り替え、外の道具、部品の上書き、共有
- [Atlassian Design System — no-important-styles](https://atlassian.design/components/eslint-plugin-ui-styling-standard/no-important-styles)、[no-nested-selectors](https://atlassian.design/components/eslint-plugin-ui-styling-standard/no-nested-selectors)、[no-global-styles](https://atlassian.design/components/eslint-plugin-ui-styling-standard/no-global-styles)、[no-dynamic-styles](https://atlassian.design/components/eslint-plugin-ui-styling-standard/no-dynamic-styles)、[no-unsafe-values](https://atlassian.design/components/eslint-plugin-ui-styling-standard/no-unsafe-values)

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の UI Styling Standard をトレースした |
