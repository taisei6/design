---
title: Object tile
nav: Object tile
lead: 内容の種類を表すオブジェクトを、四角い地に載せて目立たせる。
order: 205.1
group: Images and icons/Object
updated: 2026-12-03
---

## よい使い方

オブジェクトタイル（Object tile）は、[Object](/design/components/object/)（Confluence のページ、Jira の作業項目のような、Atlassian 固有の内容の種類を表すアイコン）を四角い地に載せた部品。大きさや角の丸みは [Tile](/design/components/tile/) から受け継ぐ。文のまとまりの横などで、オブジェクトを目立たせたいときに使う。ふつうのアイコンを地に載せるなら [Icon tile](/design/components/icon/icon-tile/) を使う。

### 20px より小さくしない

Object tile を 20px より小さく縮めない。表やスマートリンクのような小さな場所では、地のない [Object](/design/components/object/)（12px か 16px）を使う。——Convention

### 決まった色を変えない

種類ごとに色が割り当てられている。アプリ全体でそろえるため、色のトークンを入れ替えたり、自分で塗ったりしない。——Convention

## 詳細

### 部位は2つ

| 部位 | 内容 |
|---|---|
| オブジェクト | 前に載るアイコン。Atlassian 固有の内容の種類を表す |
| 地 | 既定は中立の地（`--color-background-neutral`）。濃い版は、種類ごとに決まった地の色が付き、変えられない |

### 大きさは5段

| 名前 | 大きさ |
|---|---|
| xsmall | 20px |
| small | 24px |
| medium（既定） | 32px |
| large | 40px |
| xlarge | 48px |

### 濃い版

濃い版（bold）にすると、アイコンの色が変わり、種類ごとに決まった地の色が付く。既定では濃い版にしない。——Convention

### アクセシビリティ

- 題名や付随情報（作成者、作成日、小見出しなど）と一緒に使う。——Convention
- 意味のある Object tile には、説明のラベルを付ける。付けなければ、種類の名前（「タスク」など）が読まれる。——Convention
- 横の文字で説明されている飾りの Object tile は、ラベルを空にする。——Convention

### ほかの部品との使い分け

- 20px より小さいときは [Object](/design/components/object/)。——Convention
- 内容の種類でないふつうのアイコンを地に載せるなら [Icon tile](/design/components/icon/icon-tile/)。地のないアイコンは [Icon](/design/components/icon/)。——Convention

## 媒体ごとの違い

親（[Object](/design/components/object/)）と同じ。

## 値

| 項目 | 値 | 補足 |
|---|---|---|
| 既定の地 | `--color-background-neutral` | Atlassian の `color.background.neutral` |
| 大きさ | 20、24、32、40、48px | トークンはない |

角の丸みは [Tile](/design/components/tile/) の値を使う。濃い版の地の色は、種類ごとに決まっていて、変えないので、ここには写さない。

## 根拠と出典

- [Atlassian Design System — Object tile（Usage）](https://atlassian.design/components/object/object-tile/usage)：役割、部位、大きさ、アクセシビリティ、20px より小さくしない、色を変えない、関係する部品
- [Atlassian Design System — Object tile（Examples）](https://atlassian.design/components/object/object-tile/examples)：既定の大きさ、大きさの段、ラベル、濃い版
- [Atlassian Design System — Object tile explorer](https://atlassian.design/components/object/object-tile/object-tile-explorer)：Object tile の一覧（一覧そのものは写していない）

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Object tile をトレースした。Object のページにあった決まりを移した |
