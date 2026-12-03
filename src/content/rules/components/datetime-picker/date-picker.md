---
title: Date picker
nav: Date picker
lead: 日付を1つ選ばせる入力の部品。フォームの中でよく使う。
order: 105.1
group: Forms and inputs/Date time picker
updated: 2026-12-03
---

## よい使い方

日付の入力欄（Date picker）は、過去・いま・未来の日付から1つを選ばせる。欄を選ぶとカレンダーが開き、打つこともできる。選ぶのが得意な人と、打つのが得意な人がいる。だから、どちらの入れ方もできるようにする。

### 日付だけを入れるときに使う

日付と時刻を組にするなら[日時の入力欄（Date time picker）](/design/components/datetime-picker/)、時刻だけなら[時刻の入力欄（Time picker）](/design/components/datetime-picker/time-picker/)を使う。——Convention

### 選んでも打ってもよいようにする

カレンダーから選ぶだけでなく、文字でも打てるようにする。特にキーボードを使う人は、打つほうを好む。——Convention

### カレンダーを開くボタンを付ける

欄の横に、カレンダーを開くボタンを付ける。ボタンには、何を開くのかがわかる読み上げ用の名前を付ける。Atlassian は、このボタンを付ける形をこれからの標準にするとしている。——Convention

## 詳細

### 部分

| 部分 | 役割 |
|---|---|
| ラベル | どんな日付を入れるのかを書く。入力欄の上に左寄せで置く |
| 日付の欄 | 選ぶとカレンダー（[Calendar](/design/components/calendar/)）が開く。打つこともできる。選んだ日付は欄に出る。書き方は変えられる |
| カレンダー | すべての日付の一覧。前後の矢印で月を移る。選んだ日は地の色で示す |

### 今日の印

開いたカレンダーでは、今日の日付を太字・下線で示す（Atlassian は青の文字も足す。ルールブックでは文字に色を付けず、黒の太字にする）。——Convention

### ラベルが「日付」でないときは、欄に名前を付ける

欄の名前が「日付」以外なら、欄にもその名前を渡す。支援技術は、それをフォームのラベルと一緒に読み上げる。——Convention

### フォームでは、ラベルと補足の文を付ける

フォーム（[Form](/design/components/form/)）の中で使うときは、欄のラベルと補足の文を付ける。必須の欄では、ほかの欄と同じく必須の印を付ける。——Convention

### 確かめの文は短く

欄を選ぶと、枠が黒のフォーカスの色（`--color-border-focused`）に変わる。入力をその場で確かめるときは、条件に合わないと補足の文が誤りの文に変わり、アイコンも変わる。条件を満たすと、誤りや注意の文は消える。補足の文はできるだけ短くし、込み入った説明は別のタブで開くリンクにする。——Convention

### 選べない日を作っても、打つ日は確かめる

選べない日は、カレンダーで選べなくできる。決め方は3つある。——Convention

- 1日ずつ指定する。
- いちばん早い日といちばん遅い日を決め、その間だけを選べるようにする。
- 曜日などの条件で決める（例：平日だけ選べる）。

ただし、打ち込むことは止められない。だから入力を確かめ、誤りの文を出す（例：「未来の日付を入れてください」）。キーボードの人にも伝わる文にする。——Convention

### 消すボタンはタブで止めない

中身を消すボタンには読み上げ用の名前を付け、タブキーの移動順に入れない。——Convention

### 書き方は地域に合わせる

日付の書き方は、地域の設定（locale）に合わせる。言葉、書き方、打った文字の読み取り方がそれで変わる（例：米国は「2/18/1993」、日本は「1993/2/18」）。——Convention

独自の書き方（例：「2021-06-10」）も指定できる。ただし、できるだけ地域の設定を使う。書き方は、使う人の地域と用途から決める。——Convention

週の始まりの曜日も変えられる。既定は日曜である。——Convention

### ラベル

ラベルは短くし、何についての日付かを書く。——Convention

## 媒体ごとの違い

親（[Date time picker](/design/components/datetime-picker/)）と同じ。

## 値

親（[Date time picker](/design/components/datetime-picker/)）の日付の欄と同じ役割を使う。

## 根拠と出典

- [Atlassian Design System — Date picker（Usage）](https://atlassian.design/components/datetime-picker/date-picker/usage)：使う場面、部分、言葉の書き方、アクセシビリティ、使い分け
- [Atlassian Design System — Date picker（Examples）](https://atlassian.design/components/datetime-picker/date-picker/examples)：今日の印、消すボタン、フォーム、確かめの文、選べない日、地域の設定、週の始まり、書き方

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Date picker をトレースした。Date time picker のページにあった決まりを移した |
| 2026-12-03 | 青のアクセントをやめたのに合わせ、今日・今の印とフォーカスの枠の色（青から黒）を書き直した（[Color](/design/foundations/color/) の「アクセントは橙の印だけ」） |
