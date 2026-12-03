---
title: Async creatable select
nav: Async creatable select
lead: 選択肢を外から読み込み、一覧にないものはその場で作れる選択欄。
order: 111.1
group: Forms and inputs/Select
updated: 2026-12-03
---

## よい使い方

外から読み込み、新しく作れる選択欄（Async creatable select）は、[Async select](/design/components/select/async-select/) と [Creatable select](/design/components/select/creatable-select/) を合わせたものである。選択肢が多くて先に全部を渡せず、しかも一覧にないものを足したい場面に使う。そのほかの決まりは[選択欄](/design/components/select/)に従う。

### 選択肢は打った言葉に合わせて読み込む

選択肢は、打った言葉を受け取って結果を返す仕組みで、外から読み込む。読み込み中は欄に読み込み中の印が出る。——Convention

### 一覧にないものはその場で作れる

打った言葉に合う選択肢がないとき、それを新しい選択肢として作れる。作った選択肢を一覧のどこに足すかは、作る側が決める。——Convention

### 読み込み中に「作る」を出すかを決める

読み込み中にも新しい選択肢を作れるようにするかを選べる。この設定で、結果を読み込んでいる間に「新しく作る」の項目を出さないようにできる。Atlassian の例では、初めは作れない状態にしている。——Convention

## 詳細

### 「新しく作る」の項目

「新しく作る」の項目は、既定では一覧の最後に出る。項目の文言は、打った言葉を入れて作る。——Convention

### ラベル

欄の外に、何を選ぶのかを書いたラベルを置く。置き文字（placeholder）で説明しない（[選択欄](/design/components/select/)と同じ）。——Convention

## 媒体ごとの違い

親（[Select](/design/components/select/)）と同じ。

## 値

親（[Select](/design/components/select/)）と同じ役割を使う。

## 根拠と出典

- [Atlassian Design System — Async creatable select（Examples）](https://atlassian.design/components/select/async-creatable-select/examples)：外から読み込む、新しく作る、読み込み中に作れるか
- [Atlassian Design System — Async creatable select（Code）](https://atlassian.design/components/select/async-creatable-select/code)：「新しく作る」の位置と文言、読み込み中に作れるかの設定
- Usage のページはない（/usage は 404）

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Async creatable select をトレースした。Select のページにあった決まりを移した |
