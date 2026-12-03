---
title: Popup select
nav: Popup select
lead: ボタンから選択肢の一覧を開き、しぼり込みながら選ばせる選択欄。
order: 111.6
group: Forms and inputs/Select
updated: 2026-12-03
---

## よい使い方

ポップアップの選択欄（Popup select）は、欄の代わりにボタンを置き、押すと検索欄の付いた一覧が開く。開くボタンを置く場所が狭いときに使う。そのほかの決まりは[選択欄](/design/components/select/)に従う。

### 開くボタンの場所が狭いときに使う

選択肢の一覧をしぼり込みながら選ばせたいが、開くボタンを置く場所が限られているときに使う。開くボタンには[ボタン](/design/components/button/)を使い、右に下向きの山形の印を付ける。——Convention

### 選択肢が少なければ検索欄を出さない

選択肢の数が決めた数を超えたときだけ、検索欄を出す。既定は5つである。選択肢が少ない一覧では、この数を上げて検索欄を隠す。検索欄をまったく出さないこともできる。——Convention

### 複数を選ぶならチェックボックスで見せる

複数を選ばせるときは、選択肢をチェックボックスで見せる。このとき、選ぶたびに一覧を閉じず、選んだ項目も一覧に残す。開いている間は、開くボタンを押した状態に見せる。——Convention

## 詳細

### ラベル

欄が画面に見えないので、支援技術のための名前（ラベル）を付ける（例：「作業の種類でしぼり込む」）。——Convention

### 開く位置

一覧は、開くボタンに対してどこに開くかを決められる（例：右に開く）。——Convention

### ダイアログやドロワーの中

[Modal dialog](/design/components/modal-dialog/) や [Drawer](/design/components/drawer/) の中に置くと、重なりの扱いがまだ整っていない。当座の手として、表示位置を決める仕組み（[Popper](/design/components/popper/)）の、ずらす量（offset）とはみ出し防止（preventOverflow）の設定を調整し、見える位置に収める。——Convention

### 置く層

一覧は、既定ではページの最後の層（[Portal](/design/components/portal/)）に描く。開くボタンのすぐ後ろに描くこともできる。——Convention

### 足もと

一覧の下に、足もとの中身を置ける。——Convention

## 媒体ごとの違い

親（[Select](/design/components/select/)）と同じ。

## 値

親（[Select](/design/components/select/)）と同じ役割を使う。開くボタンの値は[ボタン](/design/components/button/)のページを見る。

## 根拠と出典

- [Atlassian Design System — Popup select（Examples）](https://atlassian.design/components/select/popup-select/examples)：使う場面、検索欄を隠す、チェックボックスで複数、開く位置、重なり、置く層
- [Atlassian Design System — Popup select（Code）](https://atlassian.design/components/select/popup-select/code)：検索欄を出す数（既定5）、支援技術のための名前、足もと
- Usage のページはない（/usage は 404）

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Popup select をトレースした。Select のページにあった決まりを移した |
