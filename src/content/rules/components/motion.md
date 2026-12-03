---
title: Motion
nav: Motion
lead: アプリに動きを付けるための道具。現れる・消える動きの部品と、動きのトークンの使い方を決める。
order: 1205
group: Libraries
updated: 2026-12-03
---

動きの考え方とトークンは [Motion](/design/foundations/motion/) と [Applying motion](/design/foundations/motion/applying-motion/) に書いた。このページには、`@atlaskit/motion` という道具の決まりを置く。

## よい使い方

### 現れる・消える動きは、Motion の部品で付ける

要素が現れる・消える動きは、Motion の部品（Motion primitive、Beta）で付ける。意味のある現れる・消えるのトークンを使い、決まった動きを作り直さずに済む。用意されたトークンを渡すのがいちばん簡単だ。細かく決めたいときは、見た目のまとまり（`cssMap`）で、名前、長さ、曲線、遅れを渡す。——Convention

### 部品は出したままにして、現れる・消えるを切り替える

Motion の部品は、ページに出したままにし、状態が変わったら「現れる（enter）」か「消える（exit）」を渡す。消える動きが終わると、部品は何も出さなくなる。条件で部品そのものを出し入れしない。新しく作るときは、消える動きのための古い部品（ExitingPersistence）を足さない。——Convention

### 包む要素が邪魔なときだけ、フックを使う

Motion の部品は、中身を `div` で包む。ふつうはこの部品を使う。書く量が少なく、動きの見た目、隠れた状態、動きを減らす設定を受け持ってくれる。包む `div` が邪魔になるときだけ、同じ仕組みのフック（`useMotion`）を使う。——Convention

- 並べ方：動く要素が、grid や flex の入れ物の直下の子でなければならないとき
- 意味：`ul` と `li`、`table` と `tr` のように、親と子が直接つながっている必要があるとき
- 属性：親が、動く要素そのものに付いた属性で選ぶとき
- 組み立て：すでにある要素に動きを付けたいとき

どちらでも動きは同じになる。これは作り方の選択で、デザインの選択ではない。——Convention

### JavaScript より CSS で動かす

この道具は、できるだけ CSS だけで動かし、ほかに手がないときだけ JavaScript を使う。主な理由は速さだ。CSS の動きは、ブラウザーの主な処理を止めず、JavaScript の読み込みを待たずに動く。——Convention

- 動きの仕組み（animation engine）より、CSS の animation と transition を使う。
- CSS でできる動きを、ブラウザーの中の計算で作らない。
- ばねのような動きは、CSS の曲線でまねる。
- 指の動きに付いていくような動きは、仕組みが要ることもある。1つずつ判断する。

### 自分で作る値より、トークンを使う

動きは、トークンで作る。アプリをまたいで動きがそろう。要る動きがまだなければ、Atlassian のチームに相談する。現れる・消える以外の CSS の動きを作るときも、`motion.duration.*` と `motion.easing.*` で、次の性質を決める。——Convention

`animation-timing-function`、`animation-duration`、`animation-delay`、`transition-timing-function`、`transition-duration`、`transition-delay`

### 動きを減らす設定を、いつも守る

動きは、つながりを示し、大事なことを目立たせ、楽しさを作る。同じくらい、使う人が動きを止められることも大事だ。すべての動きの部品と自作の動きは、使う人の「動きを減らす」設定に従う。CSS では `@media (prefers-reduced-motion: reduce)` の中で、`animation` や `transition` を止める。——Standard

## 詳細

### 時間差で現れる

いくつもの要素を順に現すときは、StaggeredEntrance を使う。子の現れる動きを順にずらし、流れるように見せる。Motion の部品と組む。——Convention

### 大きさの変化は、気をつけて使う

幅や高さを動かす動きは、重くなりやすい。性能の低い機械で試し、画面の動きが落ちるなら避ける。高さだけを動かす古いフック（useResizingHeight）は廃止の予定で、`useResizing` を使う。——Convention

### アイコンの動き

アイコンの動き（Icon motion）は、まだ試験公開（Early Access）だ。決まりは次のとおり。——Convention

- 控えめに使う。動くアイコンはどれも注意を引く。動きが何かを伝えるアイコンだけを動かす。
- 動きは、アイコンの意味に合わせる。山形の矢印が回れば「開いた」、斜線が引かれれば「使えなくなった」。それを伝えたいときだけ使う。
- 何かが起きたときだけ動かす。使う人が操作した、気づいてほしい状態に変わった、のどちらかだ。すぐ反応し、1回動いて止まる。ページを開いたときや、何もしていないときに動かさない。目を引くためだけに動かさない。
- 動きごとに決まった引き金を使う。押したときか、状態が変わったときに動く。マウスを重ねたときには動かさない。
- アイコンを出したり消したりするのは、それ自体が情報のときだけ。見える理由なく消さない。並びを整えるために使わない。
- 動いた後も同じアイコンのままにする。別のアイコンに変えるときは、消えてから現れる。
- 動きを減らす設定のときは動かさない。状態は変わり、アイコンがそのまま変わる。
- 最初の1コマは、いつも欠けのないアイコンにする。
- アイコンごとに決まった動きだけを使う。

### 古い部品

FadeIn、SlideIn、ZoomIn、ShrinkOut は古い部品で、廃止の予定だ。新しく作るときは Motion の部品を使う。古い時間と曲線の変数（duration と curves）も廃止の予定で、動きのトークンを使う。——Convention

## 媒体ごとの違い

### Web・Wiki

この道具そのものは使っていない。アプリを作るときに従う。——Draft

考え方は、ルールブックと Wiki の CSS に当てはまる。動きは CSS の `transition` か `animation` で書き、時間と曲線は tokens.css の `--motion-duration-*` と `--motion-easing-*` を使う。動きを付けたら、`@media (prefers-reduced-motion: reduce)` で止める指定を必ず添える。——Draft

### スライド

使わない。スライドの動きは [Motion](/design/foundations/motion/) のスライドの節に従う。——Draft

### 印刷する文書

使わない。

## 値

新しい値はない。時間と曲線は tokens.css の `--motion-duration-*` と `--motion-easing-*` を使う（[Motion](/design/foundations/motion/)）。

## 根拠と出典

- [Atlassian Design System — Motion（About）](https://atlassian.design/components/motion/about)：Motion の部品、`useMotion` との使い分け、CSS で動かす、トークン、動きを減らす設定、古い部品
- [Atlassian Design System — Motion primitive](https://atlassian.design/components/motion/motion-primitive)：出したまま切り替える、ExitingPersistence を足さない
- [Atlassian Design System — Accessibility（Motion）](https://atlassian.design/components/motion/accessibility)：`prefers-reduced-motion`
- [Atlassian Design System — Staggered entrance](https://atlassian.design/components/motion/staggered-entrance)、[Resizing motion](https://atlassian.design/components/motion/resizing-motion)、[Icon motion](https://atlassian.design/components/motion/icon-motion)、[Variables](https://atlassian.design/components/motion/variables)
- [WCAG 2.2 — 2.3.3 Animation from Interactions](https://www.w3.org/TR/WCAG22/#animation-from-interactions)

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Motion（道具）をトレースした |
