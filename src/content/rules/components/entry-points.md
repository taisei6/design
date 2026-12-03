---
title: Entry points
nav: Entry points
lead: 画面の一部とそのデータを、使う人が要るときに読み込むための部品。Atlassian の社内だけで使う。
order: 1204
group: Libraries
updated: 2026-12-03
---

Atlassian では社内だけで使える部品だ。そのうえで、決まりを写す。——Convention

## よい使い方

入り口（entry point）は、画面の一部（ダイアログ、ポップアップなど）とそのデータを、使う人が要るときに読み込む仕組みだ。めったに使わない操作のコードとデータを、最初の表示から外せる。開く操作と部品の振る舞いは、いつもと同じに保つ。

### 本当に後から読み込む画面にだけ使う

入り口は、中身が本当に後から読み込まれ、読み込み中と失敗の状態が体験の一部になる画面に使う。まず元の部品の決まりを読み、作りたい画面に合う開き口（trigger）を選ぶ。——Convention

### 元の部品の決まりは、そのまま守る

非同期の開き口を足す前に、元の部品（[Modal dialog](/design/components/modal-dialog/)、[Popup](/design/components/popup/)、[Dropdown menu](/design/components/dropdown-menu/)）の決まりを読む。操作、言葉、アクセシビリティの決まりは、中身を読み込んだ後も変わらない。——Convention

### 先読みは、使う人の操作ではない

入り口は、開き口にフォーカスが来たときなどに、先に読み込みを始める（先読み）。先読みは使う人の操作ではない。先読みで、変更を確定したり、メニューの項目を選んだり、画面を開いたりしない。先読みが終わったことを、開いた・決めたことの証にしない。——Convention

### 読み込み中も、閉じられるようにする

読み込みの間も、開き口は使えるままにする。使う人は、部品のふだんの閉じ方（閉じるボタン、Escape、外を押す）で、読み込み中の画面から出られるようにする。読み込みが終わるのを待たせない。——Convention

## 詳細

### 部品

| 部品 | 内容 |
|---|---|
| Modal trigger | ダイアログを開く。ボタン、アイコンのボタン、ドロップダウンの項目、全画面の形がある |
| Modal context provider | Modal trigger に要る。アプリのいちばん上に1つだけ置く |
| Popup trigger | ポップアップを開く |
| Dropdown menu trigger | ドロップダウンメニューを開く |

——Convention

### 読み込み中と失敗の画面

- 読み込み中の中身と、失敗したときの中身は、別に用意する。どちらも、部品で使える操作とははっきり分ける。——Convention
- 読み込み中の画面には、何を読み込んでいるかを書く。ダイアログなら、読み込み中も、読み込んだ後と同じ題名を出し、同じ作業の中だとわかるようにする。——Convention
- 失敗したときは、何が失敗したかと、次にできることを、使う人の言葉で書く。技術的なエラーの文は出さない。——Convention
- やり直し（retry）は、新しく読み込みを始め、本当に直る見込みがあるときだけ出す。——Convention

### 開き口とのつなぎ

開き口の部品が渡す属性（`ref` を含む）を、操作するボタンにすべて付ける。そうすると、開く操作、先読み、開いている状態がボタンとつながる。ボタンには、わかりやすいラベルを付ける。ダイアログを開くボタンには `aria-haspopup="dialog"` を付け、閉じた後に戻れるよう残しておく。——Convention

### 言葉はすべて翻訳する

開き口のラベル、画面の名前、読み込み中、失敗、読み込んだ中身の文字は、すべてアプリの翻訳の仕組みで、使う人の言語にする。自作の読み込み中や失敗の画面の文字も翻訳する。ページや入れ物の `lang` を、出す言語に合わせる。ポップアップは置かれた場所（DOM の位置）から言語を受け継ぐので、開き口にだけ言語を付けても効かないことがある。——Convention

### ほかのチームの部品

入り口の仕組みには、ほかのチームが持つ部品や道具もある。それらはこの決まりの外にある。使う前に、そのチームの資料を確かめる。——Convention

## 媒体ごとの違い

### Web・Wiki

使わない。アプリを作るときに従う。——Draft

### スライド

使わない。

### 印刷する文書

使わない。

## 値

新しい値はない。

## 根拠と出典

- [Atlassian Design System — Entry points（About）](https://atlassian.design/components/entry-points/about)：目的、使う場面、部品、共通の決まり
- [Atlassian Design System — Modal trigger（Usage）](https://atlassian.design/components/entry-points/modal-trigger/usage)：題名、開き口、閉じられる、失敗、翻訳
- [Atlassian Design System — Popup trigger（Usage）](https://atlassian.design/components/entry-points/popup-trigger/usage)：開き口、名前、閉じられる、失敗、やり直し、言語

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Entry points をトレースした |
