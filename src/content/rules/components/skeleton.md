---
title: Skeleton
nav: Skeleton
lead: 中身を読み込んでいる間、中身の代わりに置いて場所を取っておく。
order: 502
group: Loading
updated: 2026-12-03
---

## よい使い方

### 中身と同じ大きさと形にする

仮の形（skeleton）は、読み込み中に中身の場所を取っておくために置く。来る中身と同じ大きさと形にして、読み込みが終わったときにページが跳ねないようにする。——Convention

### 光の流れは、待ちが長いときだけ

読み込みに目に見える時間がかかるときは、光が流れる（shimmer）仮の形を使う。次の場所では流さない。——Convention

- 読み込みがとても短いとき
- 同じ形が密に並ぶ一覧
- 動きがまわりの中身の邪魔になる場所

### 色は控えめにする

色を変えるときもトークンを使い、控えめにする。状態、グラフ、押せるもの、と見間違えないようにするため。——Convention

### 中身が来たらすぐ外す

中身の準備ができたら、すぐに仮の形を外す。進み具合や終わったことを伝える必要があるときは、[Progress bar](../progress-bar/) や [Spinner](../spinner/) を使う。——Convention

## 詳細

### 形は幅、高さ、角の丸みで作る

仮の形は、幅、高さ、角の丸みを指定して、来る中身の形に合わせる。光の流れは付けるか外すかを選べる。——Convention

部品によっては、決まった大きさの仮の形が用意されている。アバターには Avatar skeleton（[Avatar](/design/components/avatar/)）、タイルには TileSkeleton（[Tile](/design/components/tile/)）、横の面には見出しや本体ごとの仮の形（[Panel](/design/components/panel/)）。あるものはそれを使う。——Convention

### 光の流れは2色の間を行き来する

光の流れは、仮の形の色（`--color-skeleton`）と、より薄い色（`--color-skeleton-subtle`）の間を行き来する。色を変えるときは、始まりと終わりの両方の色を決める。片方だけでは、流れている間は変わって見えない。——Convention

## 媒体ごとの違い

### Web・Wiki

いまの媒体では使わない。ルールブックと Wiki は、作るときに中身がそろっている。アプリを作るときに従う。——Draft

### スライド

使わない。

### 印刷する文書

使わない。

## 値

| 部分 | トークン | 値（明るい / ダーク） | 補足 |
|---|---|---|---|
| 仮の形の色 | `--color-skeleton` | `#0515240F` / `#CECED912` | Atlassian の `color.skeleton` |
| 光の流れの薄い色 | `--color-skeleton-subtle` | `#17171708` / `#BDBDBD0A` | Atlassian の `color.skeleton.subtle` |
| 光の流れの速さ | — | 1.5 秒で片道、行って戻る、一定の速さ | |

## 根拠と出典

- [Atlassian Design System — Skeleton（Usage）](https://atlassian.design/components/skeleton/usage)：大きさと形、光の流れを使う場面、色、外す時
- [Atlassian Design System — Skeleton（Examples）](https://atlassian.design/components/skeleton/examples)：形の作り方、光の流れの有無、光の流れの色の変え方
- Atlassian の `@atlaskit/skeleton` 4.4.4（`ui/index.compiled.css`）：色と動き
- `@atlaskit/tokens` 20.15.0（`atlassian-light.js`、`atlassian-dark.js`）：色の値

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-02 | 初版。Atlassian の Skeleton をトレースした |
| 2026-12-03 | Atlassian と照合し、形の作り方と、部品ごとの仮の形を足した |
