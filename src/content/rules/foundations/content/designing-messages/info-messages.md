---
group: Content/Designing messages
title: Info messages
nav: Info messages
lead: 情報の知らせは、補足の情報を伝え、読む人を次へ進む気にさせる。
order: 3.51
updated: 2026-12-03
---

情報の知らせは、読む人の作業を止めず、操作も求めずに、情報を足したいときに使う。状態の変化や、体験や機能についての大事なことを伝える。

## よい使い方

### 読んだ人が、わかった、支えられている、自分で決められる、と感じるようにする

情報の知らせを読んだ人が、知らされた、助けられ支えられている、自分の状況を自分で動かせる、と感じるように書く。——Convention

### すぐ要点に入り、なぜ大事かを言う

前置きを書かずに要点から書く。なぜ大事かを言ったら、読む人を作業に戻す。——Convention

### 役に立つことだけを書き、体験を邪魔しない

知らせの中身は、読む人の役に立つことに絞る。知らせそのものが作業の邪魔にならないようにする。——Convention

## 詳細

### 声と調子

起きるかもしれないこと、読む人に響くかもしれないことを知らせ、それから作業に戻す。場面によっては少し遊び心（wink）を足してよい。そのときも、はっきり、簡潔に書く。調子の決め方は [Voice and tone](/design/foundations/content/voice-and-tone/) にある。——Convention

### 例

- 操作がない時間が続いてログアウトしたことを、浮かぶ知らせ（Flag）で伝える。人に話しかけるように、事情を伝え、もう一度ログインする操作をはっきり示す。——Convention
- 空の状態に、なぜ空なのかの理由を添えて知らせる。——Convention

### 使う部品

[Flag](/design/components/flag/)、[Inline message](/design/components/inline-message/)、[Section message](/design/components/section-message/)。——Convention

## 媒体ごとの違い

### Web・Wiki

情報の注記の箱（[Section message](/design/components/section-message/) の information）で書くときに従う。ほかの部品は、いまの媒体では使わない。アプリを作るときに従う。——Draft

### スライド

情報の注記の箱を囲みとして使うときに従う。——Draft

### 印刷する文書

Web・Wiki と同じ。——Draft

## 値

このページで使う値はない。色は `--color-background-information` などの情報の役割を使う（[Color](/design/foundations/color/)）。

## 根拠と出典

- [Atlassian Design System — Info messages](https://atlassian.design/foundations/content/designing-messages/info-messages)

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Info messages をトレースした |
