---
title: AI motion
nav: AI motion
lead: AI が話を聞いて合わせていると感じさせる動き。値は土台と同じで、強さを場面に合わせる。
order: 6
updated: 2026-12-03
---

このページは、土台の [Motion](/design/foundations/motion/) との差分だけを書く。動きを使ってよいかの判断、時間、曲線は土台の決まりに従う。

## よい使い方

### 値は土台の動きと同じものを使う

Rovo の動きは、土台の動きの上に作る。トークン、加速の曲線、時間の幅は同じものを使う。AI の場面も、Atlassian の画面の一部に見えるようにするためだ。——Convention

### 途切れず、なめらかに動かす

Rovo の動きは、流れるように続き、人らしく見えるようにする。機械的でかたい動きにはしない。見た目のためだけではない。続いて流れる動きは、AI がそこにいて反応し、文脈に合わせていることを伝える。——Convention

### 場面の大きさに合わせて、強さを変える

どの場面も同じ強さで動かすわけではない。その場面がどれだけ中心か、どれだけよく出会うかで強さを決める。AI がたくさんの選択肢の1つなら控えめにし、AI が体験のすべてなら表情豊かにする。——Convention

| 強さ | Rovo の例 |
|---|---|
| 控えめ（subtle） | AI でない選択肢と並ぶ所で、マウスを重ねるとアイコンが動く |
| 目的のある（purposeful） | 生成の最中であることを示すため、モザイク模様の枠が動き続ける（[Generative border](/design/rovo-ui/generative-border/)） |
| 表情豊か（expressive） | 着地の画面のような AI 専用の面で、小さな絵が振り付けどおりに全部動く（[AI illustration](/design/rovo-ui/illustration/)） |

これは、土台の「よく見る動きほど短く、控えめにする」を、AI の場面に当てはめたものと読める。——Draft

### 動きを減らす設定を守る

Rovo では、動きを減らす設定のとき、動きを切り、すぐに切り替える。動きを全部切っても、すべての操作ができるか確かめる。——Convention

光る点滅、速い揺れ、画面の広い範囲を掃くような動きは使わない。点滅は、発作を起こすおそれがあるためだ。——Standard

## 詳細

### つながって見える動き（inferred motion）

向き、回転、大きさ、透明度のような単純な変換で、流れる感じを作る。要素はそれぞれ別に動いていても、全体は1つの続いた動きに見える。——Convention

Rovo の例は2つある。——Convention

- チャットの吹き出し：透明度と縦の位置を変え、入力欄から出てきたように見せる。
- 浮いたボタンからチャットの窓へ：透明度、大きさ、縦の位置を変え、ボタンが窓に変わるように見せる。

### 出る順番を振り付ける（page choreography）

要素を決まった順に出し、リズムで目を導く。見る人が、どこから見るかを自分で決めなくてよくなる。例は、絵 → 題名 → 入力欄 → カードの順。Atlassian の部品では、順に出す部品（staggered entrance）で作る。——Convention

### 土台との違い

| | 土台 | AI（Rovo） |
|---|---|---|
| 値 | 時間、曲線、変わり方の型 | 同じ。AI だけの値はない |
| 性格 | 何が変わったかを伝える。飾りには使わない | それに加え、流れるように続き、人らしく見せる |
| 強さの決め方 | よく見る動きほど控えめ | 中心の度合いと出会う回数で、3段に分ける |

——Convention

## 媒体ごとの違い

いま、AI の製品画面は作っていない。

### Web・Wiki

AI の動きは使わない。土台の動きの決まりに従う。——Draft

### スライド

要素を順に出すときは、「出る順番を振り付ける」考え方が使える。絵 → 題名 → 本文のように、見てほしい順に出す。それ以外は土台の決まりに従う。——Draft

### 印刷する文書

使わない。

## 値

AI だけの値はない。土台の [Motion](/design/foundations/motion/) の値を使う。

参考に、Atlassian の順に出す部品の見本（Examples）では、各要素の出方と消え方を次の組にしている。

| | 時間 | 曲線 | 変わり方 |
|---|---|---|---|
| 出る | `--motion-duration-xlong`（400ms） | `--motion-easing-out-practical` | `--motion-keyframe-scale-in-medium` と `--motion-keyframe-fade-in` |
| 消える | `--motion-duration-long`（250ms） | `--motion-easing-in-practical` | `--motion-keyframe-scale-out-medium` と `--motion-keyframe-fade-out` |

`motion.keyframe.scale.in.medium` は大きさ 80 → 100%、`motion.keyframe.scale.out.medium` は 100 → 80%（`@atlaskit/tokens` 20.15.0 の `atlassian-motion.js` で `ScaleIn80to100`、`ScaleOut100to80`）。変わり方の型は tokens.css にある（[Applying motion](/design/foundations/motion/applying-motion/) の「値」）。

## 根拠と出典

- [Atlassian Design System — Rovo UI: Motion](https://atlassian.design/rovo-ui/motion)：動きの性格、つながって見える動き、出る順番、3つの強さ、動きを減らす設定
- [Atlassian Design System — Staggered entrance（Examples）](https://atlassian.design/components/motion/staggered-entrance/examples)：順に出す部品と見本の値
- [@atlaskit/tokens 20.15.0](https://www.npmjs.com/package/@atlaskit/tokens)（Apache-2.0）：`dist/esm/artifacts/themes/atlassian-motion.js` の変わり方の型
- [WCAG 2.2 — 2.3.1 Three Flashes or Below Threshold](https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html)：点滅の上限
- [WCAG 2.2 — 2.3.3 Animation from Interactions](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html)：操作で起きる動きを切れるようにする

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Rovo UI の Motion をトレースした |
| 2026-12-03 | 変わり方の型を tokens.css の名前（`--motion-keyframe-*`）で書くようにした |
