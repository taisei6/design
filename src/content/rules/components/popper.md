---
title: Popper
nav: Popper
lead: ほかの部品が合わないときに、自作のポップアップの位置を決めるための道具。
order: 1206
group: Libraries
updated: 2026-12-03
---

## よい使い方

Popper は、React Popper という道具を薄く包み、Atlassian の部品で使う決まった設定と補助を足したものだ。画面の部品は出さない。位置を決めるだけだ。

### まず、ポップアップを持つ部品を使う

ポップアップのように重なって出る画面には、まず既存の部品を使う。Popper は、それらが合わないと判断したときにだけ使う。——Convention

| 出し方 | 使う部品 |
|---|---|
| 元の要素にマウスを重ねると出る | [Tooltip](/design/components/tooltip/) |
| 押すと出る（メニューなど） | [Popup](/design/components/popup/) |

## 詳細

### 基準の要素が見えなくなったとき

スクロールする入れ物の中では、基準の要素が画面の外に出ることがある。そのときに見た目を変えられるよう、基準の要素が隠れたかどうかを受け取れる。——Convention

### 外の位置決めの道具を直接使わない

Atlassian の ESLint には、Popper.js や Floating UI のような外の重ね表示の道具を使わないようにする規則（`no-third-party-layering`）がある。重ねて出す画面は、Atlassian の重ね表示の部品か、ブラウザーの最前面の層（top layer）を使う道具で作る。——Convention

## 媒体ごとの違い

### Web・Wiki

使わない。アプリを作るときに従う。——Draft

### スライド

使わない。

### 印刷する文書

使わない。

## 値

新しい値はない。

## 根拠と出典

- [Atlassian Design System — Popper（Usage）](https://atlassian.design/components/popper/usage)：画面の部品は出さない、Tooltip と Popup を先に使う
- [Atlassian Design System — Popper（Examples）](https://atlassian.design/components/popper/examples)：スクロールする入れ物
- [Atlassian Design System — ESLint plugin](https://atlassian.design/components/eslint-plugin-design-system/usage)：`no-third-party-layering`

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Popper をトレースした |
