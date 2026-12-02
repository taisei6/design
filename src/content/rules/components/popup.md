---
title: ポップアップ
nav: Popup
lead: 押したものの近くに、短い中身を重ねて見せる。
order: 803
group: Overlays and layering
updated: 2026-12-02
---

## よい使い方

ポップアップ（popup）は、ページの上に重ねて、短い中身を見せる部品である。メニューのような小さな操作の入れ物にも使える。

### 小さな作業をさせたいなら、モーダルダイアログにする

ポップアップでメニューのような小さな操作の場は作れる。しかし、読む人に小さな作業を終えてもらうのが目的なら、モーダルダイアログを使う。——Convention

### 中身をスクロールさせない

ポップアップの中に隠れた続きがあることは、見た目で伝わりにくい。中身はスクロールしなくても全部見える量にする。——Convention

### 入れ子にしない

ポップアップの中から別のポップアップを開くのは、なるべく避ける。入れ子はすぐにわかりにくくなり、使いにくく、キーボードで移りにくい。——Convention

### 必須の入力欄を入れない

ポップアップは、外を押すと必ず閉じる。入れかけた中身が消えるおそれがあるので、必ず入れる欄を置かない。——Convention

## 詳細

### 開き方と閉じ方

- きっかけの部品で Enter を押すと開き、Esc で閉じる。——Convention
- ポップアップの外を押すと、必ず閉じる。——Convention
- 開くとフォーカスはポップアップの中へ移り、閉じるとフォーカスはきっかけへ戻る（既定）。——Convention

### 位置

- 好みの位置を、上・下・左・右・自動から選ぶ。それぞれに、始まり・真ん中・終わりのそろえ方がある。——Convention
- 画面の端に近いと、ポップアップは自分で位置をずらす。——Convention
- 「自動」は、いちばん空いている側に出す。——Convention
- 好みの位置が使えないときのために、代わりの位置を順に決めておける。——Convention
- 中身が変わって大きさが変わったら、位置を計算し直す。——Convention

### アクセシビリティ

ポップアップが何の役割か（ふつうはメニューかダイアログ）を、役割（`role`）で伝える。ダイアログとして使うときは、名前（見出しとの結び付けか、名前そのもの）を付ける。——Convention

### 形

地は重なりの面（`--elevation-surface-overlay`）、影は重なりの影（`--elevation-shadow-overlay`）。角の丸みは 8px。中の文字は `--color-text`。——Convention

### ほかの部品との使い分け

| 部品 | 使う場面 |
|---|---|
| モーダルダイアログ | 操作のある重なり。小さな作業を終えてもらう |
| ツールチップ（[Tooltip](../tooltip/)） | 大事でない、操作のない短い説明 |

## 媒体ごとの違い

### Wiki（Quartz）

Wiki の中へのリンクにマウスを重ねると、Quartz がリンク先のページの中身を小さな窓で見せる（Quartz のポップオーバー）。見た目は Quartz の標準のままで、このページの形（地・影・角）には、まだ合わせていない。——Draft

### このルールブック

使わない。——Draft

### スライド

使わない。

### 印刷する文書

使わない。

### アプリ

いまの媒体では使わない。アプリを作るときに従う。——Draft

## 値

| 名前 | 明るいとき | ダーク | 補足 |
|---|---|---|---|
| `--elevation-surface-overlay` | `#FFFFFF` | `#2B2C2F` | 地。Atlassian の `elevation.surface.overlay` |
| `--elevation-shadow-overlay` | `0px 8px 12px #1E1F2126, 0px 0px 1px #1E1F214F` | `0px 0px 0px 1px #BDBDBD1F, 0px 8px 12px #0104045C, 0px 0px 1px 1px #01040480` | 影。Atlassian の `elevation.shadow.overlay` |
| `--color-text` | `#292A2E` | `#CECFD2` | 中の文字 |
| `--radius-8` | 8px | | 角の丸み（Atlassian `radius.large`） |

## 根拠と出典

- [Atlassian Design System — Popup（Usage）](https://atlassian.design/components/popup/usage)：使う場面、アクセシビリティ、開き方と閉じ方、位置
- [Atlassian Design System — Popup（Examples）](https://atlassian.design/components/popup/examples)：位置、入れ子、中身が変わったときの位置の計算
- Atlassian の `@atlaskit/popup` 11.1.1：地、影、角、フォーカスの既定
- Atlassian の `@atlaskit/tokens` 20.15.0：`surface.overlay`、`shadow.overlay`、`radius.large` の値

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-02 | 初版。Atlassian の Popup をトレースした。Wiki のリンクの下見との関係を書いた |
