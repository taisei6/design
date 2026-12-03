---
title: Tools
nav: Overview
lead: デザインシステムのための道具の一覧。AI の道具、デザインの資料、開発の道具の3つに分ける。
order: 1
updated: 2026-12-03
---

Atlassian の Tools は、デザインシステムを使うときに要る道具をまとめたページだ。道具を、AI の道具（AI tooling）、デザイン（Design）、開発（Development）の3つに分けている。左ナビでは、同じ章に人とエージェントの型（AMP Patterns）も置いている。

## よい使い方

### 道具は、AI・デザイン・開発の3つに分けて探す

| 分類 | 道具 | 中身 |
|---|---|---|
| AI の道具 | [Get started（With AI）](/design/get-started/with-ai/) | スキルを整え、AI の道具を調べる |
| デザイン | [Figma libraries](/design/get-started/design/figma-libraries/) | トークン、土台、部品、プラグイン |
| 開発 | [App provider](/design/components/app-provider/) | アプリで、テーマとトークンを使えるようにする |
| 開発 | [ESLint plugin](/design/components/eslint-plugin-design-system/) | デザインシステムに欠かせない lint のプラグイン |
| 開発 | [Storybook addon](/design/components/storybook-addon-design-system/) | Storybook の中で、部品をいろいろなテーマで試す |
| 開発 | [Stylelint plugin](/design/components/stylelint-design-system/) | トークンが非推奨か、ないか、予備のスタイルがないかを教える lint の決まり |
| 開発 | [UI Styling Standard](/design/components/eslint-plugin-ui-styling-standard/) | Atlassian のフロントエンドで、UI のスタイルを書くときの原則 |

——Convention

開発の道具のページは、Atlassian の URL と同じく Components の章に置いている。

### 人とエージェントの型は、AMP Patterns にある

人と AI のエージェントが同じチームで働くときの型は、この章の [Human and agent](/design/tools/amp/)（AMP Patterns）に写した。——Convention

### 私たちの場合：いま使う道具は Figma と tokens.css と How to use

私たちがいま使うのは、Figma（スライド）、[tokens.css](/design/tokens.css) と [slides.css](/design/slides.css)（値）、[How to use](/design/tk/usage/)（AI の読み方）だ。開発の道具（ESLint、Stylelint、Storybook、App provider）は、いまこのルールブックには入れていない。アプリを作るときに従う。——Draft

## 詳細

### 道具と、私たちのものの対応

| Atlassian の道具 | 私たち |
|---|---|
| With AI のスキル、CLI、MCP サーバー | このルールブックの Markdown を AI が直接読む（[With AI](/design/get-started/with-ai/)） |
| Figma libraries | tokens.css と slides.css を写した Figma のライブラリ（[Figma libraries](/design/get-started/design/figma-libraries/)） |
| App provider、ESLint、Stylelint、Storybook | まだ使っていない |

——Draft

## 媒体ごとの違い

### Web・Wiki

道具の一覧なので、媒体ごとの決まりはない。開発の道具は、アプリを作るときに従う。

### スライド

Figma のライブラリを使う（[Figma libraries](/design/get-started/design/figma-libraries/)）。——Draft

### 印刷する文書

道具の一覧なので、媒体ごとの決まりはない。

## 値

このページで使う値はない。

## 根拠と出典

- [Atlassian Design System — Tools](https://atlassian.design/tools)

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Tools をトレースした |
