---
title: Focusable
nav: Focusable
lead: キーボードで選んでいる要素に、フォーカスの枠を付ける基本部品。
order: 1114
group: Primitives
updated: 2026-12-03
---

## よい使い方

フォーカスできる部品（Focusable）は、キーボードで選んでいる要素をはっきり示す枠（[Focus ring](/design/components/focus-ring/)）を付ける。

### キーボードで操作できるものには、必ずフォーカスの印を付ける

キーボードで操作できる部分は、選ばれたときに、どれが選ばれているかがはっきりわかる印を出す。キーボードで操作する人が、いまどこにいるかを見失わないためだ。——Standard

### 新しい部品を組むときは、自分で付ける

Atlassian の部品の多くは、フォーカスの枠か、それに代わる印を初めから持っている。新しい部品を組み立てるときは、フォーカスの枠かほかの印が入っているかを確かめる。——Convention

## 詳細

### 枠の位置

| 位置 | 使う場面 |
|---|---|
| 外側（初め） | ふつうの場合。選んだ要素のまわりに線を引く |
| 内側（inset） | 内側の線のほうが見やすいとき。外側の線がほかの画面の要素と重なるとき |

——Convention

### 自作のカードにも使える

押せるカードのような自作の部品にも、この部品でフォーカスの枠を付ける。——Convention

## 媒体ごとの違い

### Web・Wiki

部品としては使わない。ルールブックは base.css の `:focus-visible` で、すべての要素に同じフォーカスの枠を付けている。決まりは [Focus ring](/design/components/focus-ring/) に従う。——Draft

### スライド

使わない。

### 印刷する文書

使わない。

## 値

新しい値はない。枠の色と太さは [Focus ring](/design/components/focus-ring/)（`--color-border-focused`、`--border-width-focused`）を使う。

## 根拠と出典

- [Atlassian Design System — Focusable（Usage）](https://atlassian.design/components/primitives/focusable/usage)：フォーカスの印を付ける、新しい部品では自分で付ける
- [Atlassian Design System — Focusable（Examples）](https://atlassian.design/components/primitives/focusable/examples)：外側と内側、自作のカード
- [WCAG 2.2 — 2.4.7 Focus Visible](https://www.w3.org/TR/WCAG22/#focus-visible)：フォーカスの印

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Focusable をトレースした |
