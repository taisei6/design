---
title: Portal
nav: Portal
lead: 部品の一部を、ページの別の場所に描くための道具。Atlassian では非推奨。
order: 1207
group: Libraries
updated: 2026-12-03
---

Atlassian では非推奨。代わりは、Atlassian の重ね表示の部品（[Popup](/design/components/popup/)、[Modal dialog](/design/components/modal-dialog/) など）か、`@atlaskit/top-layer` の Popover と Dialog だ。ブラウザーの最前面の層（top layer）が、ポータルなしでページの上に重ねて描く。そのうえで、決まりを写す。——Convention

## よい使い方

ポータル（portal）は、React の部品の一部を、ページの別の場所（DOM の別の位置）に描く道具だ。

### ほかの部品の上に出る部品のために使う

ポータルは、[Modal dialog](/design/components/modal-dialog/)、[Flag](/design/components/flag/)、[Tooltip](/design/components/tooltip/) のように、ほかの部品の上に出る部品のためにある。——Convention

## 詳細

### ポータルごとに、重なりの順の範囲ができる

ポータルは、それぞれ新しい重なりの文脈（stacking context）を作る。ポータルの中で付けた `z-index` は、その文脈の中でだけ効く。——Convention

### 出し入れを知らせる

ポータルの要素が加わったときと取り除かれたときに、知らせ（イベント）が出る。知らせには、要素の種類と `z-index` が入っている。——Convention

### テーマ

一部だけテーマを変えた所から別の場所に描いた中身は、ふつうはページ全体のテーマを受け継ぐ。Portal の部品は、色の切り替え（明るいかダークか）を中身に渡すので、一部のテーマを保てる（[App provider](/design/components/app-provider/)）。——Convention

## 媒体ごとの違い

### Web・Wiki

使わない。アプリを作るときは、上の代わりの部品を使う。——Draft

### スライド

使わない。

### 印刷する文書

使わない。

## 値

新しい値はない。

## 根拠と出典

- [Atlassian Design System — Portal（Examples）](https://atlassian.design/components/portal/examples)：非推奨と代わり、使う部品、重なりの文脈、知らせ
- [Atlassian Design System — App provider（Examples）](https://atlassian.design/components/app-provider/examples)：ポータルの中身のテーマ

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Portal をトレースした |
