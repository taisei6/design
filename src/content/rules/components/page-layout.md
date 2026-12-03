---
title: Page layout
nav: Page layout
lead: アプリの画面を、上のナビ・左の帯・本文などの入れ物に分けて組む。Atlassian では非推奨。
order: 1405
group: Deprecated
updated: 2026-12-03
---

Atlassian では非推奨。代わりは [Navigation system](/design/components/navigation-system/)。新しく作るときは使わない。——Convention

## よい使い方

ページの枠組み（page layout）は、アプリの画面を作る入れ物の組である。上のナビ（top navigation）、左の帯（left sidebar）、本文（main）などの区画を入れ物にして、中に部品を置く。いまは Navigation system がこの役目を継いでいる。

### 左の帯は、いまの作業場所のナビにする

左の帯には、利用者がいまいる作業場所（space）のナビの部品をすべて置く。利用者は帯の幅を変えたり、開け閉めしたりして、作業の場所を広げられる。——Convention

### 大事なものから順に並べる

ページの項目は、大事な順に並べる。利用者が探し回らずにすむようにする。——Convention

### 区画の印と見出しで、構造を見せる

区画の印（landmark）、領域（region）、見出し、題名で、ページの骨組みを示す。区画どうしの関係が、支援技術を使う人にもわかるようにする。——Convention

## 詳細

### 区画

枠組みは、次の入れ物（slot）に分かれる。——Convention

| 区画 | 役割 |
|---|---|
| 帯（banner） | 画面のいちばん上 |
| 上のナビ（top navigation） | 帯の下。[Atlassian navigation](/design/components/atlassian-navigation/) を入れる |
| 左の区画（left panel） | 画面の左端 |
| 左の帯（left sidebar） | いまの作業場所のナビ。[Side navigation](/design/components/side-navigation/) を入れる |
| 本文（main） | ページの中身 |
| 右の帯（right sidebar） | 本文の右 |
| 右の区画（right panel） | 画面の右端 |

区画は、それぞれ画面に固定することもできる。——Convention

### 左の帯の動き

- マウスでもキーボードでも、幅を変えられる。——Convention
- マウスでもキーボードでも、開け閉めできる。——Convention
- 閉じた帯にマウスを重ねると、帯が一時的に重なって開く（flyout）。中のナビをすばやく見るためのもの。帯の中でポップアップのメニューが開いている間などは、重なった帯を閉じないように止められる。——Convention
- 幅を変えない帯も選べる。——Convention
- キーボードの近道などで、帯の開け閉めを切り替えられる。——Convention

### ナビの名前

- 枠組みの中のナビには、1つずつ別の名前を付ける。——Convention
- 名前は意味のある言葉にし、位置の言葉にしない。たとえば「左のナビ」ではなく「いまのプロジェクト」とする。——Convention
- 名前に「ナビ」という言葉を入れない。`nav` の役割から、支援技術がナビであることをすでに伝えている。——Convention

### 飛ばすリンクの一覧（skip links）

飛ばすリンクは、ふだんは隠れていて、フォーカスが来ると現れるリンクである。キーボードの利用者が、ページの区画へ直接移れるようにする。——Convention

- 本文に着くまでに Tab を何度も押すページでは、必ず飛ばすリンクの一覧を置く。上のナビや左ナビがあるページなら、利用者は本文へ飛べることを期待している。ログインのページのように短いページには、要らないこともある。——Convention
- 一覧の項目は、どうしても必要なとき以外は 4〜5 個までにする。多いと考えることが増え、一覧を飛ばすのにも Tab を何度も押すことになる。——Convention
- 一覧はページどうしでそろえる。ある区画（横の区画など）がどこかのページの一覧にあるなら、その区画が出るほかのページの一覧にも入れる。——Convention
- 区画の名前は、スクリーンリーダーの利用者にもわかる言葉にする。「上のナビ」は目的を表さない。「Jira のナビ」「サイト全体のナビ」のほうが伝わる。——Convention
- 一覧の文言は、区画の名前も、一覧の頭の「移動先：（Skip to:）」も、言語ごとに訳す。——Convention

一覧の動きは次のとおり。——Convention

- キーボードのフォーカスで現れ、ページで最初にフォーカスが止まる場所になる。
- Esc で閉じる。フォーカスは一覧の次の要素へ移る。
- 名前と ID を持つ区画が、すべて並ぶ。区画でない場所へのリンクも足せる。
- 選んでいるリンクには、フォーカスの枠を付ける。
- スクリーンリーダーは、区画の名前の前に「移動先」を付けて読む。

## 媒体ごとの違い

### Web・Wiki

使わない。Atlassian で非推奨のため。このルールブックと Wiki の骨格は [Navigation system](/design/components/navigation-system/) に従う。——Draft

### スライド

使わない。

### 印刷する文書

使わない。

## 値

部品の既定の寸法（`@atlaskit/page-layout` 5.5.12）。tokens.css には置かない（非推奨の部品だけの値）。後継の寸法は [Navigation system](/design/components/navigation-system/) にある。

| 区画 | 既定の値 |
|---|---|
| 帯の高さ | 56px |
| 上のナビの高さ | 56px |
| 左の帯の幅 | 240px（閉じたときは 20px） |
| 重なって開いた左の帯の幅 | 240px |
| 右の帯の幅 | 280px |
| 左の区画・右の区画の幅 | 368px |
| 開け閉めの動きの時間 | 300ms |

## 根拠と出典

- [Atlassian Design System — Page layout（Usage）](https://atlassian.design/components/page-layout/usage)：非推奨と後継、左の帯、アクセシビリティ、飛ばすリンク
- [Atlassian Design System — Page layout（Examples）](https://atlassian.design/components/page-layout/examples)：区画、左の帯の動き、飛ばすリンクの一覧の動き
- `@atlaskit/page-layout` 5.5.12（unpkg の `dist/es2019/common/constants.js`）：既定の寸法と動きの時間

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Page layout（非推奨）をトレースした |
