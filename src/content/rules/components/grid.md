---
title: Layout grid
nav: Layout grid
lead: 画面の幅に合わせて列の数が変わる格子で、ページの中身を並べる。Atlassian では非推奨。
order: 1403
group: Deprecated
updated: 2026-12-03
---

Atlassian では非推奨。代わりは [Grid（primitives）](/design/components/primitives/grid/)。格子の考え方は [Grid（foundations）](/design/foundations/grid/) にある。——Convention

## よい使い方

格子の部品（layout grid）は、外側の格子（grid）と、その中の項目（grid item）の2つを組んで使う。いまは使わない。新しく作るときは primitives の Grid を使う。

### 項目の幅は、列の数で決める

項目が何列を使うかは、1〜12 の数で決める。決めないときは 12 列、つまり行の幅いっぱいを使う。——Convention

### 画面の幅ごとの決まりは、狭いほうから広いほうへ引き継ぐ

列の数や始まりの列は、画面の幅の段（breakpoint）ごとに決められる。ある段で決めた値は、それより広い段にも引き継がれる。広い段で別の値を決めたら、そこから先はその値になる。すべての段に同じ値を使うなら、1つの数だけで書いてよい。——Convention

### 格子を入れ子にしない

格子の中に格子を入れない。入れ子には対応していない。独立した格子を縦に積みたいときは、格子の入れ物（grid container）を使う。——Convention

## 詳細

### 画面の幅の段

段ごとに、列の数、列の間の溝（gutter）、格子の外側の余白（margin）が変わる。——Convention

| 機器 | 段 | 画面の幅 | 列 | 溝 | 外側の余白 |
|---|---|---|---|---|---|
| スマートフォン | xxs | 320〜479px | 2 | 12px | 16px |
| タブレット | xs | 480〜767px | 6 | 12px | 16px |
| タブレット | s | 768〜1,023px | 6 | 12px | 16px |
| デスクトップ | m | 1,024〜1,439px | 12 | 16px | 32px |
| デスクトップ | l | 1,440〜1,767px | 12 | 16px | 32px |
| デスクトップ | xl | 1,768px〜 | 12 | 16px | 32px |

### 格子の最大の幅

既定では、格子は使える幅をすべて使う。最大の幅を2つの段から選んで、狭めることもできる。画面がそれより狭いときは、使える幅をすべて使う。——Convention

| 名前 | 最大の幅 |
|---|---|
| narrow | 744px |
| wide | 1,128px |

既定では、格子の列の外側に左右の余白がある。この余白は外せる。——Convention

### 項目の置き方

- **始まりの列**：項目が何列目から始まるかを、1〜12 の数で決められる。既定は「自動」で、その行の次に空いている列から埋める。広い段で自動に戻したいときは、自動を明示する。——Convention
- **ずらして置く**：始まりの列を決めても、同じ行に収まるなら同じ行に残る。——Convention
- **次の行へ送る**：決めた列が、同じ行の前の項目より後ろに空いていないと、その項目は次の行のその列から始まる。始まりを 1 列目にすると、必ず新しい行になる。——Convention
- **隠す**：項目を出さないときは、中身を隠すのではなく、項目ごと出さない設定にする。中身だけ隠すと、項目の場所が空いたまま残る。段ごとに出す・出さないを変えられる。——Convention

### 格子の入れ物

格子の入れ物（grid container）は、独立した格子を縦に積むためのものである。中身は1つの流れる列で、溝は格子と同じ。これで、積んだ格子の間の縦のリズムがそろう。——Convention

入れ物の中の格子は、入れ物の幅いっぱいに広がり、左右の余白を持たない。左右の余白と最大の幅は、入れ物の側で決める。——Convention

## 媒体ごとの違い

### Web・Wiki

使わない。Atlassian で非推奨のため。このルールブックと Wiki の格子は [Grid（foundations）](/design/foundations/grid/) に従う。——Draft

### スライド

使わない。スライドの格子は slides.css に従う。——Draft

### 印刷する文書

使わない。

## 値

| 役割 | 値 | 補足 |
|---|---|---|
| 溝（xxs〜s） | `--space-3` 12px | Atlassian の `space.150` |
| 溝（m〜xl） | `--space-4` 16px | Atlassian の `space.200` |
| 外側の余白（xxs〜s） | `--space-4` 16px | Atlassian の `space.200` |
| 外側の余白（m〜xl） | `--space-8` 32px | Atlassian の `space.400` |
| 最大の幅 narrow | 744px | tokens.css には置かない（非推奨の部品だけの値） |
| 最大の幅 wide | 1,128px | 同上 |

## 根拠と出典

- [Atlassian Design System — Layout grid（Usage）](https://atlassian.design/components/grid/usage)：非推奨と後継、画面の幅の段、段の引き継ぎ
- [Atlassian Design System — Layout grid（Examples）](https://atlassian.design/components/grid/examples)：最大の幅、左右の余白、項目の置き方、入れ子、格子の入れ物

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Layout grid（非推奨）をトレースした |
