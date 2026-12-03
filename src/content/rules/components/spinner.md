---
title: Spinner
nav: Spinner
lead: 中身を読み込んでいることを、回る印で知らせる。
order: 503
group: Loading
updated: 2026-12-03
---

## よい使い方

回る印（spinner）は、システムの処理が進んでいて、終わると中身が出ることを示す。操作が始まるとすぐに回り始め、中身が出たら消える。

### 待ちが1秒より長いときだけ出す

待ち時間が1秒を超えそうなときだけ出す。——Convention

### 1つのページに1つだけ

ページの中で、同時に回る印は1つだけにする。——Convention

### 変わる場所に置く

ページの一部だけが更新されるときは、その部分に置く。迷ったら、読み込みが終わったときに見てほしい場所に置く。——Convention

### 何をしているかを名前で伝える

読み上げ用の名前に、処理の種類を正しく書く（例：「読み込み中」「送信中」「処理中」）。——Convention

## 詳細

### 動きを減らす設定でも止めない

動きを減らす設定（reduced motion）でも、回る印は止めない。止まった印は、処理が止まったように見えるため。——Convention

### 中身の上に重ねるときは、中身を薄くする

中身の上に重ねるときは、中身の入れ物を不透明度 20%（`--opacity-loading`）にして、印を見やすくする。——Convention

### ボタンの中で待つときは、読み込み中のボタンを使う

ボタンを押して待つときは、回る印を別に置かず、ボタンの読み込み中の状態（loading button）を使う。——Convention

### 遅らせて出さなくてよい

回る印は、出てから 150〜200ms かけて現れるので、短い読み込みでちらつくことはない。もっと長く出さずにおきたいときは、500〜1000ms 以上遅らせてよい。消すときは、ふわっと消すと自然に見える。——Convention

### 大きさは5段

ほとんどの場面では medium を使う。——Convention

| 段 | 大きさ | 使う場面 |
|---|---|---|
| xsmall | 12px | トグル（toggle）の中 |
| small | 16px | ボタンや入力欄の中、ほかにも場所の狭いところ |
| medium（既定） | 24px | ほとんどの場面 |
| large | 48px | |
| xlarge | 96px | |

## 媒体ごとの違い

### Web・Wiki

いまの媒体では使わない。アプリを作るときに従う。

### スライド

使わない。

### 印刷する文書

使わない。

## 値

| 部分 | トークン | 値（明るい / ダーク） | 補足 |
|---|---|---|---|
| 印の色（ふつう） | `--color-icon-subtle` | `#505258` / `#A9ABAF` | Atlassian の `color.icon.subtle` |
| 印の色（濃い地の上） | `--color-icon-inverse` | `#FFFFFF` / `#1F1F21` | Atlassian の `color.icon.inverse` |
| 重ねた中身の不透明度 | `--opacity-loading` | 0.2 | Atlassian の `opacity.loading` |
| 1回転の時間 | — | 0.86 秒 | |

## 根拠と出典

- [Atlassian Design System — Spinner（Usage）](https://atlassian.design/components/spinner/usage)：出す時、数、置き場所、名前、動きを減らす設定
- [Atlassian Design System — Spinner（Examples）](https://atlassian.design/components/spinner/examples)：大きさごとの場面、中身に重ねるとき、遅らせ方
- Atlassian の `@atlaskit/spinner` 20.4.4（`constants.js`、`spinner.js`、`spinner.compiled.css`）：大きさ、色、回る速さ
- `@atlaskit/tokens` 20.15.0（`atlassian-light.js`、`atlassian-dark.js`）：色と不透明度の値

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-02 | 初版。Atlassian の Spinner をトレースした |
| 2026-12-03 | Atlassian と照合し、大きさごとの使う場面を足した |
