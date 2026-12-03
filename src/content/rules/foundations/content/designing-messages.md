---
group: Content/Designing messages
title: Designing messages
nav: Overview
lead: 知らせ（message）の種類を選び、合う部品と、色とアイコンを選ぶ。
order: 3.5
updated: 2026-12-03
---

知らせとは、成功、エラー、注意などを読む人に伝える短い言葉だ。知らせの出来が悪いと、使う体験そのものが悪くなる。よい知らせが人を引き留めるとは限らないが、悪い知らせは人が離れる理由になりうる。

## よい使い方

### まず知らせの種類を選ぶ

知らせは5種類。種類ごとに見た目と書き方をそろえ、読む人が中身を予想できるようにする。——Convention

| 種類 | 伝えること | 注記の箱の種類 |
|---|---|---|
| 情報（Information message） | 補足の情報を伝え、次へ進む気にさせる | 情報（information） |
| エラー（Error message） | 起きた問題と、次に何をすればよいかを伝える | 危険（danger） |
| 成功（Success message） | うまくいったことを、一緒に喜ぶ | 成功（success） |
| 注意（Warning message） | データが消える、エラーになる、といった変化を前もって伝える | 注意（warning） |
| 新しい機能（Feature discovery） | 新しく加わった機能を知らせる | 新しいこと（discovery） |

右の列は、このルールブックの[注記の箱（Section message）](../../../components/section-message/)の5種類との対応。——Draft

### 次に、伝える中身に合う部品を選ぶ

同じ種類の知らせでも、どこに、どれだけ強く出すかで部品が変わる。——Convention

| 部品 | 情報 | 成功 | 注意 | エラー | 新しい機能 |
|---|---|---|---|---|---|
| 空の状態（Empty state） | ○ | ○ | | | ○ |
| 画面上部の帯（Banner） | ○ | | ○ | ○ | |
| 浮かぶ知らせ（Flag） | ○ | ○ | ○ | ○ | |
| 注記の箱（Section message） | ○ | | ○ | ○ | |
| 文中の知らせ（Inline message） | ○ | ○ | ○ | ○ | |
| モーダルダイアログ（Modal dialog） | ○ | | ○ | | |
| スポットライト（Spotlight） | | | | | ○ |

たとえば、新しい機能を目立たせたいならスポットライトか空の状態、作業を終えたことを伝えるなら浮かぶ知らせを使う。——Convention

### 色とアイコンで、中身と急ぎの度合いを示す

種類に合う色の役割を使う。たとえば黄は注意、緑は成功を表すことが多い。色だけで種類を伝えず、アイコンの形と言葉でも伝える。色の役割は [Color](../../color/) に従う。アイコンの選び方は [Iconography](/design/foundations/iconography/) と [Icon](/design/components/icon/) に従う。——Convention

## 詳細

### 部品ごとの使いどころ

| 部品 | 使う場面 | 出る場所 |
|---|---|---|
| [Empty state](../../../components/empty-state/) | 見せるものが何もないとき（課題のないボード、空になった受信箱、結果のない検索） | 画面全体、または枠や表の中 |
| [Banner](../../../components/banner/) | システム全体に関わる重大なことだけ（データや機能を失う注意など） | 画面のいちばん上。下の中身を押し下げる |
| [Flag](/design/components/flag/) | 確認、警告、受け付けたことの知らせ。ほとんど操作の要らないもの。出来事をきっかけに出る | 中身に重なって、画面の左下に、ナビの横から出る |
| [Section message](/design/components/section-message/) | 画面の特定の区画で起きたことを知らせる | 関わる区画の上 |
| [Inline message](/design/components/inline-message/) | 必要な操作や、大事な情報を知らせる | アイコン、短い言葉、ときに補足の文。アイコン、題名、補足の文に触ると全文が出る |
| [Modal dialog](/design/components/modal-dialog/) | 短い作業をしてもらう | ページの上の層 |
| [Spotlight](/design/components/spotlight/) | ボタンやアイコンなど、画面の一部に目を向けさせ、大事な機能や流れを教える | 指す部分のそば |

使う場面は Atlassian の部品の説明を写した。——Convention

### 書き方

種類ごとの書き方は、下のページで決める。[Info messages](/design/foundations/content/designing-messages/info-messages/)、[Error messages](/design/foundations/content/designing-messages/error-messages/)、[Success messages](/design/foundations/content/designing-messages/success-messages/)、[Warning messages](/design/foundations/content/designing-messages/warning-messages/)、[Feature discovery](/design/foundations/content/designing-messages/feature-discovery/)、[Empty state](/design/foundations/content/designing-messages/empty-state/)。——Convention

知らせの調子は [Voice and tone](../voice-and-tone/) の6つの原則に従う。エラーと注意は「知らせて、信頼を得る」、成功は「思いがけない心地よさで、喜ばせる」が主になる。文の決まりは [Style, grammar, and punctuation](../language-and-grammar/) に従う。——Convention

## 媒体ごとの違い

### Web・Wiki

使うのは注記の箱だけ。ほかの部品（画面上部の帯、浮かぶ知らせ、文中の知らせ、モーダルダイアログ、スポットライト、空の状態）は、いまの媒体では使わない。アプリを作るときに従う。——Draft

### スライド

注記の箱を、囲みの地として使ってよい（[Section message](../../../components/section-message/) の「スライド」）。ほかの部品は使わない。——Draft

### 印刷する文書

注記の箱だけを使う。ほかの部品は使わない。——Draft

## 値

色は [Color](../../color/) の役割（`--color-background-information`、`--color-background-success`、`--color-background-warning`、`--color-background-danger`、`--color-background-discovery`）を使う。このページで新しく使う値はない。

## 根拠と出典

- [Atlassian Design System — Designing messages](https://atlassian.design/foundations/content/designing-messages)
- 種類ごとの書き方（Atlassian）：[Info messages](https://atlassian.design/foundations/content/designing-messages/info-messages)、[Error messages](https://atlassian.design/foundations/content/designing-messages/error-messages)、[Success messages](https://atlassian.design/foundations/content/designing-messages/success-messages)、[Warning messages](https://atlassian.design/foundations/content/designing-messages/warning-messages)、[Feature discovery](https://atlassian.design/foundations/content/designing-messages/feature-discovery)、[Empty state](https://atlassian.design/foundations/content/designing-messages/empty-state)

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-02 | 初版。Atlassian の Designing messages をトレースした |
| 2026-12-03 | Atlassian と照合し、部品の使いどころの補足（Flag の出方、Inline message の中身）、部品とアイコンのページへのリンク、種類ごとの書き方の6つの下のページを足した |
