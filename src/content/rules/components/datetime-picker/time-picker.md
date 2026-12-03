---
title: Time picker
nav: Time picker
lead: 時刻を1つ選ばせる入力の部品。フォームの中でよく使う。
order: 105.2
group: Forms and inputs/Date time picker
updated: 2026-12-03
---

## よい使い方

時刻の入力欄（Time picker）は、決まった時刻から1つを選ばせる。欄を選ぶと時刻の一覧が開き、打つこともできる。選ぶのが得意な人と、打つのが得意な人がいる。だから、どちらの入れ方もできるようにする。

### 時刻だけを入れるときに使う

日付と時刻を組にするなら[日時の入力欄（Date time picker）](/design/components/datetime-picker/)、日付だけなら[日付の入力欄（Date picker）](/design/components/datetime-picker/date-picker/)を使う。——Convention

### 選んでも打ってもよいようにする

一覧から選ぶだけでなく、文字でも打てるようにする。特にキーボードを使う人は、打つほうを好む。——Convention

### 時計のボタンを付ける

欄の横に、時刻の一覧を開く時計のボタンを付ける。ボタンには、何を開くのかが場面からわかる読み上げ用の名前を付ける。——Convention

時計のボタンを付けると、キーボードで欄に来ただけでは一覧が開かない。人は時計のボタンを押すか、打ち始めて、合う時刻の候補を出す。打って開く方法は残る。——Convention

## 詳細

### 部分

| 部分 | 役割 |
|---|---|
| ラベル | どんな時刻を入れるのかを書く。入力欄の上に左寄せで置く |
| 時刻の欄 | 選ぶと、その日に選べる時刻の一覧が開く。選んだ時刻は欄に出る。書き方は変えられる |
| 時刻の一覧 | 選べる時刻の一覧。間隔（たとえば30分）は変えられる |

### 今の時刻の印

開いた一覧では、今の時刻を太字・下線で示す（Atlassian は青の文字も足す。ルールブックでは文字に色を付けず、黒の太字にする）。——Convention

### ラベルが「時刻」でないときは、欄に名前を付ける

欄の名前が「時刻」以外なら、欄にもその名前を渡す。支援技術は、それをフォームのラベルと一緒に読み上げる。——Convention

### フォームでは、ラベルと補足の文を付ける

フォーム（[Form](/design/components/form/)）の中で使うときは、欄のラベルと補足の文を付ける。必須の欄では、ほかの欄と同じく必須の印を付ける。——Convention

### 確かめの文は短く

欄を選ぶと、枠が黒のフォーカスの色（`--color-border-focused`）に変わる。入力をその場で確かめるときは、条件に合わないと補足の文が誤りの文に変わり、アイコンも変わる。条件を満たすと、誤りや注意の文は消える。補足の文はできるだけ短くし、込み入った説明は別のタブで開くリンクにする。——Convention

### 選べない時刻を作ったら、確かめの文を出す

選べない時刻があるときは、入力を確かめ、誤りの文を出す（例：「未来の時刻を入れてください」）。キーボードの人にも伝わる文にする。——Convention

### 消すボタンはタブで止めない

中身を消すボタンには読み上げ用の名前を付け、タブキーの移動順に入れない。——Convention

### 書き換えられる時刻

時刻の欄は、キーボードで直接書き換えられるようにもできる。——Convention

### 書き方は地域に合わせる

時刻の書き方は、地域の設定（locale）に合わせる（例：英語は「1:00 PM」、韓国語は「오후 1:00」）。独自の書き方も指定できる。ただし、できるだけ地域の設定を使う。書き方は、使う人の地域と用途から決める。——Convention

### ラベル

ラベルは短くし、何についての時刻かを書く。——Convention

## 媒体ごとの違い

親（[Date time picker](/design/components/datetime-picker/)）と同じ。

## 値

親（[Date time picker](/design/components/datetime-picker/)）の時刻の欄と同じ役割を使う。

## 根拠と出典

- [Atlassian Design System — Time picker（Usage）](https://atlassian.design/components/datetime-picker/time-picker/usage)：使う場面、部分、言葉の書き方、アクセシビリティ、使い分け
- [Atlassian Design System — Time picker（Examples）](https://atlassian.design/components/datetime-picker/time-picker/examples)：今の時刻の印、消すボタン、時計のボタン、フォーム、確かめの文、地域の設定、書き方、書き換えられる時刻

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Time picker をトレースした。Date time picker のページにあった決まりを移した |
| 2026-12-03 | 青のアクセントをやめたのに合わせ、今日・今の印とフォーカスの枠の色（青から黒）を書き直した（[Color](/design/foundations/color/) の「アクセントは橙の印だけ」） |
