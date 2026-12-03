---
title: Use tokens in design
nav: Use tokens in design
group: Tokens
lead: Figma でトークンを使ってデザインする方法と、アプリの中で新しい値を確かめる方法。
order: 1.3
updated: 2026-12-03
---

デザインで見た目の土台を当てるときも、トークンを使う。始める前に、トークンの考え方（[Design tokens explained](/design/foundations/tokens/design-tokens/)）を知っておく。

## よい使い方

### Figma では、トークンの入ったライブラリを使う

Atlassian の Figma のライブラリには、トークンがスタイルとして入り、部品の中にも組み込まれている。色や文字を値で選ばず、このライブラリのスタイルと部品で組む。——Convention

### トークンを探して当てるには、Figma のプラグインを使う

Atlassian Design Tokens という Figma のプラグインを入れると、トークンを探して当てるのが楽になる。Atlassian の社員向けには、古いデザインのファイルをトークンに変え、ダークモードに変えるプラグインもある。——Convention

## 詳細

### アプリの中で、新しい色と値を確かめる

移行のあいだ、新しい色や値は、各アプリが試験を終えて正式に公開するまで見えない。Atlassian の社員向けの Chrome の拡張を使うと、試験中の最新のトークンを裏で見られる。——Convention

### 迷ったら、一覧と選ぶ手助けの道具を使う

使えるトークンと説明は、一覧（All tokens）で探す。どれを選ぶか迷うときは、選ぶ手助けの道具（Token picker）を使う。色、面、余白の新しい使い方は、それぞれの土台のページで確かめる。——Convention

## 媒体ごとの違い

### Web・Wiki

ルールブックと Wiki は、Figma で組まずにコードで書く。トークンの使い方は [Use tokens in code](/design/foundations/tokens/use-tokens-in-code/) に従う。——Draft

### スライド

Figma で作る。色や文字は、値ではなく [tokens.css](/design/tokens.css) の役割の名前で選ぶ。部品だけの値は [slides.css](/design/slides.css) の `--slide-*` にある。——Draft

### 印刷する文書

Figma で作るときは、スライドと同じく役割の名前で選ぶ。明るいときの値だけを使う。——Draft

## 値

このページで使う値はない。

## 根拠と出典

- [Atlassian Design System — Use tokens in design](https://atlassian.design/foundations/tokens/use-tokens-in-design)：Figma のライブラリとプラグイン、Chrome の拡張でアプリの中の値を確かめる

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Use tokens in design をトレースした |
