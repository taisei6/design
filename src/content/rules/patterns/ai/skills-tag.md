---
title: Skills tag
nav: Skills tag
lead: Rovo のスキル（決まった AI の操作）を示す、いちばんの目印。
order: 112
group: AI
updated: 2026-12-03
---

スキルのタグ（skills tag）は、Atlassian のアプリ全体で Rovo のスキルを示す、いちばんの目印だ。スキルは、決まった AI の操作のこと。Atlassian の中だけで使える部品。——Convention

このページは、部品の[ロゼンジ（lozenge）](/design/components/lozenge/)と[タグの並び（tag group）](/design/components/tag-group/)、[タグ（tag）](/design/components/tag/)との差分として書く。

## よい使い方

### 決まった AI の機能へ、直接たどり着けるようにする

スキルのタグを使って、特定の AI の機能に直接入れるようにする。——Convention

### 何をするかは、人が選ぶ

ふつうの依頼文（prompt）では、何をするかを Rovo が決める。スキルでは、人がしてほしい操作をそのまま選ぶ。タグは、その選ぶ入口になる。——Convention

### 線の色は、スキルが属するまとまりで決める

まとまり（collection）に属するスキルは、そのまとまりの色の線にする。属さないものは灰色にする。色を好みで選ばない。——Convention

## 詳細

### 部分は3つ

| 部分 | 中身 |
|---|---|
| 前のアイコン（iconBefore） | スキルを表すアイコンか、アプリのロゴ |
| 線（border） | 色で、スキルがどのまとまりに属するかを示す |
| ラベル（label） | スキルの名前 |

——Convention

### 灰色のタグ

次のものには、灰色（neutral）のタグを使う。——Convention

- 2P・3P（Atlassian 以外の会社）のアプリ
- まとまりに属さないアプリと、基盤（platform）のアプリ
- 汎用のスキルと、人が作ったスキル

### 色付きのタグ

まとまりに属するスキルには、そのまとまりの色の線を付ける。——Convention

| 線の色 | まとまり |
|---|---|
| 青 | Teamwork |
| ライム | Software |
| オレンジ | Strategy |
| 黄 | Service |
| 紫 | Product |

### 色だけでまとまりを伝えない

線の色だけでは、色の見分けにくい人にまとまりが伝わらない。まとまりが大事な場面では、言葉でも示す。——Standard

### 土台のタグ・ロゼンジとの違い

| | 土台のタグ、ロゼンジ | スキルのタグ |
|---|---|---|
| 表すもの | 分類、状態など | Rovo のスキル |
| 色の付け方 | 部品ごとの決まり | 線の色で、まとまりを示す |
| 前に付くもの | 部品ごとの決まり | スキルのアイコンか、アプリのロゴ |

——Convention

## 媒体ごとの違い

### Web・Wiki

使わない。Rovo のスキルを示す場面がない。——Draft

### スライド

使わない。——Draft

### 印刷する文書

使わない。

## 値

線の色の値は、Rovo のページに書いていない。`@atlaskit/tokens` 20.15.0 にも、スキルのタグだけの名前はない。ここでは値を決めない。

## 根拠と出典

- [Atlassian Design System — Rovo UI: Skills tag](https://atlassian.design/rovo-ui/skills-tag)：スキルのタグの役割、部分、灰色と色付きの使い分け、まとまりの色
- [Atlassian Design System — Tag](https://atlassian.design/components/tag)、[Lozenge](https://atlassian.design/components/lozenge)：関係する土台の部品
- [WCAG 2.2 — 1.4.1 Use of Color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html)：色だけで意味を伝えない

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Rovo UI の Skills tag をトレースした |
