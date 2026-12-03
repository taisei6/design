---
title: Side navigation
nav: Side navigation
lead: アプリの中の、ある区切りの中を移るための左のナビ。Atlassian では非推奨。
order: 1406
group: Deprecated
updated: 2026-12-03
---

Atlassian では非推奨。代わりは [Navigation system](/design/components/navigation-system/) の左ナビ（side nav）と、その項目（side nav items）。新しく作るときは使わない。——Convention

## よい使い方

左のナビ（side navigation）は、アプリの中のある区切りの中を移るためのナビである。たとえば Confluence のスペースの中のトピック、Jira のプロジェクトの中の作業へ移る。いまは Navigation system の左ナビがこの役目を継いでいる。

### 枠組みと一緒に使う

左のナビは、ページの枠組み（[Page layout](/design/components/page-layout/)）の左の帯に入れて使う。そうすると、アクセシビリティと変更の機能が、はじめから手に入る。——Convention

### 入れ子は少なくする

ナビの段の入れ子は、できるだけ少なくする。入れ子にするなら、上の段へ戻るボタンを必ず置く。——Convention

### ナビには、位置ではなく中身の名前を付ける

- 枠組みの中のナビには、1つずつ別の名前を付ける。同じナビを別の場所にも出すときは、同じ名前にする。——Convention
- 名前は意味のある言葉にし、位置の言葉にしない。たとえば「左のナビ」ではなく「いまのプロジェクト」とする。——Convention
- 名前に「ナビ」という言葉を入れない。`nav` の役割から、支援技術がナビであることをすでに伝えている。——Convention

## 詳細

### 部品の構成

- **入れ物（container）**：親の要素の高さと幅をすべて使う。だから、高さと幅を決めた要素の中に置く。最小の幅は 240px。——Convention
- **頭と足（header、footer）**：ナビの上と下に置く。頭には、いまの作業場所の名前などを置く。足には、補いの言葉やリンクを置く。——Convention
- **中身（content）**：ナビの項目を入れる。入れ子の画面に移るナビには、入れ子に対応した入れ物を使う。——Convention
- **区切り（section）**：項目をまとまりに分ける。区切りに題名を付けると、スクリーンリーダーなどにも、まとまりとして伝わる。項目のまわりの余白をそろえるため、項目は必ず区切りの中に置く。——Convention

### 項目の種類

| 種類 | 使う場面 |
|---|---|
| 戻る項目（go back item） | 入れ子のナビで、上の段へ戻る |
| リンクの項目（link item） | ブラウザーの移動で、別のページへ移る |
| 独自の項目（custom item） | アプリの経路の仕組み（router）のリンクを使う |
| ボタンの項目（button item） | 別のページへ移るのではなく、何かの動作をする |

ページへ移るならリンク、動作ならボタンにする。——Convention

### 読み込み中

ナビの中身の一部を、後から読み込むことがある。そのときは次のことを守る。——Convention

- 骨組み（[Skeleton](/design/components/skeleton/)）は、読み込んだ後の形がはっきりわかるときだけ使う。左のナビに出る項目の多くは、骨組みにしてよい。
- 骨組みから読み込んだ項目に替わるとき、画面が跳ねないようにする。項目に合った骨組みを使い、数 px の大きさの違いにも気をつける。中身が読み込まれても動かない、落ち着いた画面にする。
- 読み込みに時間をかけない。利用者がマウスを重ねてメニューを見そうだと読めたら、できるだけ早くデータを読み込んでおく。
- 中身は、すべて同時に出す。1つずつ出しても、人の目にはその違いがわからず、かえって遅く感じる。

## 媒体ごとの違い

### Web・Wiki

使わない。Atlassian で非推奨のため。このルールブックの左ナビと Wiki のファイル一覧は [Navigation system](/design/components/navigation-system/) に従う。——Draft

### スライド

使わない。

### 印刷する文書

使わない。

## 値

| 役割 | 値 | 補足 |
|---|---|---|
| 入れ物の最小の幅 | 240px | tokens.css には置かない（非推奨の部品だけの値）。後継の左ナビも最小 240px |

## 根拠と出典

- [Atlassian Design System — Side navigation（Usage）](https://atlassian.design/components/side-navigation/usage)：非推奨と後継、使う場面、アクセシビリティ、読み込み中
- [Atlassian Design System — Side navigation（Examples）](https://atlassian.design/components/side-navigation/examples)：部品の構成、項目の種類、最小の幅

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Side navigation（非推奨）をトレースした |
