---
group: Color
title: Color picker swatches
nav: Color picker swatches
lead: 使う人が自分の中身に色を付ける部品（色を選ぶ部品）に、どの色を並べ、どう呼ぶか。
order: 6.3
updated: 2026-12-03
---

## よい使い方

色を選ぶ部品（color picker）は、使う人が中身の要素に自分で色を付けるための部品である。並べる色は、意味のない色（[Accents](/design/foundations/color/accents/)）とグラフの色の名前から選ぶ。

### 並べる色は名前（トークン）で持つ

色を選ぶ部品の色は、値ではなく役割の名前で持つ。そうすれば、明るいときとダークのどちらでも、ほかの画面でも、選んだ色が使える。——Convention

### 部品の種類に合う名前を使う

文字の色を選ぶ部品には文字の名前（`color.text.accent.*`）を、地の色を選ぶ部品には地の名前（`color.background.accent.*`）を使う。見た目が近いからという理由だけで、ほかの種類の名前を使わない。——Convention

### 読める組み合わせを作れる色をそろえる

使う人が色をどう組み合わせるかを考えて並べる。たとえば、文字の色と地の色が一緒に使われるなら、明るさの差が足りる組み合わせ（[Accents](/design/foundations/color/accents/) の「accent の強さと組み合わせ」）を作れる段をそろえておく。読めない中身しか作れない色は並べない。——Convention

### 黄色を並べない

黄色の accent とグラフの色はあるが、色を選ぶ部品には入れない。文字やアイコンにすると、差を出すために茶色に近くなるため。代わりに橙などを使う。——Convention

### 色を言葉で呼ぶときは強さで呼ぶ

色の見本には、いつも文字の説明を付ける。説明はツールチップ（[Tooltip](/design/components/tooltip/)）に入れる。——Convention

同じ色の段の違いは、「明るい青」「暗い青」ではなく、「薄い青」「濃い青」のように強さで呼ぶ（Atlassian の subtlest、subtler、subtle、bold）。明るいとダークで見え方が逆になり、「明るい・暗い」はどちらかで間違いになるため。——Convention

地の色を選ぶ部品なら、次のように呼ぶ。——Convention

- Subtlest〈色〉
- Subtler〈色〉
- Subtle〈色〉
- Bold〈色〉

反転の色や、ふつうの面の色の選択肢は、できるだけ「default」と呼ぶ。それが合わないとき（反転の文字など）は、明るいときとダークで説明を切り替えてよい。——Convention

## 詳細

### 色を選ぶ部品は3種類

| 種類 | 並べる名前 | 段 | 色の数 |
|---|---|---|---|
| 文字の色 | `color.text.accent.〈色〉`、`.bolder` | 各色2段 | 18 |
| 地の色 | `color.background.accent.〈色〉.subtlest`〜`.bolder` | 各色4段 | 36 |
| グラフの色 | `color.chart.〈色〉.bold`、`.bolder`、`.boldest` | 各色3段 | 27 |

どの色と段を入れるかは、使う場面の必要に合わせて決める。——Convention

色の数は Atlassian のページの数をそのまま写した。どれも9色ぶんの数だが、10色のうちどれを外すかは書いていない。——Draft

### 文字の色を3段にしたいとき

文字の色がもっと要るときは、accent のアイコンの色（`color.icon.accent.〈色〉`）を3段目として足してよい。この色は、大きな文字（18px 以上の太字、または 24px 以上）に必要な明るさの差を満たす。ふつうの大きさの文字には使わない。——Convention

## 媒体ごとの違い

### Web・Wiki

いまの媒体では使わない。色を選ぶ部品を作っていない。アプリを作るときに従う。——Draft

### スライド

使わない。——Draft

### 印刷する文書

使わない。——Draft

## 値

文字と地の色の値は [Accents](/design/foundations/color/accents/) の「値」に、グラフの色の値は [Data visualization](/design/foundations/color/data-visualization-color/) の「値」にある。どれも tokens.css にある（2026-12-03 に足した）。

## 根拠と出典

- [Atlassian Design System — Color picker swatches](https://atlassian.design/foundations/color/color-picker-swatches)：3種類の部品と色の数、種類に合う名前、読める組み合わせ、黄色を避ける、強さで呼ぶ、ツールチップの説明
- [WCAG 2.2 — 1.4.3 Contrast](https://www.w3.org/TR/WCAG22/)：大きな文字は 3:1、ふつうの文字は 4.5:1

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-02 | [Color](/design/foundations/color/) に、色を強さの言葉で呼ぶことを書いた |
| 2026-12-03 | 初版。Atlassian の Color picker swatches をトレースし、Color から色の呼び方を移した |
