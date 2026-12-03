---
title: Visually hidden
nav: Visually hidden
lead: 画面には出さず、読み上げにだけ伝える文字を置く。
order: 1007
group: Text and data display
updated: 2026-12-02
---

## よい使い方

目に見えない文字（visually hidden）は、画面からは隠し、読み上げ（screen reader）では読まれるようにする道具。

### 見ればわかるが、読み上げでは伝わらないときに使う

見た目では意味がはっきりしているのに、読み上げを使う人には伝わらないときに、言葉を足す。——Convention

### 同じ名前のリンクを見分けられるようにする

「詳しく読む」のような同じ名前のリンクがいくつも並ぶと、読み上げでは見分けられない。目に見えない文字で「馬について」「犬について」のように足すと、見た目を変えずに見分けられる。——Convention

### 足しすぎない

読み上げにだけ長い手がかりや説明を足すと、かえって邪魔になる。誰にでも伝わることと、余計なものを増やさないことの釣り合いを取る。——Convention

## 詳細

### 読み上げの名前を付ける方法として、`aria-label` より向くことがある

読み上げの名前は、`aria-label` でも付けられる。ただ、`aria-label` は、読み上げによっては別の言語に翻訳されない。目に見えない文字のほうが向くことがある。——Convention

### 意味が要るときは、役割を付ける

包む要素に意味が要るときは、ARIA の役割（role）を付ける。——Convention

### 隠し方

画面から消すのではなく、1px の大きさに縮めて、はみ出た部分を切る。値は下の表のとおり。——Convention

## 媒体ごとの違い

### Web・Wiki

ルールブックと Wiki で使う。同じ名前のリンクが並ぶ場所などに置く。ルールブックの [Section message](../section-message/) は、種類の名前をこの方法で読み上げに伝えている。——Draft

### スライド

使わない。

### 印刷する文書

使わない。

## 値

| 性質 | 値 |
|---|---|
| `position` | `absolute` |
| `width` / `height` | `1px` |
| `overflow` | `hidden` |
| `clip` | `rect(1px, 1px, 1px, 1px)` |
| `white-space` | `nowrap` |
| `padding` / `border` | `0` |

## 根拠と出典

- [Atlassian Design System — Visually hidden（Usage）](https://atlassian.design/components/visually-hidden/usage)：使う場面、足しすぎない、役割、`aria-label` との違い
- [Atlassian Design System — Visually hidden（Examples）](https://atlassian.design/components/visually-hidden/examples)：同じ名前のリンクを見分ける
- Atlassian の `@atlaskit/visually-hidden` 4.4.0（`visually-hidden.compiled.css`）：隠し方の値

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-02 | 初版。Atlassian の Visually hidden をトレースした |
