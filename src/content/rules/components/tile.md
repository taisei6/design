---
title: Tile
nav: Tile
lead: 角の丸い正方形の入れ物に、絵文字やロゴなどを入れて、名詞を表す。
order: 207
group: Images and icons
updated: 2026-12-03
---

## よい使い方

タイル（tile）は、大きさと角の丸みが決まった正方形の入れ物。中身は問わない。icon tile と object tile もこのタイルを土台にしている。

### ほかの部品で足りないときだけ使う

icon tile、object tile、四角のアバターで足りるなら、そちらを使う。タイルは、絵文字や外部サービスのロゴのように、それらに当てはまらないものを入れるときに使う。——Convention

### 種類を正しく選び、群の中でそろえる

| 種類 | 使うもの |
|---|---|
| 内側に余白あり（inset、既定） | ほとんどの中身 |
| 内側に余白なし（non-inset） | 端まで塗られた素材（地の付いた外部のロゴなど） |

並べたり、まとめたりするタイルでは、2つの種類を混ぜない。——Convention

### 隣の中身の高さに合わせて大きさを選ぶ

大きさは 16 から 48 まで。隣に並ぶ中身の高さに近いものを選ぶ。隣より小さくしない。——Convention

## 詳細

### タイルの仕組み

タイルは、タイルの形をしたすべての要素の大きさ、余白、形の基準になる。いまこの基準を受け継いでいるのは icon tile と object tile。ふだんはこの2つを使い、それで足りないときだけタイルで独自のものを作る。——Convention

| 部品 | 中身 | 使うもの |
|---|---|---|
| Tile | 何でも入る入れ物。大きさと角の丸みが決まっている | アイコンでもオブジェクトでもないもの（絵文字、外部のロゴ） |
| Icon tile（[Icon](/design/components/icon/) の下） | アイコンを 16px より大きく見せる。色と大きさの組が決まっている | アイコン |
| Object tile（[Object](/design/components/object/) の下） | Atlassian 固有の内容の種類を表す。色は種類ごとに決まっていて変えられない | オブジェクト |

### 部位は2つ

| 部位 | 内容 |
|---|---|
| 地 | 既定は `color.background.neutral`。ほかの背景のトークン、白、黒に変えられる |
| 前景 | 入れ物の中に置く素材 |

白と黒の地は、表示の明るさが変わっても変わらない。トークンの地は変わる。——Convention

### 大きさ

| 名前 | 大きさ |
|---|---|
| xxsmall | 16 |
| xsmall | 20 |
| small | 24 |
| medium（既定） | 32 |
| large | 40 |
| xlarge | 48 |

### 縁

縁は付けられるが、既定では付けない。——Convention

### 明るさと素材

明るい表示とダークで素材を差し替えられる。片方でコントラストが足りないときに使う。`currentColor` を使う SVG なら、タイルの文字の色（`color.text`）を受け継ぐので、差し替えは要らない。——Convention

### 読み込み中

読み込み中は、同じ大きさの骨組み（TileSkeleton）を出す。大きさがそろうので、読み込み後に配置がずれない。——Convention

### アクセシビリティ

意味のあるタイルには説明のラベルを付ける。飾りのタイルはラベルを空にする。——Convention

## 媒体ごとの違い

### Web・Wiki

外部サービスのロゴや絵文字を一覧に並べるときに使う。同じ一覧では種類と大きさをそろえる。——Draft

### スライド

ロゴなどを並べるときは、大きさと角の丸みをそろえ、隣の文字の高さに合わせる。——Draft

### 印刷する文書

スライドと同じ。——Draft

## 値

| 項目 | 値 | 補足 |
|---|---|---|
| 既定の地 | `--color-background-neutral` | |
| 縁 | `--color-border` | |
| 角の丸み | 25%（`--radius-tile`） | Atlassian の `radius.tile` |

## 根拠と出典

- [Atlassian Design System — Tile（Overview）](https://atlassian.design/components/tile/overview)：タイルの仕組みと3つの部品の使い分け
- [Atlassian Design System — Tile（Usage）](https://atlassian.design/components/tile/usage)：使いどころ、部位、種類、大きさの選び方
- [Atlassian Design System — Tile（Examples）](https://atlassian.design/components/tile/examples)：大きさの段、地の色、縁、余白、明るさ、読み込み中、ラベル
- [@atlaskit/tokens 20.15.0](https://unpkg.com/@atlaskit/tokens@20.15.0/dist/es2019/artifacts/themes/atlassian-shape.js)：`radius.tile` の値

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-02 | 初版。Atlassian の Tile をトレースした |
| 2026-12-03 | Atlassian と照合し、タイルの仕組み（Tile、Icon tile、Object tile の使い分け）を足した |
