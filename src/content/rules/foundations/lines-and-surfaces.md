---
slug: foundations/radius
title: Radius
nav: Radius
lead: 角の丸みの段と、使い分け。部品の役割ごとに段を決め、全体の丸みをそろえる。
order: 14
updated: 2026-12-03
---

## よい使い方

### 角丸は段の中から選ぶ

角の丸みは、決まった段の中から選ぶ。その場で好きな値を作らない。段をそろえると、どの画面でも同じ丸みになる。——Convention

### 段は部品の役割で選ぶ

小さな細部は 2px、補助の部品は 4px、押せる部品は 6px、入れ物は 8px、大きな入れ物は 12px にする。部品の大きさではなく、部品の役割で選ぶ。——Convention

### 円は人に関わるものに使う

完全な円（`--radius-full`）は、アバター、名前、人に関わる UI、絵文字のリアクションに使う。両端が丸い区切り線や、錠剤の形の部品にも使ってよい。——Convention

### 角丸の段とフォーカスの角丸を組にする

部品の角丸には、フォーカスの角丸を組にする。フォーカスの輪の角が部品の角とそろうと、いまどの部品が選ばれているかが見分けやすい。——Convention

### フォーカスの輪は、部品の角丸に 2 を足す

フォーカスの輪は、部品の外枠から 2px 離して描く。輪の角丸は、部品の角丸より 2px 大きくする。こうすると、輪と部品の角が平行にそろう。——Convention

## 詳細

### 段の一覧

| Atlassian の名前 | 値 | 使う部品 | tokens.css |
|---|---|---|---|
| `radius.xsmall` | 2px | 小さな細部。バッジ（badge）、チェックボックス（checkbox）、アバターのラベル、キーボードショートカット | `--radius-2` |
| `radius.small` | 4px | 補助の部品。ラベル、ロゼンジ（lozenge）、時刻、タグ（tag）、日付、ツールチップ（tooltip）の箱、表の中の画像、小さいボタン | `--radius-4` |
| `radius.medium` | 6px | 押せる部品。ボタン（button）、入力欄、複数行の入力欄、選択欄（select）、ナビの項目、スマートリンク（smart link） | `--radius-6` |
| `radius.large` | 8px | 入れ物。カード、ページの中の入れ物、浮く UI、ドロップダウンメニュー（dropdown menu） | `--radius-8` |
| `radius.xlarge` | 12px | 大きな入れ物。ページ全体の入れ物、大きな入れ物、モーダル（modal）、かんばんの列、表 | `--radius-12` |
| `radius.xxlarge` | 16px | 動画プレーヤーの入れ物 | `--radius-16` |
| `radius.full` | 999px | 円。アバター（avatar）、名前、人に関わる UI、絵文字のリアクション | `--radius-full` |
| `radius.tile` | 25%（計算） | タイル（tile）の部品だけ | `--radius-tile` |

Atlassian は、値は変わることがあり、目安として見るようにと書いている。値ではなく名前で選ぶ。——Convention

### タイルの角丸

`radius.tile` は、アイコンのタイルやオブジェクトのタイルのような、タイルの部品だけに使う。タイルの外では使わない。——Convention

### フォーカスの輪

輪の作り方は、コードとデザインで違う。——Convention

- コード：Atlassian の押せる部品は、輪を自分で付ける。自分で作る部品には Focusable 部品を使う。2px 離すことと、角丸に 2 を足す計算は Focusable がする。だから、コードではフォーカス用の角丸の名前を使わない。
- デザイン：デザインの道具では自動で計算できない。そこで、2 を足した値を持つフォーカス用の名前を使う。

| 部品の角丸 | 組にするフォーカスの角丸 | 輪の角丸 |
|---|---|---|
| `radius.xsmall` | `radius.focus.xsmall` | 4px |
| `radius.small` | `radius.focus.small` | 6px |
| `radius.medium` | `radius.focus.medium` | 8px |
| `radius.large` | `radius.focus.large` | 10px |
| `radius.xlarge` | `radius.focus.xlarge` | 14px |
| `radius.xxlarge` | `radius.focus.xxlarge` | 18px |

輪の太さと色は [Border](../border/) の「フォーカスの輪」に従う。——Convention

## 媒体ごとの違い

### Web・Wiki

上の段のとおり。tokens.css にある `--radius-2`、`--radius-4`、`--radius-6`、`--radius-8`、`--radius-12`、`--radius-16`、`--radius-full`、`--radius-tile` を使う。——Draft

### スライド

#### 角丸はすべて 8

写真、箱、タグの角丸は、どれも 8 にする。大きさで変えない。8 は、以前のスライドで「丸すぎないように」として選んだ 10 にいちばん近く、値が1つなら Figma のライブラリでも管理しやすい。——Convention

### 印刷する文書

Web と同じ段を使う。——Draft

## 値

| 名前 | 値 | 補足 |
|---|---|---|
| `--radius-2` | 2px | Atlassian の `radius.xsmall` |
| `--radius-4` | 4px | Atlassian の `radius.small` |
| `--radius-6` | 6px | Atlassian の `radius.medium` |
| `--radius-8` | 8px | Atlassian の `radius.large` |
| `--radius-12` | 12px | Atlassian の `radius.xlarge` |
| `--radius-16` | 16px | Atlassian の `radius.xxlarge` |
| `--radius-full` | 999px | Atlassian の `radius.full` |
| `--radius-tile` | 25% | Atlassian の `radius.tile` |
| `--slide-radius` | 8px | スライドの写真、箱、タグ（slides.css） |

## 根拠と出典

- [Atlassian Design System — Radius](https://atlassian.design/foundations/radius)：段と使う部品、タイル、フォーカスの輪の角丸
- [@atlaskit/tokens 20.15.0](https://www.npmjs.com/package/@atlaskit/tokens)（Apache-2.0）：`dist/esm/artifacts/themes/atlassian-shape.js` の角丸の値
- スライドを作ったときのユーザーの判断（角は丸すぎないように、10px）

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-02 | スライドの角丸を 8 にした |
| 2026-12-02 | Web の部分を書いた。Atlassian の Radius をトレースした |
| 2026-12-03 | Atlassian と照合し、角丸とフォーカスの角丸を組にする理由を足した。段の一覧の tokens.css の欄を、いまある名前（`--radius-2`、`--radius-16`、`--radius-tile`）に直した |
