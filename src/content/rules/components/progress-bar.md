---
title: Progress bar
nav: Overview
lead: 保存や読み込みのような、システムの処理がどこまで進んだかを示す。
order: 501
group: Loading/Progress bar
updated: 2026-12-03
---

## よい使い方

進み具合の棒（progress bar）は、変更の保存や処理、ファイルの送受信、アプリの読み込みや更新など、システムの処理にかかる時間を見せる部品。

### 長くて、割合がわかる処理に使う

処理が込み入っているか待ち時間が長く、しかも何割終わったかを計算できるときに使う。待ち時間が短いときは、[Spinner](../spinner/) を使う。——Convention

### データを見せるグラフには使わない

この部品は、読み込みの印か、システムの処理の状態を伝えるためだけに使う。値の割合を見せたいときは、グラフとして別に作る（[Figures](/design/tk/figures/)）。——Convention

### いまの状態を言葉で示す

読み上げ用の名前に、いまの状態を具体的に書く。たとえば「ファイルを送っている」ではなく「10個のうち5個を送った」。できれば同じ言葉を画面にも補足として出し、どの処理が進んでいるかを伝える。——Convention

### 終わったことをはっきり示す

先に進むために要ることが済んだら、成功の状態（success）にして、終わったことをはっきり示す。決まりは [Success progress bar](/design/components/progress-bar/success-progress-bar/) に書く。——Convention

## 詳細

### 部分は2つ

| 部分 | 役割 |
|---|---|
| 進みの線（progress line） | 塗った線で進み具合を示す。一部、全部、割合がわからない（indeterminate）の3つの状態がある |
| 入れ物（container） | 画面の中での棒の長さを決める |

### 見た目は3種類

| 種類 | 使う場面 |
|---|---|
| ふつう（default） | ほとんどの場面 |
| 成功（success） | 処理が終わったとき。[Success progress bar](/design/components/progress-bar/success-progress-bar/) |
| 反転（inverse） | 濃い地の上。[Transparent progress bar](/design/components/progress-bar/transparent-progress-bar/) |

成功と反転は、Atlassian では別の部品（下のページ）になっている。それぞれの決まりと値は下のページに書く。——Convention

### 割合がわからないときは、流れる線にする

全体の量がわからないときは、割合を示さず、線が左から右へ流れ続ける形にする。——Convention

## 媒体ごとの違い

### Web・Wiki

いまの媒体では使わない。アプリを作るときに従う。

### スライド

使わない。割合を見せたいときは [Figures](/design/tk/figures/) の決まりに従う。——Draft

### 印刷する文書

使わない。

## 値

| 部分 | 役割の名前 | 値（明るい / ダーク） | 補足 |
|---|---|---|---|
| 入れ物の地 | `--color-background-neutral` | `#0515240F` / `#CECED912` | |
| 線（ふつう） | `--color-background-neutral-bold` | `#292A2E` / `#CECFD2` | Atlassian の `color.background.neutral.bold` |
| 高さ | — | 6px | |
| 角の丸み | `--radius-full` | 全部丸める | |
| 線の伸びる速さ | — | 0.2 秒 | 割合がわからないときの流れは 2 秒で1回 |

成功の線の色は [Success progress bar](/design/components/progress-bar/success-progress-bar/)、反転の入れ物と線の色は [Transparent progress bar](/design/components/progress-bar/transparent-progress-bar/) に書く。

## 根拠と出典

- [Atlassian Design System — Progress bar（Usage）](https://atlassian.design/components/progress-bar/usage)：使う場面、部分、読み上げの名前、グラフに使わない
- [Atlassian Design System — Progress bar（Examples）](https://atlassian.design/components/progress-bar/examples)：見た目の種類
- Atlassian の `@atlaskit/progress-bar` 5.3.7（`progress-bar.compiled.css`）：高さ、色、動きの時間
- `@atlaskit/tokens` 20.15.0（`atlassian-light.js`、`atlassian-dark.js`）：色の値

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-02 | 初版。Atlassian の Progress bar をトレースした |
| 2026-12-03 | 下のページ（Success progress bar、Transparent progress bar）を別のページに分け、ここには要約とリンクを残した |
