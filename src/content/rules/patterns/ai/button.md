---
title: AI button
nav: AI button
lead: AI を呼び出し、AI の操作を始めるボタン。見つけやすく、信頼でき、作業の流れを止めないようにする。
order: 111
group: AI
updated: 2026-12-03
---

このページは、部品の [Button](/design/components/button/) との差分だけを書く。部分、状態、ラベルの書き方は土台のボタンと同じだ。

## よい使い方

### AI の見た目は、いちばん大事な AI の操作1つにだけ付ける

Rovo のボタンの見た目（appearance）は、その体験でいちばん大事な Rovo の操作に目を向けてもらうためのものだ。よくある例は、入力欄（prompt box）の中の、アイコンだけのボタン。同じ区画で、2つ以上のボタンに付けない。——Convention

### AI でない操作には付けない

Rovo のボタンの見た目は、Rovo の体験の中の主な操作に付ける。AI でない操作には付けない。——Convention

### 見た目に手を加えない

用意された見た目をそのまま使う。色や形を変えない。——Convention

### 浮いたボタンは、置き場所を変えない

浮いたボタン（floating action button）は、Rovo にいつでも入れる入口になる。先回りして声をかける入口にもなる。アプリの中で場所を動かさず、いつも同じ所に置く。——Convention

## 詳細

### 土台の主ボタンとの違い

| | 土台の主ボタン | AI のボタン |
|---|---|---|
| 面の色 | `color.background.brand.bold`（青） | `color.rovo.background.brand.bold`（明るいとき黒、ダークで白） |
| 付ける操作 | その区画でいちばん大事な操作 | AI の体験でいちばん大事な AI の操作 |
| 数 | 1つの区画に1つ | 同じ区画に1つ |

——Convention

### 浮いたボタンと、添える提案（nudge）

浮いたボタンの横には、ちょうどよいときに、文脈に合った提案（nudge）が出ることがある。作業を早く終えるのを助ける。——Convention

### 入口の3つの使い分け

| 部品 | 使う場面 |
|---|---|
| Rovo に聞くボタン（ask Rovo button） | Rovo を呼び出す。Atlassian の中だけの部品 |
| 書き出しの提案（prompt starter） | 役に立つ次の一歩を示し、チャットを開く。AI のチャットのアイコンを付ける |
| Rovo の手がかり（Rovo cues） | チャットの外で、すぐ済む AI の操作 |

——Convention

## 媒体ごとの違い

### Web・Wiki

いまの媒体では使わない。AI の製品画面を作るときに従う。——Draft

### スライド

ボタンは使わない（[Button](/design/components/button/) と同じ）。——Convention

### 印刷する文書

スライドと同じ。

## 値

tokens.css に入れてある（2026-12-03）。名前は `color.rovo.background.brand.bold` → `--color-rovo-background-brand-bold` のように読み替える（`@atlaskit/tokens` 20.15.0）。

| Atlassian の名前 | 明るいとき | ダーク | 使う所 |
|---|---|---|---|
| `color.rovo.background.brand.bold` | `#000000` | `#FFFFFF` | AI の主ボタンの面 |
| `color.rovo.background.brand.bold.hovered` | `#1E1F21` | `#E2E3E4` | マウスを重ねたとき |
| `color.rovo.background.brand.bold.pressed` | `#292A2E` | `#CECFD2` | 押したとき |

面の上の文字とアイコンの色、大きさ、角の丸みは、Rovo のページに書いていない。

## 根拠と出典

- [Atlassian Design System — Rovo UI: Button](https://atlassian.design/rovo-ui/button)：Rovo のボタンの見た目、浮いたボタンと提案、入口の使い分け
- [Atlassian Design System — Rovo UI: Color](https://atlassian.design/rovo-ui/color)：主ボタンに `color.rovo.background.brand.bold` を使う
- [@atlaskit/tokens 20.15.0](https://www.npmjs.com/package/@atlaskit/tokens)（Apache-2.0）：`--ds-rovo-background-brand-bold*` の値

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Rovo UI の Button をトレースした |
