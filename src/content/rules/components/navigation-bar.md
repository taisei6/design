---
title: 左ナビ
nav: Side navigation
lead: サイトの中の現在地と、ほかのページへの道を示す。
order: 1
group: Navigation
updated: 2026-12-02
---

このページの残りはこれから書く。いま書いてあるのは、現在地の示し方だけ。

## よい使い方

### 現在地は、地・文字・印の3つで示す

いま開いているページの項目は、薄い青の地（`--color-background-selected`）、青い文字（`--color-text-selected`）、太字、左端の縦の印の4つで示す。色だけに頼らないよう、太字と印を必ず付ける。——Convention

### フォーカスとは分ける

キーボードで選んだ項目には、現在地とは別に、2px の青い枠（`--color-border-focused`）を付ける。現在地の項目にフォーカスが来たら、両方を見せる。——Convention

## 媒体ごとの違い

### Wiki（Quartz）

左のファイル一覧と目次で、いまのページを同じ形で示す。——Draft

## 値

| 名前 | 値 | 補足 |
|---|---|---|
| `--color-background-selected` | `#E9F2FE`（マウスを重ねると `#CFE1FD`） | 現在地の地 |
| `--color-text-selected` | `#1868DB` | 現在地の文字。太さは 600 |
| `--color-background-selected-bold` | `#1868DB` | 左端の印。幅 2px、高さ 12px、上下の真ん中 |

## 根拠と出典

- [Atlassian Design System — Color](https://atlassian.design/foundations/color)：選択中は色と別の手がかりを組にする、フォーカスと分ける
- Atlassian の `@atlaskit/side-nav-items` 2.8.5：現在地の地・文字・左端の印（2×12px）

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-02 | 現在地の示し方を書いた（Atlassian の値） |
