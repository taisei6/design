---
title: Inline dialog
nav: Inline dialog
lead: 押したものの近くに、少しの情報や操作を浮かべて見せる。
order: 802
group: Overlays and layering
updated: 2026-12-02
---

Atlassian はこの部品をやめる予定にしている。代わりにポップアップ（[Popup](../popup/)）を使うよう勧めている。——Convention

## よい使い方

その場の小窓（inline dialog）は、読む人の操作（ふつうはボタンを押すこと）で開く、小さな入れ物である。中に操作の部品を入れてもよい。

### ページの一部に足りない情報や操作を補うときに使う

ページの中のある区画に、さらに情報や操作が要るが、ページ全体にとっては大事でないときに使う。——Convention

### 短く書く

要点がすぐ伝わるように、中の文は短くする。——Convention

### 開くのは一度に1つだけ

的をしぼった部品なので、同時に2つ以上開かない。——Convention

### 新しい機能の案内に向く

新しくできたことを知らせるのに、よく合う。——Convention

## 詳細

### 部分

| 部分 | 役割 |
|---|---|
| きっかけ（trigger） | 小窓が何を見せるかを示す、押せる部品 |
| 窓（window） | きっかけを選ぶと出てくる |
| 操作（controls） | ボタン、チェックボックス、入力欄など（任意） |

### 位置

きっかけの上・下・左・右に出せる。それぞれに、始まり・真ん中・終わりのそろえ方がある。「自動」にすると、いちばん空いている側に出る。——Convention

### 形

地は重なりの面（`--elevation-surface-overlay`）、重なりの影（`--elevation-shadow-overlay`）を付ける。角の丸みは 4px。内側の余白は上下 16px、左右 24px。大きさは縦も横も 448px まで。——Convention

### ほかの部品との使い分け

| 部品 | 使う場面 |
|---|---|
| 文中の小さな知らせ（inline message） | 大事な情報があること、作業を終えるのに何かが要ることを知らせる |
| 知らせの札（flag） | 確認、注意、受け付けたことの知らせ。ほとんど操作の要らないもの |
| モーダルダイアログ | もっと込み入ったやりとりや情報 |

## 媒体ごとの違い

いまの媒体（このルールブック、Wiki、スライド、印刷する文書）では使わない。アプリを作るときは、Atlassian に合わせてポップアップを使う。——Draft

## 値

| 名前 | 明るいとき | ダーク | 補足 |
|---|---|---|---|
| `--elevation-surface-overlay` | `#FFFFFF` | `#2B2C2F` | 地。Atlassian の `elevation.surface.overlay` |
| `--elevation-shadow-overlay` | `0px 8px 12px #1E1F2126, 0px 0px 1px #1E1F214F` | `0px 0px 0px 1px #BDBDBD1F, 0px 8px 12px #0104045C, 0px 0px 1px 1px #01040480` | 影。Atlassian の `elevation.shadow.overlay` |
| `--color-text` | `#292A2E` | `#CECFD2` | 中の文字 |
| `--radius-4` | 4px | | 角の丸み（Atlassian `radius.small`） |
| `--space-4` ／ `--space-6` | 16px ／ 24px | | 内側の余白（上下 ／ 左右） |
| 最大の大きさ | 448px | | 縦と横 |

## 根拠と出典

- [Atlassian Design System — Inline dialog（Usage）](https://atlassian.design/components/inline-dialog/usage)：使う場面、部分、言葉、ほかの部品との使い分け、やめる予定であること
- [Atlassian Design System — Inline dialog（Examples）](https://atlassian.design/components/inline-dialog/examples)：位置
- Atlassian の `@atlaskit/inline-dialog` 20.3.12：地、影、角、余白、最大の大きさ
- Atlassian の `@atlaskit/tokens` 20.15.0：`surface.overlay`、`shadow.overlay`、`radius.small` の値

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-02 | 初版。Atlassian の Inline dialog をトレースした |
