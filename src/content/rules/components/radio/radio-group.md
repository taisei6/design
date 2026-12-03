---
title: Radio group
nav: Radio group
lead: 選択肢の一覧から、1つだけを選ばせるラジオボタンのまとまり。
order: 109.1
group: Forms and inputs/Radio
updated: 2026-12-03
---

## よい使い方

ラジオボタンのまとまり（Radio group）は、一覧から1つだけを選ばせる（例：曜日を選ぶ）。選択肢を一覧で見せるときは、ふつうこの部品を使う。どれを最初に選んでおくかで、人の答えは変わる。だから、並べる順と最初の選択を、安全の側に寄せて決める。

### いつも縦に積む

まとまりの選択肢は、いつも縦に積む。縦に積めないとき（表の中に並べるなど）は、1つずつの[ラジオボタン（Radio）](/design/components/radio/)を使う。——Convention

### 危険な選択肢を最初に選んでおかない

支払い、個人の情報、安全にかかわる選択では、危険な選択肢を最初から選んでおかない。いちばん危険が小さく、変化が小さい選択肢を最初に選んでおく。うっかり同意したまま送るのを防ぐ。——Convention

### 1つを最初に選んでおく

まとまりの中の1つを、最初から選んでおく。いちばん安全で、個人の情報を守る選択肢にする。安全が関係ないときは、いちばん選ばれそうなもの、または便利なものにする。何も選ばない状態が要るときは「なし」の選択肢を足す。——Convention

## 詳細

### 並べる順

筋の通った順に並べる。——Convention

- 選ばれやすいものから、選ばれにくいものへ
- 簡単な操作から、込み入った操作へ
- 危険が小さいものから、大きいものへ

すべての選択肢を並べきれないときは「その他」を足す。——Convention

### 避けること

- 五十音順やアルファベット順。言葉によって順が変わるので、翻訳に向かない。——Convention
- 重なる数の範囲（例：0〜20 と 20〜40。20 の人がどちらを選ぶか迷う）。——Convention
- 抜けのある数の範囲（例：20 より下と 20 より上。20 の人の選択肢がない）。——Convention
- 長い一覧。選択肢が多いときは選択欄（[Select](/design/components/select/)）を使う。——Convention

### 矢印キーで選択を変える

まとまりにフォーカスがあるときは、矢印キーで選択を変えられる。——Convention

### まとまりごと押せなくする

まとまりを押せない状態にすると、マウスの形で選べないことを示す。まとまりを押せなくすると、中の選択肢の設定より優先され、すべてが押せなくなる。だから、フォームの欄ごと押せなくしながら、1つずつの選択肢を個別に押せなくすることは、既定ではできない。——Convention

### 押せなくする代わりに、理由を伝える

フォーカスで止まる必要があるラジオボタンは、押せない状態（disabled）にしない。押せるままにして、なぜいま選べないのかを誤りの文で伝える。画面読み上げの人にも、選択肢があることと、その理由が届く。——Convention

### 必須と誤り

必須のまとまりや、選び方が誤っているときは、誤りの文を出す（例：「選択肢を選んでください」）。——Convention

### フォームの中で使う

まとまりは、フォーム（[Form](/design/components/form/)）の中で使える。——Convention

### ラベル

ラベルは短く、何についての選択かがわかるようにする。——Convention

### ほかの部品との使い分け

並べ方を変えたいときは1つずつのラジオボタン（[Radio](/design/components/radio/)）、いくつでも選べるならチェックボックス（[Checkbox](/design/components/checkbox/)）、長い一覧なら選択欄（[Select](/design/components/select/)）、入・切を切り替えるなら切り替えスイッチ（[Toggle](/design/components/toggle/)）を使う。——Convention

## 媒体ごとの違い

親（[Radio](/design/components/radio/)）と同じ。

## 値

親（[Radio](/design/components/radio/)）と同じ役割を使う。

## 根拠と出典

- [Atlassian Design System — Radio group（Usage）](https://atlassian.design/components/radio/radio-group/usage)：使う場面、縦に積む、アクセシビリティ、並べる順、避けること、言葉、矢印キー、使い分け
- [Atlassian Design System — Radio group（Examples）](https://atlassian.design/components/radio/radio-group/examples)：フォームの中、まとまりごと押せなくする

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Radio group をトレースした。Radio のページにあった決まりを移した |
