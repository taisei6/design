---
title: Text field
nav: Text field
lead: 1行の文字を入れたり、書き直したりさせる入力の部品。
order: 113
group: Forms and inputs
updated: 2026-12-02
---

## よい使い方

文字の入力欄（Text field）は、名前、URL、メールアドレス、住所、検索の言葉など、1行の文字を入れる欄である。たいていフォーム（Form）の中にあるが、ダイアログ、検索、カードの中にも置く。何を入れる欄かが、打つ前も打った後も見えていることが大事である。

### すべての欄に、目に見えるラベルを付ける

ラベルは欄のすぐ上に左寄せで置き、どんな情報を入れるのかを書く。フォームのラベルの部品を使わないときは、プログラムの上でもラベルと欄を結び付ける。——Convention

### 置き文字を使わない

置き文字（placeholder）は使わない。大事な情報は、ラベルか欄の下の補足の文に書く。例外は検索欄で、検索のアイコンと読み上げ用の名前があるときだけ使ってよい。——Convention

### 欄の中に押せるものを入れない

欄の前後にアイコンなどを置けるが、押せるもの（ボタンなど）は入れない。フォーカスの移り方がおかしくなる。——Convention

## 詳細

### 部分

| 部分 | 役割 |
|---|---|
| ラベル | どんな情報を入れるのかを書く。欄のすぐ上に左寄せで置く |
| 入力の場所 | 文字を打つところ |
| 補足の文（任意） | 欄についての追加の情報や、受け付ける形を書く（例：「8文字以上」） |

### 見た目は3つ

場面で選ぶ。——Convention

| 見た目 | 使う場面 |
|---|---|
| ふつう | 多くの場面 |
| 検索 | 検索欄。検索のアイコンを前に置き、読み上げ用の名前を付ける |
| 控えめ（subtle） | 触るか誤りがあるまで透明 |

### フォーカスと誤りは縁で示す

選ぶと、欄の縁が黒（`--color-border-focused`）に変わり、内側にもう 1px の黒が足される（Atlassian は青）。誤りのときは、縁が赤に変わり、同じく内側に 1px の赤が足される。フォーカスの外側の枠（Focus ring）は付けない。——Convention

### 確かめの文

確かめの文は短くする。込み入った説明は、別のタブで開くリンクにする。自分で確かめを書くときは、次のようにして誤りを読み上げさせる。——Convention

- 欄からフォーカスが離れたときに確かめる。
- 誤りの文を入れる箱に、ふだんから `aria-live="polite"` を付けておく。
- 欄からフォーカスが離れたら、その箱に `aria-relevant="all"` と `aria-atomic="false"` を足し、欄に戻ったら外す。
- 誤りの文の中身を書き換えて、読み上げを起こす。

こうすると、Chrome は欄を離れたときに、Safari は欄を離れたときと、その後のキー入力のたびに読み上げる。——Convention

### 文字数の表示

文字数に上限・下限があるときは、文字数の表示を付ける。打つたびに、使った数と残りの数を知らせる。——Convention

### 言葉の書き方

- 例や形のヒントは補足の文に書く。打った後も見えるようにするため。本当に要るときだけ使い、多用しない。——Convention
- ラベルは短くする。——Convention

## 媒体ごとの違い

### Web・Wiki

いまの媒体では、Wiki の検索欄だけが当てはまる。検索のアイコンと読み上げ用の名前があれば、置き文字を使ってよい（上の例外）。そのほかの決まりは、アプリを作るときに従う。——Draft

### スライド

使わない。

### 印刷する文書

使わない。

## 値

`@atlaskit/textfield` 11.0.1 が使う値。複数行の入力欄（Text area）と日時の入力欄（Date time picker）も同じ役割を使う。——Convention

| 役割 | 明るいとき | ダーク | 補足 |
|---|---|---|---|
| `--color-border-input` | `#7D818A` | `#7E8188` | 欄の縁 |
| `--color-background-input` | `#FFFFFF` | `#242528` | 欄の地 |
| `--color-background-input-hovered` | `#F8F8F8` | `#2B2C2F` | マウスを重ねたとき |
| `--color-background-input-pressed` | `#FFFFFF` | `#242528` | 押したとき・打っているとき |
| `--color-border-focused` | `#292A2E` | `#8FB8F6` | 選んだときの縁と、内側の 1px |
| `--color-border-danger` | `#E2483D` | `#F15B50` | 誤りのときの縁と、内側の 1px |
| `--color-text-subtlest` | `#505258` | `#96999E` | 置き文字（検索欄だけ） |
| `--color-background-disabled` | `#0515240F` | `#E3E4F21F` | 押せない欄の地 |
| `--color-text-disabled` | `#080F214A` | `#E5E9F640` | 押せない欄の文字 |
| 縁の太さ | 1px | 1px | `--border-width` |
| 角の丸み | 6px | 6px | Atlassian の `radius.medium`。tokens.css の `--radius-6` |

## 根拠と出典

- [Atlassian Design System — Text field（Usage）](https://atlassian.design/components/textfield/usage)：使う場面、部分、ラベル、置き文字、押せるものを入れない、誤りの読み上げ、言葉
- [Atlassian Design System — Text field（Examples）](https://atlassian.design/components/textfield/examples)：確かめ、見た目、前後の要素
- `@atlaskit/textfield` 11.0.1 と `@atlaskit/tokens` 20.15.0：値

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-02 | 初版。Atlassian の Text field をトレースした |
| 2026-12-03 | Web の地を灰（`#EEEEEE`）にしたのに合わせ、値の表の明るいときの値を tokens.css の新しい値にした（[Color](/design/foundations/color/) の「Web の地は明るい灰」） |
| 2026-12-03 | 青のアクセントをやめたのに合わせ、フォーカスの縁の色（青から黒）を書き直した（[Color](/design/foundations/color/) の「アクセントは橙の印だけ」） |
