---
group: Color
title: Data visualization
nav: Data visualization
lead: グラフや図で、色が理解を助けるように使う。印にはグラフの色を、まわりの部品には文字と線の色を使う。
order: 6.4
updated: 2026-12-03
---

## よい使い方

データの視覚化（data visualization）は、グラフ、図、地図などで情報を見せることである。込み入ったデータから気づきを得やすくする。色は情報の受け取り方を左右するので、色の使い方が視覚化の成否を分ける。

### 印はグラフの色、まわりは文字と線の色

棒や線など、データを表す印にはグラフの色（`color.chart.*`）を使う。グラフの色は、明るさの差が足りるように作られている。軸や文字のような、グラフのまわりの部品には、文字と線の色を使う。——Convention

| 部品 | 色 |
|---|---|
| 題名 | `--color-text` |
| 目盛のラベル | `--color-text-subtle` |
| しきい値の線、基準の線 | `--color-chart-neutral` |
| 凡例 | `--color-text` |
| 補助線（グリッド） | `--color-border` |
| 印 | `--color-chart-brand` |

### 1色から始める

ふつうは1色にし、データの分類を見分ける必要があるときだけ色を足す。伝えることのない色を足さない。——Convention

### 分類の色は5〜6色まで

色が多すぎると、理解を妨げる。分類が多いときは、いくつかをまとめて5〜6色に収める。——Convention

### 色だけで意味を伝えない

形、線の模様、塗りの模様、印のそばに直接書いた名前など、色以外の手がかりも加える。データを表や文章など別の形でも出すと、読む人が好きな形で受け取れる。——Standard

### グラフの色を隣り合わせない

グラフの色は、どの面に対しても 3:1 の差があるが、色どうしの差は足りない。隣り合う印の間には、すき間か線（`--color-border-inverse`）を入れて区切る。——Convention

### グラフの色の上に文字を置かない

グラフの色は、文字に要る 4.5:1 の差を満たさない。文字は印の上ではなく、そばに置く。文字が欠かせない場面（予定表の予定など）では、グラフの色ではなく、ほかの色の名前を使う。——Convention

## 詳細

### グラフの色は4種類

| 種類 | 使う場面 |
|---|---|
| 1色（single-color） | 1色で足りるとき。ふつうはこれ |
| 分類（categorical） | 関係のない2つ以上の分類を見分けるとき |
| 状態と重さ（status and severity） | 「順調」「危うい」「優先度が高い」など、色の連想で意味を強めたいとき |
| 自由に選ぶ色（custom） | 使う人が自分で色を選ぶとき |

濃淡で量を示す色（sequential）と、真ん中から両側に分かれる色（diverging）は、Atlassian にはまだない。——Convention

### 1色のグラフ

1色で足りるときは `color.chart.brand` を使う。どのグラフもブランドの見た目にそろう。データが状態や重さを表すときは、状態と重さの色を使う。1つのデータを目立たせたいときは、それ以外を `color.chart.neutral` にする。——Convention

| 名前 | 使う場面 |
|---|---|
| `color.chart.brand` | グラフの主の色。1色で足りるとき |
| `color.chart.neutral` | 副の色。ほかのデータを目立たせるため、大事でないデータに使う |

### 分類の色は番号の順に使う

`color.chart.categorical.1` から `.8` まで、名前の番号の順に使う。この順なら、色覚の違いがあっても、隣の色と見分けられる。並ぶ順を決められないとき（折れ線グラフなど）は、色以外の手がかりを足す。——Convention

### 状態と重さの色

| 名前 | 表すこと |
|---|---|
| `color.chart.success`、`.bold` | よいこと。「順調」「完了」など |
| `color.chart.warning`、`.bold` | 注意。「危うい」「優先度が中」など |
| `color.chart.danger`、`.bold` | よくないこと、重大なこと。「遅れ」「優先度が高い」など |
| `color.chart.information`、`.bold` | 優先度が低い、作業中 |
| `color.chart.discovery`、`.bold` | 「新しい」 |
| `color.chart.neutral` | 「これから」（to-do） |

同じ色の連想を持つデータが2つ以上あるときは、より極端なほうに `bold` を使う。たとえば、優先度「高」と「最高」はどちらも danger だが、「最高」を `color.chart.danger.bold` にする。——Convention

状態と重さの色は、色覚の違いによって見分けにくい。色以外の手がかりを加えるか、分類の色を使うほうがよい。——Convention

### 自由に選ぶ色

使う人が色を選べるグラフのために、どの色にも3段（`bold`、`bolder`、`boldest`）の色がある。自分で分類の色の組を作るのにも使えるが、見分けやすさとそろいのために、用意された分類の色を先に使う。色を選ぶ部品の決まりは [Color picker swatches](/design/foundations/color/color-picker-swatches/) にある。——Convention

### 操作への応え

データの点にマウスを重ねたり選んだりして詳しく見られるグラフでは、`hovered` の付いたグラフの色で応える。別のやり方として、操作していないデータを薄くしてもよい。そのときは `--opacity-disabled` を使う。——Convention

### 明るさの差

グラフの色は、どの面（[Elevation](/design/foundations/elevation/)）の上でも 3:1 の差がある。——Standard

### ダークモード

グラフの色にも、明るいときとダークの値がある。名前で選んでいれば、値を自分で対応させなくてよい。——Convention

## 媒体ごとの違い

### Web・Wiki

上のとおり。グラフと図の作り方は [Figures](/design/tk/figures/) に従う。——Draft

### スライド

上のとおり。グラフと図の作り方は [Figures](/design/tk/figures/) に従う。——Draft

### 印刷する文書

明るい値だけを使う。白黒で印刷されても読めるように、色以外の手がかり（名前、形、模様）を必ず付ける。——Draft

## 値

tokens.css にある値。マウスを重ねたときの値は、名前の後ろに `-hovered` を付ける（例：`--color-chart-brand-hovered`）。

| 名前 | 明るいとき | ダーク | マウスを重ねたとき（明るいとき / ダーク） |
|---|---|---|---|
| `--color-chart-brand` | `#357DE8` | `#4688EC` | `#1868DB` / `#669DF1` |
| `--color-chart-neutral` | `#8C8F97` | `#7E8188` | `#7D818A` / `#96999E` |
| `--color-chart-categorical-1` | `#357DE8` | `#4688EC` | `#1868DB` / `#669DF1` |
| `--color-chart-categorical-2` | `#82B536` | `#94C748` | `#6A9A23` / `#B3DF72` |
| `--color-chart-categorical-3` | `#BF63F3` | `#C97CF4` | `#AF59E1` / `#D8A0F7` |
| `--color-chart-categorical-4` | `#F68909` | `#FCA700` | `#E06C00` / `#FBC828` |
| `--color-chart-categorical-5` | `#1558BC` | `#1558BC` | `#123263` / `#1868DB` |
| `--color-chart-categorical-6` | `#964AC0` | `#964AC0` | `#803FA5` / `#AF59E1` |
| `--color-chart-categorical-7` | `#42B2D7` | `#42B2D7` | `#2898BD` / `#6CC3E0` |
| `--color-chart-categorical-8` | `#BD5B00` | `#E06C00` | `#7A3B00` / `#FBD779` |
| `--color-chart-success` | `#82B536` | `#82B536` | `#6A9A23` / `#94C748` |
| `--color-chart-success-bold` | `#5B7F24` | `#B3DF72` | `#4C6B1F` / `#D3F1A7` |
| `--color-chart-warning` | `#F68909` | `#F68909` | `#E06C00` / `#FCA700` |
| `--color-chart-warning-bold` | `#BD5B00` | `#FBC828` | `#9E4C00` / `#FCE4A6` |
| `--color-chart-danger` | `#E2483D` | `#E2483D` | `#C9372C` / `#F15B50` |
| `--color-chart-danger-bold` | `#872821` | `#FFB8B2` | `#5D1F1A` / `#FD9891` |
| `--color-chart-information` | `#357DE8` | `#4688EC` | `#1868DB` / `#669DF1` |
| `--color-chart-information-bold` | `#1558BC` | `#8FB8F6` | `#123263` / `#CFE1FD` |
| `--color-chart-discovery` | `#BF63F3` | `#BF63F3` | `#AF59E1` / `#C97CF4` |
| `--color-chart-discovery-bold` | `#803FA5` | `#D8A0F7` | `#964AC0` / `#EED7FC` |

印の間の線と、薄くするときの値は tokens.css にある。

| 名前 | 明るいとき | ダーク |
|---|---|---|
| `--color-border-inverse` | `#FFFFFF` | `#18191A` |
| `--opacity-disabled` | `0.4` | `0.4` |

自由に選ぶ色（`color.chart.〈色〉.bold` など）も tokens.css にある（`--color-chart-blue-bold` のように読み替える）。どの段にも `hovered` の値もあるが、tokens.css にもここにも載せない。

#### color.chart.〈色〉（明るいとき）

| 色 | `bold` | `bolder` | `boldest` |
|---|---|---|---|
| 青（blue） | `#4688EC` | `#357DE8` | `#1558BC` |
| ティール（teal） | `#2898BD` | `#227D9B` | `#206A83` |
| 緑（green） | `#22A06B` | `#1F845A` | `#216E4E` |
| ライム（lime） | `#6A9A23` | `#5B7F24` | `#4C6B1F` |
| 黄（yellow） | `#B38600` | `#946F00` | `#7F5F01` |
| 紫（purple） | `#BF63F3` | `#AF59E1` | `#803FA5` |
| マゼンタ（magenta） | `#DA62AC` | `#CD519D` | `#943D73` |
| 赤（red） | `#F15B50` | `#E2483D` | `#AE2E24` |
| 橙（orange） | `#E06C00` | `#BD5B00` | `#7A3B00` |
| 灰（gray） | `#8C8F97` | `#7D818A` | `#505258` |

#### color.chart.〈色〉（ダーク）

| 色 | `bold` | `bolder` | `boldest` |
|---|---|---|---|
| 青（blue） | `#357DE8` | `#4688EC` | `#8FB8F6` |
| ティール（teal） | `#42B2D7` | `#6CC3E0` | `#9DD9EE` |
| 緑（green） | `#2ABB7F` | `#4BCE97` | `#7EE2B8` |
| ライム（lime） | `#82B536` | `#94C748` | `#B3DF72` |
| 黄（yellow） | `#CF9F02` | `#DDB30E` | `#EED12B` |
| 紫（purple） | `#AF59E1` | `#BF63F3` | `#D8A0F7` |
| マゼンタ（magenta） | `#CD519D` | `#DA62AC` | `#F797D2` |
| 赤（red） | `#E2483D` | `#F15B50` | `#FD9891` |
| 橙（orange） | `#F68909` | `#FCA700` | `#FBD779` |
| 灰（gray） | `#7E8188` | `#96999E` | `#A9ABAF` |

## 根拠と出典

- [Atlassian Design System — Data visualization color](https://atlassian.design/foundations/color/data-visualization-color)：印と部品の色、4種類、1色から始める、分類の順と数、状態と重さ、自由に選ぶ色、操作への応え、隣り合わせない、文字を載せない、色だけに頼らない
- [@atlaskit/tokens 20.15.0](https://www.npmjs.com/package/@atlaskit/tokens)（Apache-2.0）：`dist/esm/artifacts/themes/atlassian-light.js` と `atlassian-dark.js` の値
- [WCAG 2.2 — 1.4.1 Use of Color、1.4.3 Contrast、1.4.11 Non-text Contrast](https://www.w3.org/TR/WCAG22/)：色だけに頼らない、文字と印の明るさの差

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Data visualization color をトレースした |
