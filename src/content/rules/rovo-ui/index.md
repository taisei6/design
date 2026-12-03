---
title: AI
nav: Overview
lead: AI が人と関わる場面の、見た目と振る舞いの決まり。Atlassian の Rovo UI を写した入口のページ。
order: 1
updated: 2026-12-02
---

Rovo UI は、Atlassian のデザイン言語の中で、AI が関わる場面の決まりをまとめた層だ。Rovo は Atlassian の AI 製品の名前である。Atlassian はこの層を「Rovo の方言（Rovo Dialect）」と呼ぶ。土台・部品・型を、デザイン言語全体よりも小さな範囲で決めている。

この章では、そのうち私たちにも当てはまる決まり（AI とのやりとり、人とエージェント、AI の声と調子）を写す。私たちの AI は Claude Code と Codex で、人とチャットで一緒に作業している。Rovo だけの話は「Rovo では」と書き分ける。

## よい使い方

### AI と話しているかどうかが、いつも分かるようにする

人は、いま AI とやりとりしているのか、そうでないのかを、いつも見分けられなければならない。——Convention

### それでも、外から足した別物に見せない

AI の場面も、Atlassian のデザイン言語の一部として作る。後から付け足した別のアプリのように見せない。見た目のほとんどはふつうの決まりに従い、見分けの印はイラスト・色・動きの3つだけで付ける。——Convention

### 6つの原則で、AI の場面を作ってよいかを確かめる

Atlassian は、AI の場面を作るか、どう作るかを決めるときに、次の6つで確かめる。——Convention

| 原則 | 意味 |
|---|---|
| 混ぜて置き、離さない（Integrated, not segregated） | 仕事をしている場所の中に置き、別の場所に分けない |
| 表現は場面に応じて強める（Earned expression） | 要るまでは見せない。作業中はそこにいる。AI が主役の場面でだけ、いちばん強く出す |
| 動きに意図を持たせる（Motion with intent） | 動きで、状態と進み具合を示し、注意を導き、操作を助ける |
| 色は合図にだけ使う（Color as signal） | 面全体に塗らない。決まった印にだけ使い、控えめにして効かせる |
| 気づいて応える（Sentient and responsive） | 人の注意・文脈・意図に合わせて変わる。見せるためだけには動かない |
| そろえて、なじませる（Familiar through consistency） | 型をそろえ、作る人は迷わず作れ、使う人は次に何が起きるか分かる |

### 私たちの場合：AI であることは言葉と構造で示す

私たちは Rovo の色・動き・イラストを持たない。AI が書いた、変えた、提案したことは、言葉で示す。返信の構造は [Chat replies](/design/tk/chat-replies/) に従う。——Draft

## 詳細

### この章のページ

| ページ | Atlassian の名前 | 中身 |
|---|---|---|
| [AI interaction](/design/rovo-ui/interaction/) | AI interaction guidelines | AI が文脈をつかみ、動き、人と責任を持って働くための8つの指針 |
| [Human and agent](/design/tools/amp/) | AMP Patterns | 人と AI のエージェントが同じチームで働くときの型 |
| [AI voice and tone](/design/rovo-ui/voice-and-tone/) | Voice and tone（Rovo） | AI が話すときに、ふつうの声と調子に足す決まり |

### Rovo の土台と部品

Rovo UI には、上のほかに Rovo だけの土台（色、重なり、動き）と部品（ボタン、生成中を示す枠、アイコン、イラスト、スキルのタグ）がある。どれも Rovo を見分けるための見た目の決まりで、いまの媒体では使わない。それでも決まりは写してある。——Convention

| ページ | 中身 |
|---|---|
| [AI color](/design/rovo-ui/color/) | 4色の順と、AI の操作だけに使う黒と白 |
| [AI elevation](/design/rovo-ui/elevation/) | AI の浮く面 |
| [AI motion](/design/rovo-ui/motion/) | 生成中と、順に出す動き |
| [AI icon](/design/rovo-ui/icon/) | AI を示すアイコン |
| [AI illustration](/design/rovo-ui/illustration/) | AI の場面のイラスト |
| [Generative border](/design/rovo-ui/generative-border/) | 生成中を示す4色の枠 |
| [AI button](/design/rovo-ui/button/) | AI を呼び出すボタン |
| [Skills tag](/design/rovo-ui/skills-tag/) | AI のスキルを示すタグ |

## 媒体ごとの違い

### Web・Wiki

AI の場面のための色や動きは使わない。AI が関わったことは、言葉で書く。——Draft

### スライド

使わない。

### 印刷する文書

使わない。

## 値

このページで使う値はない。

## 根拠と出典

- [Atlassian Design System — Rovo UI](https://atlassian.design/rovo-ui)
- [Atlassian Design System — About Rovo UI](https://atlassian.design/rovo-ui/about-rovo-ui)

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-02 | 初版。Atlassian の Rovo UI と About Rovo UI をトレースした |
