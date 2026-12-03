---
title: Creatable select
nav: Creatable select
lead: 一覧にない選択肢を、その場で新しく作れる選択欄。
order: 111.5
group: Forms and inputs/Select
updated: 2026-12-03
---

## よい使い方

新しく作れる選択欄（Creatable select）は、決まった一覧から選ぶだけでなく、まだない選択肢をその場で作らせる。そのほかの決まりは[選択欄](/design/components/select/)に従う。

### 一覧にないものはその場で作れる

打った言葉に合う選択肢がないとき、それを新しい選択肢として作れる。——Convention

### 作ったものをどこに足すかは作る側が決める

作った選択肢を一覧にどう足すかは、部品が勝手に決めない。作る側が決めて、一覧と選んだ値に入れる。——Convention

## 詳細

### 作っている間は欄を止める

新しい選択肢を作る処理の間は、欄を押せなくし、読み込み中の印を出す。終わったら、作った選択肢を選んだ状態にする。——Convention

### 消すボタンのラベル

選んだものを消せるようにするときは、消すボタンに、何を消すのかがわかるラベルを付ける（例：「市を消す」）。——Convention

### 「新しく作る」の項目

「新しく作る」の項目は、既定では一覧の最後に出る。項目の文言は、打った言葉を入れて作る。——Convention

### 外から読み込みたいとき

選択肢を外から読み込むなら、[Async creatable select](/design/components/select/async-creatable-select/) を使う。——Convention

## 媒体ごとの違い

親（[Select](/design/components/select/)）と同じ。

## 値

親（[Select](/design/components/select/)）と同じ役割を使う。

## 根拠と出典

- [Atlassian Design System — Creatable select（Examples）](https://atlassian.design/components/select/creatable-select/examples)：新しく作る、作る側が足し方を決める、作る間は止める、消すボタンのラベル
- [Atlassian Design System — Creatable select（Code）](https://atlassian.design/components/select/creatable-select/code)：「新しく作る」の位置と文言
- Usage のページはない（/usage は 404）

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Creatable select をトレースした。Select のページにあった決まりを移した |
