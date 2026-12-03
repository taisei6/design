---
title: Progress tracker
nav: Progress tracker
lead: 何画面にもまたがる作業の段階と、いまどこまで進んだかを示す。
order: 902
group: Status indicators
updated: 2026-12-03
---

## よい使い方

段階の道のり（progress tracker）は、何画面にもまたがる作業を、段階に沿って案内する部品。いまどの段階にいるかを示し、段階を選んで行き来できる。

### 段階は3つ以上、6つまで

段階は3つ以上にする。2つ以下なら、「次へ」のボタンで足りる。6つを超えるなら、作業を簡単にするか、いくつかの作業に分ける。——Convention

### 段階の名前は1〜2語、1行

段階の名前は、その段階の目的がはっきりわかる言葉にする。1行に収め、1〜2語で短く書く。言葉の書き方は [Content](/design/foundations/content/) の決まりに従う。——Convention

### 名前は、段階の中身が変わっても通じるものにする

段階の名前には、細かい中身ではなく、その段階の大きなテーマを書く。たとえば買い物の手続きで、デジタルの品なら配送先は要らないが、支払いはいつも要る。この段階を「あなたの情報」と呼べば、配送先と支払いの画面にも、支払いだけの画面にも使える。——Convention

## 詳細

### 段階の状態は4つ

| 状態 | 見た目 | 押せるか |
|---|---|---|
| いま（current） | 棒の塗りがここまで来ている。名前は主の色の太字 | — |
| 済んだ（visited） | 名前はふつうの濃さの太字 | 押して戻れる（リンク） |
| まだ（unvisited） | 名前は薄く、太字にしない | 押せない |
| 戻れない（disabled） | 名前は淡い灰色の太字 | 押せない |

すべての段階を終えたら、棒を最後まで塗り、すべての段階を済んだ姿にして、終わったことを示す。——Convention

### 部分

| 部分 | 役割 |
|---|---|
| 進みの棒（progress bar） | 塗った横の棒で、進み具合と、作業に要る段階の数を示す |
| 段階の点と名前 | 段階ごとの点と、その下の名前 |

### 段階の間は3段

| 段 | 段階の間 |
|---|---|
| 広い（comfortable） | 40px |
| ふつう（cozy、既定） | 16px |
| 狭い（compact） | 4px |

### ほかの部品との使い分け

1つの画面の中で、いまどこにいるかだけを簡単に示したいときは、[Progress indicator](../progress-indicator/) を使う。——Convention

## 媒体ごとの違い

### Web・Wiki

いまの媒体では使わない。アプリを作るときに従う。

### スライド

使わない。

### 印刷する文書

使わない。

## 値

| 部分 | トークン | 値（明るい / ダーク） | 補足 |
|---|---|---|---|
| 進みの棒、いまと済んだ点 | `--color-background-brand-bold` | `#292A2E` / `#669DF1` | 棒の高さ 8px、端は丸める |
| まだの点 | `--color-background-neutral-bold` | `#292A2E` / `#CECFD2` | Atlassian の `color.background.neutral.bold` |
| 戻れない点 | `--color-background-disabled` | `#0515240F` / `#E3E4F21F` | Atlassian の `color.background.disabled` |
| 点の大きさ | — | 8px の丸 | |
| いまの名前 | `--color-text-brand` | `#292A2E` / `#669DF1` | 太字 |
| 済んだ名前 | `--color-text` | `#292A2E` / `#CECFD2` | 太字。マウスを重ねるとリンクの色と下線 |
| まだの名前 | `--color-text-subtlest` | `#505258` / `#96999E` | |
| 戻れない名前 | `--color-text-disabled` | `#080F214A` / `#E5E9F640` | 太字。Atlassian の `color.text.disabled` |
| 名前の文字 | `font.body` | 400 14px / 20px | `--font-ui` に近い |
| 棒の伸びる時間 | — | 300ms、`cubic-bezier(0.15, 1, 0.3, 1)` | 1段ずつ進むとき |

## 根拠と出典

- [Atlassian Design System — Progress tracker（Usage）](https://atlassian.design/components/progress-tracker/usage)：段階の数、部分、名前の書き方
- [Atlassian Design System — Progress tracker（Examples）](https://atlassian.design/components/progress-tracker/examples)：状態、段階の間、すべて終えた姿
- Atlassian の `@atlaskit/progress-tracker` 11.4.5（`progress-tracker.js`、`internal/*.compiled.css`）：色、大きさ、間、動き
- `@atlaskit/tokens` 20.15.0（`atlassian-light.js`、`atlassian-dark.js`）：色の値

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-02 | 初版。Atlassian の Progress tracker をトレースした |
| 2026-12-03 | Atlassian と照合し、すべての段階を終えた姿と、言葉の書き方の参照を足した |
| 2026-12-03 | Web の地を灰（`#EEEEEE`）にしたのに合わせ、値の表の明るいときの値を tokens.css の新しい値にした（[Color](/design/foundations/color/) の「Web の地は明るい灰」） |
