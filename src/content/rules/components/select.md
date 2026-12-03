---
title: Select
nav: Select
lead: 一覧から1つ、または複数を選ばせる入力の部品。
order: 111
group: Forms and inputs
updated: 2026-12-02
---

## よい使い方

選択欄（Select）は、押すと選択肢の一覧が開き、そこから選ぶ。多くの選択肢を場所を取らずに置ける。その代わり、中身は開くまで見えない。だから、ラベルで何を選ぶかを示し、一覧はわかりやすい順に並べる。

### 1つでも複数でも選べる

1つだけを選ぶ形（single select）と、複数を選ぶ形（multi select）がある。フォームか、その場で書き換える欄（Inline edit）の中で使う。——Convention

### 置き文字ではなくラベルを使う

欄の中の置き文字（placeholder）で中身を説明しない。読み上げに向かず、選ぶと消える。ラベルを欄の外に置いて常に見えるようにし、説明が要るときは補足の文を使う。——Convention

### ほかの部品との使い分け

すぐに行う動作の一覧ならドロップダウンメニュー（Dropdown menu）、その場で入・切を切り替えるなら切り替えスイッチ（Toggle）、ボタンを押して適用する選択ならチェックボックス（Checkbox）、選択肢を並べて1つ選ばせるならラジオボタン（Radio）を使う。——Convention

## 詳細

### 部分

| 部分 | 役割 |
|---|---|
| ラベル | どんな情報を選ぶのかを書く。たいてい欄の上に左寄せで置く |
| 入力欄 | 押すと選択肢が開く。選んだものが欄に出る |
| メニュー | 選べる項目の一覧。見出しの下にまとめられる |
| 選んだ項目（複数のとき） | 選んだものを並べる。× で1つずつ外せる |
| 全部消す（複数のとき） | 1つ以上選んだときだけ出る。× ですべて外す |

### 並べ方

いちばん筋の通る順に並べる。よく選ばれる順、または数の順にする。五十音順やアルファベット順は、翻訳に向かないので避ける。選択肢を多くしすぎない。——Convention

### まとまりは控えめに

すべての項目がまとまりに入るときだけ、まとまりを作る。一部だけまとめると、まとまりの名前が無視される。1つだけのまとまりは作らない。まとまりは、多くの人が知っている分類のとき、または同じ名前の項目を見分けるとき（例：アメリカのメイン州のポートランドとオレゴン州のポートランド）にだけ使う。——Convention

### 消すボタンはタブで止めない

中身を消すボタンは、タブキーの移動順に入れない。キーボードの人は Delete キーで消す。欄ごとにタブで止まる場所が増えず、打つ回数も減る。消すボタンはマウスや指で押すためのものである。——Convention

### 見た目は2つ

ふつうの形と、触るか誤りがあるまで透明な控えめの形（subtle）がある。——Convention

### 言葉の書き方

- ラベルは短く、何を選ぶのかがはっきりわかる言葉にする（例：「クラウド」「この端末」を選ぶ欄なら「保存先」）。——Convention
- 選択肢は1行に収める。——Convention
- 選択肢には、よく知られた、はっきりした言葉を使う。——Convention

## 媒体ごとの違い

### Web・Wiki

いまの媒体では使わない。アプリを作るときに従う。——Draft

### スライド

使わない。

### 印刷する文書

使わない。

## 値

開いた一覧は、ほかの UI の上に重なる面と影を組で使う。欄の値は文字の入力欄（Text field）のページを見る。——Convention

| 役割 | 明るいとき | 補足 |
|---|---|---|
| `--elevation-surface-overlay` | `#FFFFFF` | 開いた一覧の面 |
| `--elevation-shadow-overlay` | `0 8px 12px #1E1F2126, 0 0 1px #1E1F214F` | 開いた一覧の影 |
| `--color-background-neutral-subtle-hovered` | `#0515240F` | マウスを重ねた項目 |
| `--color-background-neutral-subtle-pressed` | `#0B120E24` | 押した項目 |
| `--color-border-focused` | `#4688EC` | キーボードで選んだときの枠 |
| 角の丸み | 8px | 一覧。Atlassian の `radius.large`。tokens.css の `--radius-8` |

## 根拠と出典

- [Atlassian Design System — Select（Usage）](https://atlassian.design/components/select/usage)：使う場面、部分、ラベル、消すボタン、まとまり、並べ方、言葉
- [Atlassian Design System — Select（Examples）](https://atlassian.design/components/select/examples)：1つ・複数、まとまり、見た目、消すボタン
- [Atlassian Design System — Elevation](https://atlassian.design/foundations/elevation)：重なる面と影は組で使う
- `@atlaskit/select` と `@atlaskit/tokens` 20.15.0：値

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-02 | 初版。Atlassian の Select をトレースした |
