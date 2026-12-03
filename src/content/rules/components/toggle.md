---
title: Toggle
nav: Toggle
lead: 何かを入れたり切ったりする設定を、その場で切り替える部品。
order: 114
group: Forms and inputs
updated: 2026-12-02
---

## よい使い方

切り替えスイッチ（Toggle）は、押した瞬間に設定が変わる。部屋の電気のスイッチと同じである。押してから「保存」を押す必要があると、どちらで決まったのかがわからなくなる。だから、すぐに効く設定にだけ使う。

### すぐに効く入・切に使う

何かをその場で入れたり切ったりするときに使う（例：資料を誰でも見られるようにする）。本物のスイッチで済む動作なら、切り替えスイッチがいちばん合う。——Convention

### ボタンを押して適用する設定には使わない

切り替えスイッチで、適用のボタンを押させてはいけない。そのため、フォーム（Form）の中では、そのままでは働かない。ボタンを押して適用する設定には、チェックボックス（Checkbox）を使う。——Convention

## 詳細

### ラベルは入・切で変えない

ラベルは、入っていても切れていても同じ言葉にする。ラベルと切り替えスイッチは、プログラムの上でも結び付ける。目に見えるラベルを付けるほうがよい。見えるラベルがないときは、読み上げ用の名前を付ける。——Convention

### 何が起きるかをヒントで伝える

切り替えると何が起きるかは、ヒント（Tooltip）で知らせる。——Convention

### 押せない理由を伝える

押せない状態（disabled）にするときは、なぜ使えないのかを書く。目に見えない文（visually hidden）で、画面読み上げの人にも、使えない選択肢があることを伝えられる。ほかの場所ですでに決めたため、この切り替えが要らなくなったときに使う。——Convention

### 大きさは2つ

切り替えスイッチがたくさん並ぶページでは、ふつうの大きさを使う。特定の動作に目を向けさせたいときだけ、大きいほうを使う。——Convention

### 読み込み中

入・切の状態を取りに行っているとき、または書き換えているときは、読み込み中の状態を見せる。——Convention

### ほかの部品との使い分け

一覧から1つ選ぶならドロップダウンメニュー（Dropdown menu）、見えている選択肢から1つ選ぶならラジオボタン（Radio）、ボタンを押して適用するならチェックボックスを使う。——Convention

## 媒体ごとの違い

### Web・Wiki

いまの媒体では使わない。アプリを作るときに従う。——Draft

### スライド

使わない。

### 印刷する文書

使わない。

## 値

`@atlaskit/toggle` 17.3.7 が使う値。——Convention

| 名前 | 明るいとき | ダーク | 補足 |
|---|---|---|---|
| `--color-background-neutral-bold` | `#292A2E` | `#CECFD2` | 切れているときの地 |
| `--color-background-success-bold` | `#5B7F24` | `#94C748` | 入っているときの地 |
| `--color-icon-inverse` | `#FFFFFF` | `#1F1F21` | つまみとアイコン |
| `--color-background-disabled` | `#0515240F` | `#E3E4F21F` | 押せないときの地 |
| `--color-border-focused` | `#1868DB`・2px | `#8FB8F6`・2px | キーボードで選んだときの枠 |
| 大きさ | 32×16px（ふつう）、40×20px（大） | | Atlassian の `space.400`×`space.200`、`space.500`×`space.250` |

マウスを重ねたときと押したときの地は、切れているとき `#3B3D42`・`#505258`、入っているとき `#4C6B1F`・`#3F5224` になる（明るいとき）。——Convention

## 根拠と出典

- [Atlassian Design System — Toggle（Usage）](https://atlassian.design/components/toggle/usage)：使う場面、アクセシビリティ、フォームでは使わないこと
- [Atlassian Design System — Toggle（Examples）](https://atlassian.design/components/toggle/examples)：大きさ、押せない状態、ヒント、読み込み中、ラベル
- `@atlaskit/toggle` 17.3.7 と `@atlaskit/tokens` 20.15.0：値

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-02 | 初版。Atlassian の Toggle をトレースした |
| 2026-12-03 | Web の地を灰（`#EEEEEE`）にしたのに合わせ、値の表の明るいときの値を tokens.css の新しい値にした（[Color](/design/foundations/color/) の「Web の地は明るい灰」） |
