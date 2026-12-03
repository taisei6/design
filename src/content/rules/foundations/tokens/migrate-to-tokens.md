---
title: Migrate to tokens
nav: Migrate to tokens
group: Tokens
lead: 古い見た目の値を、デザイントークンに置き換える手順。デザインとコードで何が変わるか。
order: 1.4
updated: 2026-12-03
---

古い値（色の番号、生の余白や文字の値）から、トークンへ移る手順を決める。始める前に、トークンの考え方（[Design tokens explained](/design/foundations/tokens/design-tokens/)）を知っておく。

## よい使い方

### 体験の全体に当てて試してから、公開する

新しい色（ダークモード）やほかのトークンは、体験の全体にトークンを当てて試してから公開する。——Convention

### 古い値は、1つずつ合うトークンに置き換える

古いページや部品の生の値は、1つずつ合うトークンに置き換える。置き換えたら、明るいときとダークの両方で確かめる。——Convention

### 自動の候補は、必ず人が見直す

codemod（コードを自動で書き換える道具）は、対象のファイルの色を1つずつ見て、周りのコードの文脈からトークンの候補を出す。出すのは候補だけなので、走らせた後に人が見直す。——Convention

## 詳細

### デザイナーが変えること

- Atlassian の Figma のライブラリを使い、新しい色、トークン、テーマに合う部品をデザインに当てる。——Convention
- Figma のプラグインで、デザインのスタイルをトークンに移し、ダークモードの見本を作る。——Convention
- 移行のあいだは、Chrome の拡張（社員向け）でアプリの変更を試し、見直す。——Convention

準備は [Use tokens in design](/design/foundations/tokens/use-tokens-in-design/) にある。

### 開発者が変えること

1. アプリでテーマを準備する。
2. デザインシステムの部品を最新の版にする。最新の部品には、トークンがすでに入っている。
3. 生の CSS の値（色、内側の余白、文字の値など）をトークンに置き換える。codemod を使うと速い。

手順は [Use tokens in code](/design/foundations/tokens/use-tokens-in-code/) にある。——Convention

置き換えると、色の番号（`B400` など）が、`token('color.background.selected.bold')` のような意味の名前に変わる。マウスを重ねたとき、押したときの値も、それぞれ `-hovered`、`-pressed` の付いたトークンに置き換える。——Convention

### codemod の使い方

codemod は `@hypermod/cli` で走らせる。CSS in JS には `theme-to-design-tokens` を、素の CSS、Sass、Less には `css-to-design-tokens` を使う。——Convention

### Chrome の拡張で変化を確かめる

移行のあいだ、Chrome の拡張（社員向け）で進み具合を見て、アプリの中のテーマを切り替えられる。拡張はブラウザのツールバーに固定しておける。——Convention

### Marketplace のアプリと連携

Atlassian は、どのアプリでもダークモードを公開する前に、開発者のコミュニティで支援と更新を知らせる。Marketplace のアプリや連携は、それを見て準備する。——Convention

## 媒体ごとの違い

### Web・Wiki

CSS に生の値が残っていたら、1つずつ [tokens.css](/design/tokens.css) の役割の名前に置き換える。Atlassian の codemod は @atlaskit/tokens の名前を出すので、私たちの CSS にはそのまま使えない。手で置き換え、明るいときとダークの両方で見て確かめる。——Draft

例：危険を表す薄い地に `#FFECEB` と書いていたら、`var(--color-background-danger)` に置き換える。マウスを重ねたときの値は `-hovered` の付いた役割にする。——Draft

### スライド

Figma の古いファイルの色や文字を、値ではなく役割の名前に置き換える。——Draft

### 印刷する文書

Web と同じ。——Draft

## 値

このページで使う値はない。

## 根拠と出典

- [Atlassian Design System — Migrate to tokens](https://atlassian.design/foundations/tokens/migrate-to-tokens)：試してから公開する、デザイナーと開発者が変えること、codemod は候補だけ出すので人が見直す、Chrome の拡張、Marketplace のアプリ

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Migrate to tokens をトレースした。古い値の置き換えの決まりは [Tokens](/design/foundations/tokens/) から移した |
