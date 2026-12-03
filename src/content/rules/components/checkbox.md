---
title: Checkbox
nav: Checkbox
lead: いくつかの選択肢から、0個以上を選ばせる入力の部品。
order: 103
group: Forms and inputs
updated: 2026-12-02
---

## よい使い方

チェックボックス（Checkbox）は、選択肢を1つずつ選んだり外したりできる。いくつ選んでもよい。1つしか選べない場面に使うと、選び方を誤解される。だから、選ぶ数で部品を分ける。

### 0個以上を選ぶときに使う

関係のある選択肢の並びから、1つ以上を選ばせるときに使う。また、設定を適用する前に、はっきり同意を取りたいときにも使う。——Convention

### 1つだけ選ぶならほかの部品にする

1つだけ選ばせるならラジオボタン（Radio）を使う。場所を取りたくないならドロップダウンメニュー（Dropdown menu）を使う。その場で入・切を切り替えるなら切り替えスイッチ（Toggle）を使う。——Convention

## 詳細

### 部分

| 部分 | 役割 |
|---|---|
| チェックボックス | 選ぶための印 |
| ラベル | 何を選ぶのかを書く文字 |

### 状態

1つだけのチェックボックスは、選んだ・選んでいないの2つの状態を持つ。まとめて並べるときは、親のチェックボックスに3つめの状態「一部だけ選んだ」（indeterminate）が加わる。子の一部だけが選ばれているとき、親はこの状態になる。親は自分の状態を持たず、子の状態を映すだけである。——Convention

### 必須と誤り

必須のチェックボックスでは、ラベルの見た目を必須のものに変える。必須なのに選ばれていない、または選び方が誤っているときは、誤りの文を出す（例：「選択肢を選んでください」）。——Convention

### 押せなくする代わりに、理由を伝える

フォーカスで止まる必要があるチェックボックスは、押せない状態（disabled）にしない。押せない状態はフォーカスで止まらず、画面読み上げの人に気づかれない。代わりに押せるままにして、なぜいま選べないのかを誤りの文で伝える。ほかの操作を先に済ませる必要があるときだけ、押せない状態を使う。——Convention

### ラベルの書き方

ラベルは短く、何を選ぶのかがわかる言葉にする。ラベルの最後に句読点を付けない。——Convention

## 媒体ごとの違い

### Web・Wiki

いまの媒体では使わない。アプリを作るときに従う。——Draft

### スライド

使わない。選択肢の一覧を見せるときは、ふつうの箇条書きにする。——Draft

### 印刷する文書

使わない。

## 値

`@atlaskit/checkbox` と同じ入力の役割を使う。——Convention

| 役割 | 明るいとき | 補足 |
|---|---|---|
| `--color-border-input` | `#7D818A` | 選んでいない枠 |
| `--color-background-input` | `#FFFFFF` | 選んでいない面 |
| `--color-background-selected-bold` | `#1868DB` | 選んだときの面 |
| `--color-icon-inverse` | `#FFFFFF` | 選んだときの印 |
| `--color-border-danger` | `#E2483D` | 誤りのときの枠 |
| `--color-text-danger` | `#AE2E24` | 必須の印（`*`） |
| `--color-border-focused` | `#1868DB`・2px | キーボードで選んだときの枠 |

## 根拠と出典

- [Atlassian Design System — Checkbox（Usage）](https://atlassian.design/components/checkbox/usage)：使う場面、部分、状態、アクセシビリティ、ラベル
- [Atlassian Design System — Checkbox（Examples）](https://atlassian.design/components/checkbox/examples)：一部だけ選んだ状態、必須、押せない状態
- `@atlaskit/checkbox` と `@atlaskit/tokens` 20.15.0：値

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-02 | 初版。Atlassian の Checkbox をトレースした |
| 2026-12-03 | Web の地を灰（`#EEEEEE`）にしたのに合わせ、値の表の明るいときの値を tokens.css の新しい値にした（[Color](/design/foundations/color/) の「Web の地は明るい灰」） |
