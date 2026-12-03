---
title: Button group
nav: Button group
lead: よく使う、関係の深い動作のボタンを並べたまとまり。
order: 101.6
group: Forms and inputs/Button
updated: 2026-12-03
---

## よい使い方

ボタンのまとまり（Button group）は、よく行う、関係の深い動作をまとめて見せる。並んだボタンは、同じ仲間として読まれる。だから、関係が近いボタンだけをまとめ、見た目の種類をそろえる。

### 関係の深いボタンだけをまとめる

複数のボタンの関係が近いときに使う。Jira の作業の画面や、Confluence のページを編集するときの上部などに置く。たいていページの上のほうで使う。——Convention

### 使い方と大事さで組み分ける

ボタンを、使われ方と大事さで、筋の通った組に分ける。まとまりの主な動作は、主ボタン（primary）にしてよい。——Convention

### ボタンの種類を混ぜない

1つのまとまりの中では、ボタンの種類（見た目）を1つに決め、混ぜない。——Convention

## 詳細

### 押せなくしない

押せないボタンはできるだけ避ける。押せないボタンにヒント（[Tooltip](/design/components/tooltip/)）を付けない。支援技術で使えないため。——Convention

### ラベルの書き方

ボタンのラベルは、押すと何が起きるかがわかるくらい、短くはっきり書く。そのほかは[ボタン](/design/components/button/)のラベルの書き方に従う。——Convention

### 置く場所

ボタンのまとまりは、フォーム（[Form](/design/components/form/)）やダイアログ（[Modal dialog](/design/components/modal-dialog/)）の足もとでもよく使う（例：「送る」「やめる」）。寄せ方は[ボタン](/design/components/button/)の決まりに従う。——Convention

## 媒体ごとの違い

### Web・Wiki

いまの媒体では使わない。アプリを作るときに従う。——Draft

### スライド

使わない。

### 印刷する文書

使わない。

## 値

| 名前 | 値 | 補足 |
|---|---|---|
| ボタンの間隔 | 4px | Atlassian の `space.050`。tokens.css の `--space-1` |

ボタンそのものの値は、[ボタン](/design/components/button/)と同じ役割を使う。

## 根拠と出典

- [Atlassian Design System — Button group（Usage）](https://atlassian.design/components/button/button-group/usage)：使う場面、組み分け、種類を混ぜない、押せなくしない、ラベル、置く場所
- [Atlassian Design System — Button group（Examples）](https://atlassian.design/components/button/button-group/examples)：既定の形
- `@atlaskit/button` 25.8.6 のソース（`containers/button-group`）：ボタンの間隔

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Button group をトレースした |
