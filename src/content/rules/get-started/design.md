---
title: Design
nav: Overview
group: Design
lead: デザインする人の入口。土台と部品の指針、Figma のライブラリ、トークンの使い方への道筋を示す。
order: 4
updated: 2026-12-03
---

Atlassian の Design のページは、デザインする人がデザインシステムを使い始めるための入口だ。社内の人（For Atlassians）と、Marketplace のパートナー（For Marketplace partners）で、入口を分けている。

## よい使い方

### 中心のシステムと、チームのライブラリを一緒に使う

ADS（Atlassian Design System）は、Atlassian のアプリの UI を支える中心のシステムだ。デザイナーの多くは、ADS とチームごとの UI キット（Figma のライブラリと説明。たとえば Confluence Cloud UI Kit）を一緒に使う。ADS は、複数のチームが使う型のライブラリ（たとえば AI の型のライブラリ）の土台でもある。アプリだけの部品は Atlaskit にある。——Convention

### 土台・部品・言葉の指針に従う

アプリをまたいで調和した体験にするために、土台（Foundations）、部品（Components）、言葉（[Content](/design/foundations/content/)）の指針に従う。あわせて、[Accessibility](/design/foundations/accessibility/) の原則と、[Voice and tone](/design/foundations/content/voice-and-tone/) の指針も読み、デザインに取り入れる。——Convention

### Figma では最新のライブラリを使い、トークンで当てる

デザインには、最新の部品・土台・スタイルの入った Figma のライブラリを使う。色などは、トークンで当てる。トークンをデザインでどう使うかは [Use tokens in design](/design/foundations/tokens/use-tokens-in-design/) にある。——Convention

### 要素の働きと構造は、注記で開発する人に伝える

アクセシビリティの注記（accessibility annotations）のライブラリを使い、要素の働き、階層、振る舞いを、開発する人に伝える。——Convention

### 私たちの場合：Figma のライブラリは tokens.css と slides.css を写す

私たちが Figma で作るのはスライドだ。スライドは Slide Maker が組む。Figma のライブラリは tokens.css と slides.css の値を写したものにし、値を変えるときは先に CSS を直す。詳しくは [Figma libraries](/design/get-started/design/figma-libraries/)。——Draft

## 詳細

### 2つの入口：社内の人と、Marketplace のパートナー

| | 社内の人（For Atlassians） | Marketplace のパートナー |
|---|---|---|
| 作る土台 | ADS と、チームの UI キット | Forge と Forge UI Kit |
| Figma のライブラリ | 社内のライブラリ | Figma Community の公開ライブラリ |
| トークンを当てる道具 | Atlassian design tokens の Figma プラグイン（社内のみ） | Community のライブラリと一緒に公開されている |
| アクセシビリティの注記 | 注記のライブラリ（社内のみ） | Community のライブラリと一緒に公開されている |
| 研修と実践 | Absorb の講座、Design Hub | — |

——Convention

### Forge と Forge UI Kit（Marketplace のパートナー）

Forge は、サーバーを用意せずに使える開発の環境だ。安全、計算、保存を引き受け、Atlassian Marketplace のアプリを作るのを助ける。Forge UI Kit は、ADS と Atlaskit の基本の部品（primitives）と部品の多くを持つ部品集で、Atlassian のデザインの基準に合わせてある。ほかのプラットフォームの部品は Atlaskit で探す。——Convention

### トークンの Figma プラグインでできること

Atlassian design tokens の Figma プラグインは、Figma の標準のスタイルの欄より速くトークンを当てられる。できることは3つ。トークンを当てる、デザインをダークモードに切り替える、古い Atlassian の色をトークンに移す。——Convention

### 研修と実践（Atlassian では）

社内の人は、Absorb の講座（Figma の使い方、デザインシステム、アクセシブルな言葉の書き方）で学べる。Design Hub には、チームをまたいで質のよいデザインを支える実践、習慣、研修、資料がある。ロゴとブランドの指針は Asset library にある。困ったときは Slack で聞くか、デザインの講評（design critique）を予約する。——Convention

## 媒体ごとの違い

### Web・Wiki

Figma は使わない。値は [tokens.css](/design/tokens.css) の役割の名前で使う（[Tokens](/design/foundations/tokens/)）。——Draft

### スライド

Figma で作る。色・文字・格子は、tokens.css と slides.css を写した Figma のライブラリから、役割の名前で選ぶ。——Draft

### 印刷する文書

このページだけの決まりはない。

## 値

このページで使う値はない。

## 根拠と出典

- [Atlassian Design System — Design（For Atlassians）](https://atlassian.design/get-started/design/atlassians)
- [Atlassian Design System — Design（For Marketplace partners）](https://atlassian.design/get-started/design/marketplace-partners)

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Design（社内向けと Marketplace のパートナー向け）をトレースした |
