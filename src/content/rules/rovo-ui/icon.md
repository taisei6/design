---
title: AI icon
nav: AI icon
lead: AI で動く機能と、生成する操作を表すアイコン。きらめき（sparkle）の形が AI の目印になる。
order: 7
updated: 2026-12-03
---

このページは、土台の [Iconography](/design/foundations/iconography/) と部品の [Icon](/design/components/icon/) との差分だけを書く。

## よい使い方

### AI の機能と操作にだけ使う

Rovo のアイコンは、AI で動く機能と、生成する操作を表す。ツールバーやメニューの操作から、AI が出した提案のカードまで、AI の場面の目印にする。——Convention

### きらめきの形が、AI の目印になる

AI の操作だと気づいてもらう目印として、きらめき（sparkle）の形がよく使われる。——Convention

### 意味が明らかでないときは、言葉と組にする

意味がすぐにわからない Rovo のアイコンを、単独で置かない。わかりやすい言葉と組にする。——Convention

### 目立たせたいときは、icon tile と言葉を組にする

操作をもっと目立たせたいときは、アイコンを色の付いた四角の台に載せた icon tile（[Tile](/design/components/tile/)）を使い、言葉と組にする。Rovo のチャットの画面で、操作を目立たせる例がある。——Convention

## 詳細

### 土台のアイコンとの関係

Rovo のアイコンは、Atlassian のアイコン一覧（icon explorer）の中にある。新しい形を足す仕組みも、土台と同じだ。——Convention

描き方、大きさ、まわりの余白は、土台のアイコンの決まりに従うと読める。Rovo のページに、別の決まりは書いていない。——Draft

### 土台との違い

| | 土台 | AI（Rovo） |
|---|---|---|
| 表すもの | 操作、もの、場所、よくある動作 | AI で動く機能と、生成する操作 |
| 言葉 | 言葉と組にし、要らない所には置かない | 意味が明らかでないときは、必ず言葉と組にする |
| 目立たせ方 | 大きくしたいときは icon tile | 操作を目立たせるときに、icon tile と言葉を組にする |

——Convention

### 新しいアイコンが要るとき

AI の操作を表すアイコンが足りないときは、Atlassian の新しいアイコンの出し方（contribution）に従って頼む。——Convention

### アイコンの色

Rovo の4色のアイコン用の名前（`color.rovo.icon.blue` など）がある。値と使い方は [AI color](/design/rovo-ui/color/) に書いた。Rovo のアイコンのページには、どのアイコンにどの色を使うかは書いていない。

## 媒体ごとの違い

### Web・Wiki

いまは使わない。AI でできる操作を示す場面がない。——Draft

### スライド

AI の話をするスライドで、AI を指す記号としてきらめきの形を使ってよい。必ず言葉と組にする。1枚の中では大きさをそろえる。——Draft

### 印刷する文書

スライドと同じ。——Draft

## 値

AI のアイコンだけの値はない。大きさと色は土台の [Iconography](/design/foundations/iconography/) の値を使う。Rovo の4色は [AI color](/design/rovo-ui/color/) の値を見る（tokens.css の `--color-rovo-icon-*`）。

## 根拠と出典

- [Atlassian Design System — Rovo UI: Icon](https://atlassian.design/rovo-ui/icon)：使う場面、きらめき、言葉と組にする、icon tile、新しいアイコンの頼み方
- [Atlassian Design System — Icon tile（Usage）](https://atlassian.design/components/icon/icon-tile/usage)：icon tile の形と使い方
- [Atlassian Design System — Iconography](https://atlassian.design/foundations/iconography)：土台のアイコン

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Rovo UI の Icon をトレースした |
