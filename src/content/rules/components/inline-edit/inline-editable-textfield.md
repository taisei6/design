---
title: Inline editable text field
nav: Inline editable text field
lead: 1行の文字の欄を、読む表示と編集する表示で、同じページの上で切り替える。
order: 1004.1
group: Text and data display/Inline edit
updated: 2026-12-03
---

## よい使い方

その場で編集できる文字の欄（inline editable text field）は、[その場で編集](/design/components/inline-edit/)のうち、ふつうの文字の入力欄を使う形に、推奨の設定をはじめから入れたもの。その場で編集のほとんどは、ふつうの文字の欄で足りる。だから、まずこの形を使い、自分の入力の部品が要るときだけ、その場で編集を組み立てる。

### ただの文字の欄なら、この形を使う

その場で編集のほとんどは、ふつうの文字の入力欄で足りる。そのときは、推奨の設定が入ったこの形を使う。自分で作った入力の部品を入れたいときだけ、[Inline edit](/design/components/inline-edit/) を組み立てる。そのときは、読む表示と編集する表示を、入力の部品の大きさに合わせる。——Convention

### すでにある中身を少し直すときに使う

文字の欄にすでに中身があり、それを少し直すことがあるときに使う。1つのページに、編集できる項目がいくつも並ぶ場面に向く。——Convention

### 編集が画面の主な目的なら使わない

画面の主な目的が編集であるときは、この形を使わない。[Text area](/design/components/textarea/) などの入力欄を使う。——Convention

## 詳細

### 部分

| 表示 | 部分 | 役割 |
|---|---|---|
| 読む表示 | ラベル（label） | 何を入れる欄かを短く書く。英語なら文の頭だけ大文字 |
| 読む表示 | 文字の欄（text field） | 欄の枠は見せず、ラベルにそろえる。空のときに出す仮の文字は変えてよい |
| 編集する表示 | ラベル | 読む表示と同じ |
| 編集する表示 | 文字の欄 | 列の幅いっぱいに広がる。文字の位置はラベルにそろえたまま |
| 編集する表示 | 操作（controls） | 確定と取り消しのボタン。欄の終わりに置く |

### 振る舞いは、その場で編集と同じ

確定と取り消しのボタン、入力の誤りの知らせなど、[その場で編集](/design/components/inline-edit/)と同じ働きを持つ。——Convention

### 高さを詰めた形がある

上下の内側の余白を減らして、欄の高さを詰められる（compact）。——Convention

### ボタンに読み上げ用の名前を付ける

キーボードで編集する表示に入るためのボタン、確定と取り消しのボタンには、読み上げ用の名前を付ける。編集に入るボタンの名前の後ろに「編集」の語を足すと、支援技術を使う人にボタンの目的が伝わる。——Convention

## 媒体ごとの違い

親（[Inline edit](/design/components/inline-edit/)）と同じ。

## 値

文字、枠、色は、文字の入力欄（[Text field](/design/components/textfield/)）の値に従う。この部品だけの値は決めない。——Convention

## 根拠と出典

- [Atlassian Design System — Inline editable text field（Usage）](https://atlassian.design/components/inline-edit/inline-editable-textfield/usage)：使う場面、部分、よい例・悪い例、振る舞い
- [Atlassian Design System — Inline editable text field（Examples）](https://atlassian.design/components/inline-edit/inline-editable-textfield/examples)：推奨の設定の文字の欄、高さを詰めた形
- [Atlassian Design System — Inline editable text field（Code）](https://atlassian.design/components/inline-edit/inline-editable-textfield/code)：ボタンの読み上げ用の名前

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Inline editable text field をトレースした。Inline edit のページにあった決まりを移した |
