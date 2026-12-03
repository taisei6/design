---
title: Develop
nav: Develop
lead: 開発する人の入口。環境を整える4つの手順と、部品の使い始め方を示す。
order: 5
updated: 2026-12-03
---

ADS（Atlassian Design System）は、Atlassian のアプリの UI を支える中心のシステムだ。開発者の多くは、ADS と、Atlaskit にあるアプリだけのコードのパッケージ（たとえば Confluence のエディター）を一緒に使う。ADS は、複数のチームが使う型のライブラリ（たとえば AI の型のライブラリ）の土台でもある。

AI のエージェントと一緒に作るなら、先に [With AI](/design/get-started/with-ai/) でスキルと道具を整える。

## よい使い方

### 始める前に React と TypeScript をそろえる

ADS は React 18 と TypeScript で作られている。React と、パッケージを管理する道具（npm、yarn など）を先に入れる。TypeScript は任意だ。ADS のパッケージは、npm の `@atlaskit` の名前空間で配られている。——Convention

### 環境は4つの段で整える

すでに整っている人は、コードの組み立て方へ進めばよい。——Convention

| 段 | すること | 主なパッケージ |
|---|---|---|
| 1. スタイルの環境 | CSS のリセットとデザイントークンを入れ、アプリの根元で読み込む | `@atlaskit/css-reset`、`@atlaskit/tokens` |
| 2. まとめる道具（バンドラー）の環境 | 部品の CSS を読み込めるようにし、Compiled（CSS-in-JS）の連携を設定する | `@compiled/babel-plugin` など |
| 3. 開発の道具の環境 | ESLint のプラグインで、エディターの中に助言を出す | `@atlaskit/eslint-plugin-design-system` |
| 4. 部品を入れて使う | 使う部品のパッケージを入れる（たとえば Button） | `@atlaskit/button` |

### アプリは、自分でスタイルを書かなくても Compiled の連携を設定する

ADS のパッケージは、ふつうの CSS と、前もって取り出した Compiled のスタイルの両方を配っている。だから、バンドラーはこの CSS を読み込めなければならない。`@atlaskit/*` や `@atlassian/*` のパッケージを使うアプリは、自分では Compiled でスタイルを書かなくても、バンドラーに Compiled の連携を設定する。パッケージの細かいスタイルを正しくまとめ、正しい順に並べるためだ。——Convention

### Babel のプラグインは順番を守る

トークンの Babel プラグイン（`@atlaskit/tokens/babel-plugin`）は、ほかの CSS-in-JS の変換より前に置く。Compiled の Babel プラグインは最後に置く。順を誤ると、エラーが出ることがある。——Convention

### スタイルを取り出して配るのは、パッケージを作る側だけ

`@compiled/babel-plugin-strip-runtime` は、自分で取り出した Compiled の CSS を配るパッケージのためのものだ。そのパッケージを使うアプリの側では設定しない。使うときは、Compiled の Babel の設定の後に足す。——Convention

### ESLint のプラグインを入れ、エディターの中で助言を受ける

ESLint のプラグインは、アクセシビリティの指摘、非推奨の知らせ、そのほかの助言を、エディターの中に出す。設定では、プラグインの推奨の組（`recommended`）を読み込む。`@atlaskit/eslint-plugin-ui-styling-standard` は任意だが、強く勧められている。CSS modules を使うなら、Stylelint のプラグインも入れる。道具の一覧は [Tools](/design/tools/) にある。——Convention

### 部品の入れ方と使い方は、部品ごとのページで確かめる

パッケージの入れ方は、部品ごとのコードの説明で確かめる。デザインの推奨は、部品ごとの使い方のページで確かめる（たとえば [Button](/design/components/button/)）。——Convention

### 私たちの場合：作るのは Astro のサイトと Quartz の Wiki

私たちはいま React のアプリを作っていない。このルールブックは Astro、Wiki は Quartz で作り、どちらも [tokens.css](/design/tokens.css) を読んで、役割の名前で値を使う（[Use tokens in code](/design/foundations/tokens/use-tokens-in-code/)）。上の手順は、アプリを作るときに従う。——Draft

## 詳細

### バンドラーの選び方

| バンドラー | 扱い | 設定の要点 |
|---|---|---|
| Parcel | Atlassian で推奨。社内で広く使う | `@compiled/parcel-config` を入れ、`.compiledcssrc` と `.parcelrc` を足す |
| Webpack | 使える | `@compiled/webpack-loader` を最後に動かし、取り出した CSS を `mini-css-extract-plugin` でまとめる |
| Vite | 試験的。Atlassian の主な製品では試験も支援もしていない | `@compiled/vite-plugin` を React のプラグインより前に置く |

——Convention

どのバンドラーでも、トークンの Babel プラグインを Compiled の変換に渡す。詳しい手順は、Atlassian のページと Compiled の説明にある。——Convention

### 動作を確かめる

Atlassian は、Button を1つ置いただけの動く見本（CodeSandbox）を用意している。手元の設定がそれと同じに動けば、ほかの部品も入れて使える。——Convention

### 部品の探し先

ADS には、フォームやナビゲーションなど、Atlassian の中心の体験のための部品がある。エディターやメディアの選択など、ほかのつながった体験の部品は Atlaskit にある。Atlaskit のパッケージは、社外の開発者への支援が限られる。公開のパッケージのソースは Bitbucket で見られる。——Convention

### Marketplace のパートナーは Forge で作る

Marketplace のパートナーは、Forge で Atlassian Marketplace のアプリを作る。Forge は、サーバーを用意せずに使える開発の環境で、安全、計算、保存を引き受ける。UI は、ADS と Atlaskit の部品の多くを持つ Forge UI Kit で組む。——Convention

### 連絡先（Atlassian では）

社内の人は Slack で相談する。社外の人は開発者コミュニティの掲示板を使う。——Convention

## 媒体ごとの違い

### Web・Wiki

上の「私たちの場合」に従う。React の手順は、アプリを作るときに従う。——Draft

### スライド

使わない。

### 印刷する文書

使わない。

## 値

このページで使う値はない。

## 根拠と出典

- [Atlassian Design System — Develop（For Atlassians）](https://atlassian.design/get-started/develop/atlassians)
- [Atlassian Design System — Develop（For Marketplace partners）](https://atlassian.design/get-started/develop/marketplace-partners)

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Develop（社内向けと Marketplace のパートナー向け）をトレースした |
