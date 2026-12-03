---
title: App provider
nav: App provider
lead: アプリ全体の設定（テーマなど）を、Atlassian の部品に渡すためのいちばん外の入れ物。
order: 1301
group: Tooling
updated: 2026-12-03
---

## よい使い方

App provider は、テーマのようなアプリ全体の設定を、Atlassian の部品に渡すための入れ物だ。段階は Beta（新しく、使ってよい）。

### アプリのいちばん外に置く

App provider は、アプリのいちばん外（root）に置く。そうすると、テーマが整い、[トークン](/design/components/tokens/)が使えるようになる。——Convention

### 色の切り替えは、初めは OS の設定に従う

色の切り替え（color mode）を `auto` にすると、明るいかダークかは、使う人の OS の設定で決まる。いまの色の切り替えとテーマは読み取れ、テーマは切り替えられる。——Convention

## 詳細

### 一部だけテーマを変える

画面の一部だけを別の色の切り替えやテーマにしたいときは、App provider の中に ThemeProvider を入れ子にする。見た目をはっきり変えたい中身に使う。——Convention

- 別の場所に描かれる中身（ポップアップなど）は、入れ子のテーマの外に出るので、ふつうはページ全体のテーマを受け継ぐ。一部のテーマを保つには、色の切り替えを中身に渡す Portal の部品を使う（[Portal](/design/components/portal/)）。——Convention
- App provider をまだ入れていないアプリでも、ThemeProvider は単独で使える。その場合は、いちばん外のものも含め、すべてが一部のテーマとして働く。`div` で包むだけで、`html` や `body` にはページ全体のテーマの属性を付けない。——Convention

### いつも周りと反対の色にする

周りが明るいなら暗い、周りが暗いなら明るい板（明るい画面の中の暗い横の板など）を作るときは、親の色の切り替えを読み取り、入れ子の中でそれに合わせて切り替える。初めの値の指定（`defaultColorMode`）だけに頼らない。初めに一度だけ効き、後で親が変わっても付いてこない。——Convention

### ルーターのリンク

アプリのルーターのリンクの部品を設定すると、Atlassian の部品がそれを使う。いま使うのは、LinkButton、LinkIconButton、Link、[Anchor](/design/components/primitives/anchor/) から順に広げている。どのルーターでも使える。——Convention

## 媒体ごとの違い

### Web・Wiki

使わない。アプリを作るときに従う。——Draft

考え方は、ルールブックと Wiki のダークモードにも当てはまる。明るいかダークかの初めは OS の設定に従い、テーマの切り替えはページのいちばん外（`html`）でまとめて行う。一部だけ色を反対にする板を作るときは、周りの色に付いていくようにする。——Draft

### スライド

使わない。

### 印刷する文書

使わない。

## 値

新しい値はない。

## 根拠と出典

- [Atlassian Design System — App provider（Usage）](https://atlassian.design/components/app-provider/usage)：いちばん外に置く
- [Atlassian Design System — App provider（Examples）](https://atlassian.design/components/app-provider/examples)：テーマ、色の切り替え、一部のテーマ、ポータル、反対の色、ルーターのリンク

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の App provider をトレースした |
