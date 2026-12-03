---
title: Async select
nav: Async select
lead: 選択肢を、打った言葉に合わせて外から読み込む選択欄。
order: 111.2
group: Forms and inputs/Select
updated: 2026-12-03
---

## よい使い方

外から読み込む選択欄（Async select）は、選択肢を外のデータから読み込む。選択肢が多くて先に全部を渡せないときに使う。そのほかの決まりは[選択欄](/design/components/select/)に従う。

### 選択肢は打った言葉に合わせて読み込む

選択肢は、打った言葉を受け取って結果を返す仕組みで、外から読み込む。結果は、あとで届くもの（Promise）でも、呼び返し（callback）で返すものでもよい。——Convention

### 読み込み中は印を出す

選択肢を読み込んでいる間は、欄の右に読み込み中の印を出す。読み込み中に出す文言も決められる。——Convention

## 詳細

### 打つ前に出す選択肢

打ち始める前に見せる選択肢を決められる。何も打っていない状態の結果を、先に読み込んで出すこともできる。——Convention

### 読み込んだ結果をためる

読み込んだ結果をためて、同じ言葉で何度も読み込まないようにできる。——Convention

### ラベル

欄の外に、何を選ぶのかを書いたラベルを置く（例：「住んでいる市は？」）。置き文字で説明しない（[選択欄](/design/components/select/)と同じ）。——Convention

### 新しく作りたいとき

一覧にないものも作らせたいときは、[Async creatable select](/design/components/select/async-creatable-select/) を使う。——Convention

## 媒体ごとの違い

親（[Select](/design/components/select/)）と同じ。

## 値

親（[Select](/design/components/select/)）と同じ役割を使う。

## 根拠と出典

- [Atlassian Design System — Async select（Examples）](https://atlassian.design/components/select/async-select/examples)：外から読み込む仕組み、ラベル
- [Atlassian Design System — Async select（Code）](https://atlassian.design/components/select/async-select/code)：打つ前に出す選択肢、結果をためる、読み込み中の文言
- Usage のページはない（/usage は 404）

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Async select をトレースした。Select のページにあった決まりを移した |
