---
title: Figma libraries
nav: Figma libraries
group: Design
lead: Figma のライブラリ、トークンのプラグイン、アクセシビリティの注記をどこで手に入れ、どう使うか。
order: 4.1
updated: 2026-12-03
---

Atlassian は、デザインシステムの部品・土台・トークンを Figma のライブラリにして配っている。社内の人向けと、Marketplace のパートナー（社外の人）向けで、入口が分かれている。

## よい使い方

### Figma のライブラリは、コードの部品と1対1で対応させる

Atlassian の最新の Figma のライブラリは、開発者が使う React の部品と1対1で対応している。デザインとコードで同じ部品が同じ名前で並ぶので、実装への受け渡しが簡単になる。——Convention

### ライブラリで、土台・部品・トークンを当てる

デザインには、デザイントークンの入ったライブラリを使う。部品、トークン、土台は、ライブラリから選んで当てる。——Convention

### トークンはプラグインで当て、古い色を移す

社内の人は、Atlassian design tokens の Figma プラグインで、トークンを当て、デザインをダークモードに切り替え、古い Atlassian の色をトークンに移す。——Convention

### 要素の働きは、アクセシビリティの注記で伝える

アクセシビリティの注記のライブラリを使い、要素の働き、階層、振る舞いを、開発する人に伝える。——Convention

### 私たちの場合：Figma のライブラリは CSS の写しにする

私たちの Figma のライブラリ（変数、テキストスタイル、格子、コンポーネント）は、[tokens.css](/design/tokens.css) と [slides.css](/design/slides.css) の値を写したものにする。値を変えるときは、先に CSS を直し、それから Figma に写す。Atlassian が Figma とコードの部品を1対1にしているのと同じく、私たちは Figma と CSS の値を1対1にする。——Draft

Figma で使う書体は、[Typography](/design/foundations/typography/) の「Figma では」の節に従う。——Draft

## 詳細

### ライブラリと道具の一覧

| 名前 | 中身 | 使える人 |
|---|---|---|
| Figma libraries with design tokens | 部品、デザイントークン、土台などの最新のライブラリ | 社内のみ |
| Atlassian design tokens Figma plugin | トークンを当てる、ダークモードに切り替える、古い色をトークンに移す | 社内のみ |
| Accessibility annotations library | 要素の働き、階層、振る舞いを伝える注記 | 社内のみ |
| Figma Community libraries | ADS Foundations と ADS Components の公開ライブラリ、プラグイン、注記 | Figma のアカウントがあればだれでも |

——Convention

### 入り方（Atlassian では）

社内の人は、Figma のライセンスを申請し、Atlassian のメールアドレスのアカウントで社内のライブラリに入る。社外の人は、Figma Community の公開ライブラリを使う。困ったときは、社内の人は Slack かデザインの講評の予約、社外の人は開発者コミュニティの掲示板で相談する。——Convention

## 媒体ごとの違い

### Web・Wiki

Figma のライブラリは使わない。値は [tokens.css](/design/tokens.css) を直接読む。——Draft

### スライド

Figma で作るスライドは、このページの「私たちの場合」に従う。寸法と格子は slides.css と [Slides](/design/tk/patterns/slides/) に従う。——Draft

### 印刷する文書

このページだけの決まりはない。

## 値

このページで使う値はない。値は [tokens.css](/design/tokens.css) と [slides.css](/design/slides.css) にある。

## 根拠と出典

- [Atlassian Design System — Figma libraries（For Atlassians）](https://atlassian.design/get-started/design/figma-libraries/atlassians)
- [Atlassian Design System — Figma libraries（For Marketplace partners）](https://atlassian.design/get-started/design/figma-libraries/marketplace-partners)
- 旧い URL の https://atlassian.design/get-started/figma-libraries は、上のページへ転送される。

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Figma libraries（社内向けと Marketplace のパートナー向け）をトレースした |
