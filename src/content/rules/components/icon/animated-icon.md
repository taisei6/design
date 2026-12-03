---
title: Animated icon
nav: Animated icon
lead: 触れたときなどに、一度だけ動くアイコン。
order: 203.2
group: Images and icons/Icon
updated: 2026-12-03
---

Atlassian では先行公開（Early access）の段階。アイコンの種類、動き、きっかけの部品は、正式公開の前に変わることがある。——Convention

## よい使い方

動くアイコン（Animated icon）は、ふつうの [Icon](/design/components/icon/) と同じように使い、決まったときに一度だけ動く。動きを減らす設定の人には動かない。

### 動くのは、動かせと指示されたときだけ

アイコンは勝手に動かない。動かすきっかけは、[Animated icon trigger](/design/components/icon/animated-icon-trigger/) で包むか、コードから動かす。——Convention

### 1回だけ動き、動きを減らす設定では動かない

1回のきっかけで1回だけ動く。動いている最中にもう一度指示しても、何も起きない。利用者が動きを減らす設定（prefers-reduced-motion）にしていれば、動かさずに止まったままにする。——Convention

## 詳細

### 大きさはいつも 16px

動くアイコンは、いつも 16px で描く。大きさは変えられない。——Convention

### 動かし方は2つ

| 動かし方 | 内容 |
|---|---|
| きっかけの部品で包む | アイコンとボタンを [Animated icon trigger](/design/components/icon/animated-icon-trigger/) で包み、重ねたとき・フォーカスしたとき・押したときに動かす |
| コードから動かす | アイコンに「もう一度動け」と指示する（`reanimate`）。動いている最中は何もしない |

### 代替テキストは、ふつうのアイコンと同じ

- 横に同じ意味の言葉がないときは、はっきりした代替テキストを付ける。——Convention
- ボタンなどに同じ意味の言葉があるときは、代替テキストを空にする。——Convention

### 色は、ふつうのアイコンと同じ

既定では周りの文字の色（currentColor）を使う。色を変えるときは色のトークンを使う。色が変わっても、動きは同じ。——Convention

## 媒体ごとの違い

### Web・Wiki

いまの媒体では使わない。アプリを作るときに従う。——Draft

### スライド

使わない。

### 印刷する文書

使わない。

## 値

| 項目 | 値 | 補足 |
|---|---|---|
| 大きさ | 16px | トークンはない |
| 色 | `currentColor`、または `--color-icon-*` | 親（[Icon](/design/components/icon/)）と同じ |

## 根拠と出典

- [Atlassian Design System — Animated icon（Examples）](https://atlassian.design/components/icon/animated-icon/examples)：先行公開であること、1回だけ動く、動きを減らす設定、16px、動かし方、代替テキスト、色
- Animated icon の Usage のページはない（2026-12-03 に確かめた時点で 404）。

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Animated icon をトレースした。Icon のページにあった決まりを移した |
