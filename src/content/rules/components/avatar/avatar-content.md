---
title: Avatar content
nav: Avatar content
lead: アバターの中に、画像の代わりに文字やアイコンを入れて、独自のアバターを作る。
order: 201.1
group: Images and icons/Avatar
updated: 2026-12-03
---

## よい使い方

アバターの中身（Avatar content）は、画像の代わりに文字やアイコンを入れるための部品。[Avatar](/design/components/avatar/) の中に置いて使う。外の枠は Avatar のままなので、形や大きさの決まりもそのまま効く。

### 画像の代わりに、文字やアイコンをアバターの形で見せる

画像でなく、文字やアイコンをアバターの形で見せたいときに使う。Atlassian の見本は、人の集まりを表すアイコンを入れている。——Convention

### 大きさなどは Avatar の決まりに従う

中身を差し替えても、外側は Avatar である。大きさ（xxsmall〜xxlarge）、形（円、四角、六角形）、縁の色は Avatar の設定で決める。中身の側で大きさを変えない。——Convention

## 詳細

### 部位

| 部位 | 内容 |
|---|---|
| 外枠 | [Avatar](/design/components/avatar/)。形と大きさと縁を決める |
| 中身 | 文字やアイコンなど、画像の代わりに入れるもの。ほかの要素と組み合わせてもよい |

Atlassian の見本では、中身の地を面の色（`elevation.surface`）にし、アイコンを中央に置いている。——Convention

### アクセシビリティ

中身にアイコンを入れるときは、アイコンに名前を付ける（見本では「More users」）。名前の付け方は [Icon](/design/components/icon/) の決まりに従う。——Convention

## 媒体ごとの違い

親（[Avatar](/design/components/avatar/)）と同じ。

## 値

Avatar と同じ役割を使う（大きさ、角の丸み）。値は [Avatar](/design/components/avatar/) の表にある。

## 根拠と出典

- [Atlassian Design System — Avatar content（Examples）](https://atlassian.design/components/avatar/avatar-content/examples)：役割、Avatar の設定がそのまま効くこと、見本の組み立て
- Avatar content の Usage のページはない（2026-12-03 に確かめた時点で 404）。

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Avatar content をトレースした。Avatar のページにあった決まりを移した |
