---
title: Radio
nav: Overview
lead: いくつかの選択肢から、1つだけを選ばせる入力の部品。
order: 109
group: Forms and inputs/Radio
updated: 2026-12-03
---

## よい使い方

ラジオボタン（Radio）は、並んだ選択肢から1つだけを選ばせる。ほかを選ぶと、前の選択は外れる。どれを最初に選んでおくかで、人の答えは変わる。だから、並べる順と最初の選択を、安全の側に寄せて決める。

### たいていはまとまり（radio group）で使う

選択肢の一覧を見せるときは、ラジオボタンのまとまり（[Radio group](/design/components/radio/radio-group/)）を使う。1つずつのラジオボタンを使うのは、表の中に並べるなど、縦に積めないときだけにする。——Convention

### 危険な選択肢を最初に選んでおかない

支払い、個人の情報、安全にかかわる選択では、危険な選択肢を最初から選んでおかない。いちばん危険が小さく、変化が小さい選択肢を最初に選んでおく。うっかり同意したまま送るのを防ぐ。——Convention

### 1つを最初に選んでおく

まとまりの中の1つを、最初から選んでおく。いちばん安全で、個人の情報を守る選択肢にする。安全が関係ないときは、いちばん選ばれそうなもの、または便利なものにする。何も選ばない状態が要るときは「なし」の選択肢を足す。——Convention

## 詳細

### 部分と状態

選んだ状態は塗った丸、選んでいない状態は中が空の丸で示す。別の選択肢を押すと、いまの選択が外れる。——Convention

### まとまりの決まりは Radio group に書く

ラジオボタンのまとまりは、いつも縦に積む。矢印キーで選択を変えられ、まとまりごと押せなくすると中の選択肢もすべて押せなくなる。詳しい決まりは [Radio group](/design/components/radio/radio-group/) に書く。——Convention

### 並べる順

筋の通った順に並べる。——Convention

- 選ばれやすいものから、選ばれにくいものへ
- 簡単な操作から、込み入った操作へ
- 危険が小さいものから、大きいものへ

### 避けること

- 五十音順やアルファベット順。言葉によって順が変わるので、翻訳に向かない。——Convention
- 重なる数の範囲（例：0〜20 と 20〜40。20 の人がどちらを選ぶか迷う）。——Convention
- 抜けのある数の範囲（例：20 より下と 20 より上。20 の人の選択肢がない）。——Convention
- 長い一覧。選択肢が多いときは選択欄（Select）を使う。——Convention

すべての選択肢を並べきれないときは「その他」を足す。——Convention

### 押せなくする代わりに、理由を伝える

フォーカスで止まる必要があるラジオボタンは、押せない状態（disabled）にしない。押せるままにして、なぜいま選べないのかを誤りの文で伝える。——Convention

### 必須と誤り

必須のラジオボタンや、選び方が誤っているときは、誤りの文を出す（例：「選択肢を選んでください」）。どう直せばよいかがわかる文にする。——Convention

### ラベル

ラベルは短く、何についての選択かがわかるようにする。——Convention

### ほかの部品との使い分け

いくつでも選べるならチェックボックス（Checkbox）、長い一覧なら選択欄（Select）、入・切を切り替えるなら切り替えスイッチ（Toggle）を使う。——Convention

## 媒体ごとの違い

### Web・Wiki

いまの媒体では使わない。アプリを作るときに従う。——Draft

### スライド

使わない。

### 印刷する文書

使わない。

## 値

`@atlaskit/radio` が使う入力の役割。——Convention

| 役割 | 明るいとき | 補足 |
|---|---|---|
| `--color-border-input` | `#7D818A` | 選んでいない丸の縁 |
| `--color-background-input` | `#FFFFFF` | 丸の地（マウスを重ねると `#F8F8F8`） |
| `--color-background-selected-bold` | `#EF5600` | 選んだ丸（マウスを重ねると `#DD4400`、押すと `#CB3200`） |
| `--color-icon-inverse` | `#FFFFFF` | 選んだ丸の中の点 |
| `--color-icon-danger` | `#C9372C` | 誤りのとき |
| `--color-background-disabled` | `#0515240F` | 押せない丸の地 |
| `--color-border-focused` | `#292A2E`・2px | キーボードで選んだときの枠 |
| 角の丸み | 完全な丸 | `--radius-full` |

## 根拠と出典

- [Atlassian Design System — Radio（Usage）](https://atlassian.design/components/radio/usage)：使う場面、部分、アクセシビリティ、並べる順、避けること
- [Atlassian Design System — Radio（Examples）](https://atlassian.design/components/radio/examples)：表の中で使う場合、誤り、必須
- まとまり（Radio group）の出典は、下のページ（[Radio group](/design/components/radio/radio-group/)）に書く
- [Atlassian Design System — Radio（Upgrade guide）](https://atlassian.design/components/radio/upgrade-guide)：古い `@atlaskit/field-radio-group` から移る手引き（開発用。決まりの違いはない）
- `@atlaskit/radio` 10.2.7 と `@atlaskit/tokens` 20.15.0：値

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-02 | 初版。Atlassian の Radio をトレースした |
| 2026-12-03 | Atlassian と照合し、下のページ（Radio group）の決まり（縦に積む、矢印キー、まとまりごと押せなくする）を足した |
| 2026-12-03 | 下のページ（Radio group）を別のページに分け、ここには要約とリンクを残した |
| 2026-12-03 | Web の地を灰（`#EEEEEE`）にしたのに合わせ、値の表の明るいときの値を tokens.css の新しい値にした（[Color](/design/foundations/color/) の「Web の地は明るい灰」） |
| 2026-12-03 | 青のアクセントをやめたのに合わせ、値の表の選んだ丸の hovered・pressed の値を書き直した（[Color](/design/foundations/color/) の「アクセントは橙の印だけ」） |
