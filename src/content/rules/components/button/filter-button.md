---
title: Filter button
nav: Filter button
lead: しぼり込みの操作を示し、かかっている条件の数を添えられるボタン。
order: 101.5
group: Forms and inputs/Button
updated: 2026-12-03
---

## よい使い方

しぼり込みのボタン（Filter button）は、一覧、ボード、表、検索結果をしぼり込ませる。たいていドロップダウンメニューを開くボタンとして使う。メニューを閉じた後も、しぼり込みがかかっていることが見えなければ、人は結果が足りないと誤解する。だから、条件の数と、選んだ状態で、かかっていることを示し続ける。

### 数は、かかっている条件の数にする

後ろの数（trailing metric）は、いまの絞り込みの見え方を理解する助けになる数にする。たいていは、かかっている条件の数である。数は文字として渡すので、「99+」のような形も使える。——Convention

通知の数や文字など、しぼり込みと関係のないものを数の場所に出さない。——Convention

### しぼり込みのボタンだとわかる言葉にする

アイコンは任意なので、言葉だけでもしぼり込みの操作とわかるようにする。ふつうの動作のボタンと見分けられるラベルにする。「Filter」のようなはっきりした言葉を使う。しぼり込みの帯の中にあることが明らかなら、「Status」のような短い言葉でもよい。「Person」「Select」のようなあいまいな言葉は使わない。——Convention

## 詳細

### 部分

| 部分 | 役割 |
|---|---|
| アイコン（任意） | 前に置き、しぼり込みの操作であることを補う |
| 数（任意） | かかっている条件や選択の数を示す小さな印（[Badge](/design/components/badge/) の形） |
| ラベル | 何でしぼり込むのかを書く。「Filter」「Status」「Assignee」など |
| 下向きの印（任意） | しぼり込みのメニューを開けることを示す |

### ふつうの形と選んだ形を使い分ける

| 形 | 使う場面 |
|---|---|
| ふつう | システムが決めた条件のとき。条件のない見え方、最初から条件のかかった見え方、人が元の条件に戻したとき |
| 選んだ（selected） | 人が条件をかけた、または変えたとき（状態を選んだ、最初からの担当者を外したなど）。条件がかかっている間は、メニューを閉じても選んだ形のままにする |

### 数の出し方

数が 0 のときも 0 と出す。数を出さないときは、数そのものを渡さない。——Convention

大きさは、ふつうの間隔をたいていの場面で使い、狭い場所では詰めた形（compact）にする。選んだ、押せない、読み込み中の各状態は、数の見た目も含めて部品が受け持つ。——Convention

### 数や色だけに頼らない

数や選んだ色だけで、しぼり込みがかかっていることを伝えない。支援技術でも、たとえば「Status、2つの条件がかかっている」のように読まれるようにする。——Convention

### 押せなくしない

条件が選べないことを示すために、押せない状態にしない。押せないボタンはフォーカスが止まらず、キーボードで届かず、理由も伝えない。——Convention

### メニューを開くボタンとして使うとき

ドロップダウンメニューを開くボタンとして使うときは、メニューから渡される性質（trigger props と参照）をそのまま渡す。開いているかどうかとフォーカスが、支援技術に伝わる。——Convention

### ほかの部品との使い分け

メニューの項目の中など、しぼり込みのボタンの外で数を出すときは [Badge](/design/components/badge/) を使う。数の要らない動作には、ふつうの[ボタン](/design/components/button/)を使う。——Convention

## 媒体ごとの違い

### Web・Wiki

いまの媒体では使わない。アプリを作るときに従う。——Draft

### スライド

使わない。

### 印刷する文書

使わない。

## 値

数の印の値。ボタンそのものは[ボタン](/design/components/button/)のふつうの形と同じ役割を使う。——Convention

| 名前 | 値 | 補足 |
|---|---|---|
| `--color-background-accent-gray-subtler` | `#DDDEE1` | 選んでいないときの数の地。文字は `--color-text` `#292A2E` |
| `--color-background-information-subtle` | `#080F214A` | 選んだときの数の地。文字は `--color-text-information-bolder` `#1E1F21` |
| `--color-background-disabled` | `#0515240F` | 押せない・読み込み中の数の地。文字は `--color-text-disabled` `#080F214A` |
| `--radius-2` | 2px | 数の印の角。Atlassian の `radius.xsmall` |
| 数の印の幅 | 最小 24px、左右の内側 4px | Atlassian の `space.300`、`space.050`。tokens.css の `--space-6`、`--space-1` |

Atlassian は、選んだ状態を中立の色で見せる新しい見せ方を、機能フラグの裏で試している。その見せ方では、選んだときの数も中立の色になる。上の表はいまの標準の見せ方である。——Convention

## 根拠と出典

- [Atlassian Design System — Filter button（Usage）](https://atlassian.design/components/button/filter-button/usage)：使う場面、部分、ふつうと選んだ形、数、言葉、アクセシビリティ
- [Atlassian Design System — Filter button（Examples）](https://atlassian.design/components/button/filter-button/examples)：数の出し方、間隔と状態、メニューを開くボタン
- `@atlaskit/button` 25.8.6 のソース（`new-button/variants/filter`）：数の印の色・角・幅

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Filter button をトレースした |
| 2026-12-03 | 青のアクセントをやめたのに合わせ、値の表の選んだときの数の色（青から中立の灰）を書き直した（[Color](/design/foundations/color/) の「アクセントは橙の印だけ」） |
