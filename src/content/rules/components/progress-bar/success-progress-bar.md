---
title: Success progress bar
nav: Success progress bar
lead: 処理が終わったことを、緑の棒で示す進み具合の棒。
order: 501.1
group: Loading/Progress bar
updated: 2026-12-03
---

## よい使い方

成功の進み具合の棒（success progress bar）は、処理が終わったことをはっきり示す。終わるまではふつうの[進み具合の棒](/design/components/progress-bar/)と同じに見え、終わった瞬間に緑に変わる。

### 終わったことをはっきり示す

先に進むために要ることが済んだら、成功の状態にして、終わったことをはっきり示す。——Convention

### 全部済んだときだけ緑にする

棒が緑になるのは、進み具合が全部（値が 1）になったときだけ。——Convention

## 詳細

### 終わるまではふつうの棒と同じ

全部に届かないうち（値が 1 より小さい間）は、見た目も動きもふつうの進み具合の棒と同じである。——Convention

### 割合がわからない形にもできる

ふつうの棒と同じく、割合を示さず線が流れ続ける形（indeterminate）にできる。——Convention

### 読み上げの名前

読み上げ用の名前には、ふつうの棒と同じく、いまの状態を具体的に書く。終わったときは「10個のうち10個が済んだ」のように書く。——Convention

## 媒体ごとの違い

親（[Progress bar](/design/components/progress-bar/)）と同じ。

## 値

| 部分 | 役割の名前 | 値（明るい / ダーク） | 補足 |
|---|---|---|---|
| 線（成功） | `--color-background-success-bold` | `#5B7F24` / `#94C748` | Atlassian の `color.background.success.bold`。値が 1 のとき |

入れ物の地、終わるまでの線、高さ、角の丸み、動きの時間は、親（[Progress bar](/design/components/progress-bar/)）の値と同じ。

## 根拠と出典

- [Atlassian Design System — Success progress bar（Examples）](https://atlassian.design/components/progress-bar/success-progress-bar/examples)：値が 1 で緑になる、終わるまではふつうの棒と同じ、割合がわからない形、読み上げの名前の例
- [Atlassian Design System — Progress bar（Usage）](https://atlassian.design/components/progress-bar/usage)：終わったことをはっきり示す
- Atlassian の `@atlaskit/progress-bar` 5.3.7（`progress-bar.compiled.css`）と `@atlaskit/tokens` 20.15.0：色の値

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Success progress bar をトレースした。Progress bar のページにあった決まりを移した |
