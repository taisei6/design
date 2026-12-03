---
title: Calendar
nav: Calendar
lead: 1か月分の日付を表の形で見せ、その中から日付を選ばせる部品。
order: 102
group: Forms and inputs
updated: 2026-12-02
---

## よい使い方

カレンダー（Calendar）は、1か月の日付を並べて見せる。見て選ぶのには向くが、文字で打ちたい人には遠回りになる。だから、日付を入力させるだけなら、カレンダー単体ではなく日付の入力欄を使う。

### たいていは日付の入力欄を使う

日付を入れさせるときは、日付の入力欄（Date picker）か日時の入力欄（Date time picker）を使う。これらは文字でも入力でき、入力の誤りを知らせる手段も多い。——Convention

### 1か月の並びを見せたいときに使う

カレンダーを直接置くのは、月の中での日付の並びを目で見せる必要があるときだけにする。見せるだけにも、選ばせるにも使える。——Convention

## 詳細

### 選べない日は、理由を前の文で書く

選べない日を作れる。個別の日、ある日より前か後ろ（最小・最大）、条件（曜日など）で指定する。選べない日を作るときは、なぜ選べないのかをカレンダーの前の文で書く。たとえば「予約の空きがある日だけ選べる」と書く。——Convention

最小と最大の日は、その日自体は選べる。その外側の日だけが選べなくなる。——Convention

### 矢印キーで全体を動ける

キーボードでは、矢印キーで月全体を動ける。選べない日も矢印キーで通るが、選ぶことはできない。——Convention

### 読み上げでは表として伝わる

支援技術は、カレンダーを表として読み上げる。日付にフォーカスが来ると、年・月・日をそろえて読み上げる。読む順と言い回しは、地域の設定で変わる。——Convention

### 地域の形式に合わせる

地域の設定（locale）を正しく決める。言葉、日付の書き方、週の始まりの曜日がそれに合わせて変わる。週の始まりは、別に指定し直すこともできる。——Convention

## 媒体ごとの違い

### Web・Wiki

いまの媒体では使わない。アプリを作るときに従う。——Draft

### スライド

使わない。

### 印刷する文書

使わない。

## 値

`@atlaskit/calendar` が使っている色の役割。今日の日付は、太字・下線で示す（Atlassian は青の文字も足す。ルールブックでは文字に色を付けず、黒の太字にする）。そのほかの部分への当て方は、アプリを作るときに確かめる。——Convention

選んだ日は、Atlassian では濃い青の地（`selected.bold`）に白の文字にする。ルールブックでは、橙の地に白の文字だと 3.5:1 で文字に要る 4.5:1 に届かないので、主ボタンと同じ黒の地（`--color-background-brand-bold`）に白の文字（`--color-text-inverse`、14:1）にする。橙は使わない。——Draft

| 役割 | 明るいとき | 補足 |
|---|---|---|
| `--color-background-brand-bold` | `#292A2E` | 選んだ日の地。`-hovered` `#1E1F21`、`-pressed` `#000000` も使う。Atlassian は `selected.bold`（青） |
| `--color-background-selected-hovered` | `#0B120E24` | |
| `--color-text` | `#292A2E` | |
| `--color-text-subtle` | `#505258` | |
| `--color-text-subtlest` | `#505258` | |
| `--color-text-inverse` | `#FFFFFF` | |
| `--color-text-selected` | `#292A2E` | |
| `--color-text-disabled` | `#080F214A` | |
| `--color-border-focused` | `#292A2E`・2px | キーボードで選んだ日の枠 |

## 根拠と出典

- [Atlassian Design System — Calendar（Usage）](https://atlassian.design/components/calendar/usage)：日付の入力欄を優先すること、選べない日、キーボード、読み上げ、地域の設定
- [Atlassian Design System — Calendar（Examples）](https://atlassian.design/components/calendar/examples)：最小・最大の日の扱い、週の始まり
- `@atlaskit/calendar` と `@atlaskit/tokens` 20.15.0：値

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-02 | 初版。Atlassian の Calendar をトレースした |
| 2026-12-03 | Web の地を灰（`#EEEEEE`）にしたのに合わせ、値の表の明るいときの値を tokens.css の新しい値にした（[Color](/design/foundations/color/) の「Web の地は明るい灰」） |
| 2026-12-03 | 文字の濃さを 2 段にしたのに合わせ、`--color-text-subtle` の明るいときの値を `#505258` にした（[Color](/design/foundations/color/) の「文字の濃さは 2 段」） |
| 2026-12-03 | 青のアクセントをやめたのに合わせ、今日の日付の印（青の文字から黒の太字）と、選んだ日の hovered・pressed の値を書き直した（[Color](/design/foundations/color/) の「アクセントは橙の印だけ」） |
| 2026-12-03 | 選んだ日の地を、橙では白の文字が 4.5:1 に届かないので、黒（`--color-background-brand-bold`）にした |
