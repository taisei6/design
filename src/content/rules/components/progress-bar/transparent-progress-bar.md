---
title: Transparent progress bar
nav: Transparent progress bar
lead: 濃い色の地の上で、見やすさを保って進み具合を示す棒。
order: 501.2
group: Loading/Progress bar
updated: 2026-12-03
---

## よい使い方

透ける進み具合の棒（transparent progress bar）は、濃い色の地の上に置く進み具合の棒。ふつうの[進み具合の棒](/design/components/progress-bar/)を濃い地に置くと、線と地の差が小さくなって読めない。だから、地の上で十分なコントラストを保てるこの形を使う。

### 濃い地の上で使う

濃い色の地の上に置くときに使う。目的は、地とのコントラストを保つことである。——Convention

## 詳細

### 形はふつうの棒と同じ

部分（進みの線と入れ物）、使う場面、読み上げの名前の決まりは、ふつうの棒と同じ。違うのは色だけで、入れ物は下の地が透けて見える色、線は面の色（`elevation.surface`）にする。——Convention

### 割合がわからない形にもできる

ふつうの棒と同じく、割合を示さず線が流れ続ける形（indeterminate）にできる。——Convention

## 媒体ごとの違い

親（[Progress bar](/design/components/progress-bar/)）と同じ。

## 値

| 部分 | 役割の名前 | 値（明るい / ダーク） | 補足 |
|---|---|---|---|
| 入れ物の地 | `--color-background-inverse-subtle` | `#00000029` / `#FFFFFF29` | Atlassian の `color.background.inverse.subtle` |
| 線 | `--elevation-surface` | `#EEEEEE` / `#1F1F21` | Atlassian の `elevation.surface` |

高さ、角の丸み、動きの時間は、親（[Progress bar](/design/components/progress-bar/)）の値と同じ。

## 根拠と出典

- [Atlassian Design System — Transparent progress bar（Examples）](https://atlassian.design/components/progress-bar/transparent-progress-bar/examples)：濃い地の上でコントラストを保つ、割合がわからない形
- Atlassian の `@atlaskit/progress-bar` 5.3.7（`progress-bar.compiled.css`）と `@atlaskit/tokens` 20.15.0：色の値

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Transparent progress bar をトレースした。Progress bar のページにあった決まりを移した |
| 2026-12-03 | Web の地を灰（`#EEEEEE`）にしたのに合わせ、値の表の明るいときの値を tokens.css の新しい値にした（[Color](/design/foundations/color/) の「Web の地は明るい灰」） |
