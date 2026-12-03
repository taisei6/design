---
title: Stylelint plugin
nav: Stylelint plugin
lead: CSS の中で、トークンを使っているかを確かめる道具。
order: 1304
group: Tooling
updated: 2026-12-03
---

## よい使い方

Stylelint plugin は、CSS を確かめる道具（Stylelint）に足す、Atlassian の決まりだ。トークンの決まりは、ESLint と Stylelint の決まりで支えられている。トークンが廃止された、ない、予備の値がない、といったときに警告を出す。

### 決まりを入れ、新しくしておく

Atlassian の社員は、リポジトリにこの決まりを設定し、新しくしておかなければならない。社外の開発者にも、使うことを強くすすめている。——Convention

### 色と余白は、トークンで書く（ensure-design-token-usage）

色と余白の値は、決まったまま書かず、トークンで書く。トークンを使い始めたコードにも、すでに使っているコードにも向く。新しく加わった人が、うっかり決まったままの色や余白を足すのも防ぐ。——Convention

| よい | よくない |
|---|---|
| `box-shadow: var(--ds-shadow-raised);` | 色コードを直接書く |
| `padding: var(--ds-space-100) var(--ds-space-200);` | 余白の数を直接書く、いまのトークンでない値を書く |

——Convention

## 詳細

### 設定

Stylelint の設定ファイルに、この道具を足し、決まりを有効にする。Atlassian は、示している決まりと設定を強くすすめている。——Convention

## 媒体ごとの違い

### Web・Wiki

使わない。ルールブックと Wiki は、いま Stylelint を使っていない。アプリを作るときに従う。——Draft

決まりの中身（色と余白はトークンで書く）は、ルールブックの base.css と Wiki の custom.scss にも当てはまる。決まったままの値を見つけたら、tokens.css の役割名に置き換える。——Draft

### スライド

使わない。

### 印刷する文書

使わない。

## 値

新しい値はない。

## 根拠と出典

- [Atlassian Design System — Stylelint plugin（Usage）](https://atlassian.design/components/stylelint-design-system/usage)：トークンの決まり、設定の義務とすすめ、ensure-design-token-usage
- [Atlassian Design System — Stylelint plugin（Configuration and setup）](https://atlassian.design/components/stylelint-design-system/configuration-and-setup)：設定

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Stylelint plugin をトレースした |
