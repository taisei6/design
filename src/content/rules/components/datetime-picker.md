---
title: Date time picker
nav: Date time picker
lead: 日付と時刻を組にして入力させる部品。フォームの中でよく使う。
order: 105
group: Forms and inputs
updated: 2026-12-02
---

## よい使い方

日時の入力欄（Date time picker）は、日付の欄と時刻の欄を横に並べた部品である。過去・いま・未来の日付と、特定の時刻を選ばせる。選ぶのが得意な人と、打つのが得意な人がいる。だから、どちらの入れ方もできるようにする。

### 選んでも打ってもよいようにする

日付と時刻は、一覧から選ぶだけでなく、文字でも打てるようにする。特にキーボードを使う人は、打つほうを好む。——Convention

### 日付だけ、時刻だけなら別の部品にする

日付だけなら日付の入力欄（Date picker）、時刻だけなら時刻の入力欄（Time picker）を使う。——Convention

## 詳細

### 部分

| 部分 | 役割 |
|---|---|
| ラベル | どんな日時を入れるのかを書く。入力欄の上に左寄せで置く |
| 日付の欄 | 選ぶとカレンダー（Calendar）が開く。打つこともできる。選んだ日付は欄に出る |
| 時刻の欄 | 選ぶと、その日に選べる時刻の一覧が開く。選んだ時刻は欄に出る |
| カレンダー | その月の日付の一覧。前後の矢印で月を移る。選んだ日は地の色で示す |
| 時刻の一覧 | 選べる時刻の一覧。間隔（たとえば30分）は変えられる |

### 開くためのボタンを付ける

日付の欄にはカレンダーを開くボタンを、時刻の欄には時刻の一覧を開くボタンを付ける。ボタンには、何を開くのかがわかる読み上げ用の名前を付ける。打って開く方法も残す。——Convention

### ラベルが「日付」「時刻」でないときは、それぞれに名前を付ける

欄の名前が「日付」「時刻」以外なら、日付の欄と時刻の欄それぞれに名前を渡す。支援技術は、それをフォームのラベルと一緒に読み上げる。——Convention

### 選べない日を作っても、打つ日は確かめる

選べない日は、カレンダーで選べなくできる。ただし、打ち込むことは止められない。だから入力を確かめ、誤りの文を出す（例：「未来の日時を入れてください」）。キーボードの人にも伝わる文にする。——Convention

### 確かめの文は短く

入力をその場で確かめるときは、条件に合わないと補足の文が誤りの文に変わり、アイコンも変わる。条件を満たすと、誤りや注意の文は消える。補足の文はできるだけ短くし、込み入った説明は別のタブで開くリンクにする。——Convention

### 消すボタンはタブで止めない

中身を消すボタンは、タブキーの移動順に入れない。キーボードの人は Delete キーで消し、Ctrl+A で全部選ぶ。消すボタンはマウスや指で押すためのものである。消すボタンにも読み上げ用の名前を付ける。——Convention

### 書き方は地域に合わせる

日付と時刻の書き方は、地域の設定（locale）に合わせる。独自の書き方を決めるより、地域の設定を優先する。週の始まりの曜日も変えられる。ラベルは短くし、何についての日時かを書く。——Convention

## 媒体ごとの違い

### Web・Wiki

いまの媒体では使わない。アプリを作るときに従う。——Draft

### スライド

使わない。

### 印刷する文書

使わない。

## 値

欄の見た目は文字の入力欄（Text field）と同じ入力の役割を使う。開いた一覧は、ほかの UI の上に重なる面にする。——Convention

| 役割 | 明るいとき | 補足 |
|---|---|---|
| `--color-border-input` | `#8C8F97` | 欄の枠 |
| `--color-background-input` | `#FFFFFF` | 欄の面（マウスを重ねると `#F8F8F8`） |
| `--color-border-focused` | `#4688EC` | 選んでいる欄の枠 |
| `--color-border-danger` | `#E2483D` | 誤りのときの枠 |
| `--elevation-surface-overlay` | `#FFFFFF` | 開いた一覧の面 |
| `--elevation-shadow-overlay` | `0 8px 12px #1E1F2126, 0 0 1px #1E1F214F` | 開いた一覧の影 |
| 角の丸み | 6px（欄）、8px（一覧） | Atlassian の `radius.medium`、`radius.large`。tokens.css の `--radius-6`、`--radius-8` |

## 根拠と出典

- [Atlassian Design System — Date time picker（Usage）](https://atlassian.design/components/datetime-picker/usage)：部分、アクセシビリティ、ラベル、地域の設定
- [Atlassian Design System — Date time picker（Examples）](https://atlassian.design/components/datetime-picker/examples)：確かめの文、選べない日、消すボタン、書き方
- [Atlassian Design System — Elevation](https://atlassian.design/foundations/elevation)：重なる面と影は組で使う
- `@atlaskit/datetime-picker` と `@atlaskit/tokens` 20.15.0：値

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-02 | 初版。Atlassian の Date time picker をトレースした |
