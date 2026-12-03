---
title: Stack
nav: Stack
lead: 子の要素を縦に積む入れ物。並べ方と間の余白だけを決める。
order: 1104
group: Primitives
updated: 2026-12-03
---

## よい使い方

縦並び（Stack）は、直下の子を flexbox で縦に積む入れ物だ。いちばん単純な形は flexbox の列（column）と同じで、そこにトークンと決まりが加わる。

### 要素を縦に並べるときは、いつも縦並びを使う

縦に並べるときは縦並びを使う。子をどこにそろえるか、子の間をどれだけ空けるかを、縦並びが決める。——Convention

### 見た目の並びだけを受け持つ

縦並びは見た目をそろえるためだけに使う。子が何をする部品かには口を出さない。——Convention

### 文字と文字の間も、縦並びで空ける

文字の部品（[Text](/design/components/primitives/text/)）は、上下に余白を持たない。文字とほかの中身の間は、縦並びの間で決める。——Convention

### 並び順を見た目だけで逆にしない

縦並びは、CSS で並びを逆にする指定（`flex-direction: column-reverse`）を受け付けない。見た目と Tab の順がずれるためだ。逆にしたいときは、コードの中で要素の順を入れ替える。画面の幅で順を変えたいときは、[Responsive](/design/components/primitives/responsive/) の表示・非表示の部品で切り替える。Tab で移れない中身なら逆の並びも書けるが、将来は規則で止める可能性がある。——Convention

## 詳細

### 決められること

| 項目 | 内容 |
|---|---|
| 間（space） | 子の間の余白。トークンで選ぶ |
| 縦のそろえ（alignBlock） | 上、中央、下など |
| 横のそろえ（alignInline） | 左、中央、右など |
| 広げ方（spread） | 子をまとめて置くか、空きに均等に散らすか。初めはまとめる |
| 幅（grow） | 中身の分だけ使う（hug、初め）か、親の幅いっぱいに使う（fill）か |
| 出す要素（as） | `div`、`span`、`ul`、`ol`、`dl` など |

——Convention

### 間の違うまとまりは、縦並びを入れ子にする

見出しと中身の間、中身どうしの間のように、間の大きさが違うまとまりは、1つの縦並びで作らない。縦並びを入れ子にして、それぞれの間を決める。——Convention

## 媒体ごとの違い

### Web・Wiki

部品としては使わない。アプリを作るときに従う。——Draft

考え方は、ルールブックと Wiki の CSS に当てはまる。部品の中の縦の並びは `display: flex; flex-direction: column` と `gap: var(--space-*)` で書き、子に外側の余白を付けない。Markdown から作られる本文は要素に手を入れられないので、本文の入れ物（`.prose`）が `--gap-*` のトークンで間を一括して決める。これも「間は入れ物が持つ」の形だ。——Draft

### スライド

部品としては使わない。Figma では、縦方向のオートレイアウトが縦並びにあたる。——Draft

### 印刷する文書

使わない。

## 値

新しい値はない。間は[余白の段](/design/foundations/spacing/)（`--space-*`）を使う。本文の間は `--gap-*`（[Spacing](/design/foundations/spacing/)）を使う。

## 根拠と出典

- [Atlassian Design System — Stack（Usage）](https://atlassian.design/components/primitives/stack/usage)：使う場面、見た目だけを受け持つ
- [Atlassian Design System — Stack（Examples）](https://atlassian.design/components/primitives/stack/examples)：間、逆の並び、そろえ、広げ方、幅、出す要素
- [Atlassian Design System — Text（Examples）](https://atlassian.design/components/primitives/text/examples)：文字は上下に余白を持たない
- [Atlassian Design System — Layout primitives](https://atlassian.design/foundations/spacing/primitives)：入れ子の縦並び

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Stack をトレースした |
