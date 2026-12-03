---
title: Inline
nav: Inline
lead: 子の要素を横に並べる入れ物。並べ方と間の余白だけを決める。
order: 1103
group: Primitives
updated: 2026-12-03
---

## よい使い方

横並び（Inline）は、直下の子を flexbox で横に並べる入れ物だ。いちばん単純な形は flexbox の行（row）と同じで、そこにトークンと決まりが加わる。

### 要素を横に並べるときは、いつも横並びを使う

横に並べるときは横並びを使う。子をどこにそろえるか、子の間をどれだけ空けるかを、横並びが決める。——Convention

### 見た目の並びだけを受け持つ

横並びは見た目をそろえるためだけに使う。子が何をする部品かには口を出さない。——Convention

### 並び順を見た目だけで逆にしない

横並びは、CSS で並びを逆にする指定（`flex-direction: row-reverse`）を受け付けない。見た目と、キーボードで移る順（Tab の順）がずれるためだ。逆にしたいときは、コードの中で要素の順を入れ替える。画面の幅によって Tab の順を変えたいときは、[Responsive](/design/components/primitives/responsive/) の表示・非表示の部品で、順の違う2つを切り替える。——Convention

Tab で移れない中身なら、逆の並びも書ける。ただし、将来は規則で止める可能性がある。——Convention

## 詳細

### 決められること

| 項目 | 内容 |
|---|---|
| 間（space） | 子の間の余白。トークンで選ぶ |
| 行の間（rowSpace） | 折り返したときの行の間。決めなければ、間と同じ |
| 縦のそろえ（alignBlock） | 上、中央、下、文字の並び線（baseline）、引き伸ばし。初めは上 |
| 横のそろえ（alignInline） | 左、中央、右など |
| 広げ方（spread） | 子をまとめて置くか、空きに均等に散らすか。初めはまとめる |
| 折り返し（shouldWrap） | 入りきらないとき、次の行へ送る |
| 幅（grow） | 中身の分だけ使う（hug、初め）か、親の幅いっぱいに使う（fill）か |
| 区切り（separator） | 関係のある要素の間に区切りの文字を入れる |
| 出す要素（as） | `div`、`span`、`ul`、`ol`、`dl` など |

——Convention

### 区切りの文字とリストを一緒に使わない

区切りの文字（例：「•」）を、リストの要素（`ul`、`ol`、`dl`）として出す横並びと一緒に使わない。リストの意味が正しく伝わらなくなる。——Convention

### リストの印を消すとき、`list-style-type: none` だけにしない

横並びのリストで印を消すとき、`list-style-type: none` を使わない。Safari ではリストの意味が消え、VoiceOver がリストとして読み上げなくなる。代わりに次のどちらかにする。——Convention

- 項目の `::marker` の文字の大きさを 0 にする。見た目は同じで、意味は残る。
- どうしても `list-style-type: none` を使うなら、入れ物に `role="list"` を付ける。

## 媒体ごとの違い

### Web・Wiki

部品としては使わない。アプリを作るときに従う。——Draft

考え方は、ルールブックと Wiki の CSS に当てはまる。横の並びは `display: flex` と `gap: var(--space-*)` で書き、子に外側の余白を付けない。並びを逆にする `row-reverse` は使わない。リストの印を消すときは、上のアクセシビリティの決まりに従う。——Draft

### スライド

部品としては使わない。Figma では、横方向のオートレイアウトが横並びにあたる。——Draft

### 印刷する文書

使わない。

## 値

新しい値はない。間は[余白の段](/design/foundations/spacing/)（`--space-*`）を使う。

## 根拠と出典

- [Atlassian Design System — Inline（Usage）](https://atlassian.design/components/primitives/inline/usage)：使う場面、見た目だけを受け持つ、リストの印の消し方
- [Atlassian Design System — Inline（Examples）](https://atlassian.design/components/primitives/inline/examples)：間、逆の並び、そろえ、広げ方、折り返し、区切り、幅、出す要素

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Inline をトレースした |
