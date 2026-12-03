---
title: Bleed
nav: Bleed
lead: 親の余白を打ち消して、中身を入れ物の外へはみ出させる。
order: 1107
group: Primitives
updated: 2026-12-03
---

## よい使い方

はみ出し（Bleed）は、子が親の入れ物の境界を越えられるようにする部品だ。親が付けた余白や間を、決まった量だけ打ち消す。

### 親の余白を、決まった量だけ打ち消すときに使う

はみ出しは、親の余白をその場しのぎで消すためのものではない。打ち消す量を[余白の段](/design/foundations/spacing/)から選び、制御された形で使う。たとえば格子の中で、真ん中の項目だけを格子の間に重ねる。——Convention

### 重ねて並べるときに使う

[Avatar group](/design/components/avatar-group/) のように、隣どうしを少し重ねて積むときに使う。はみ出しがないと、要素は隣にぴったり並ぶだけで重ならない。——Convention

## 詳細

### 縦と横で別に決める

| 向き | 名前 | 値 |
|---|---|---|
| 縦（block） | block | 余白の段から選ぶ |
| 横（inline） | inline | 余白の段から選ぶ |

——Convention

### flex の中では、まわりの余白が詰まる

flexbox の入れ物の中では、はみ出しは子のまわりの余白を詰める働きをする。——Convention

### 負の余白は、トークンに -1 を掛けて作る

はみ出しを使わずに負の余白が要るときは、CSS の `calc` で余白のトークンに -1 を掛ける。足す、引く、割るなどの計算はしない。-1 以外の数も掛けない。余白の段には十分な数の値がある。——Convention

## 媒体ごとの違い

### Web・Wiki

部品としては使わない。アプリを作るときに従う。——Draft

ルールブックと Wiki の CSS で負の余白が要るときは、`calc(var(--space-2) * -1)` のように書く。ほかの計算はしない。——Draft

### スライド

使わない。

### 印刷する文書

使わない。

## 値

新しい値はない。打ち消す量は[余白の段](/design/foundations/spacing/)（`--space-*`）から選ぶ。

## 根拠と出典

- [Atlassian Design System — Bleed（Examples）](https://atlassian.design/components/primitives/bleed/examples)：はみ出しの使い方、アバターの重ね、縦と横、flex の中での働き
- [Atlassian Design System — Design tokens（Examples）](https://atlassian.design/components/tokens/examples)：負の余白の作り方

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Bleed をトレースした |
