---
title: Icon button
nav: Icon button
lead: 文字を持たず、アイコンだけで動作を示すボタン。場所が狭く、よく知られた動作に使う。
order: 101.1
group: Forms and inputs/Button
updated: 2026-12-03
---

## よい使い方

アイコンボタン（Icon button）は、場所を取らない。その代わり、アイコンの意味が伝わらなければ、何が起きるかわからない。だから、誰でも意味がわかるアイコンのときだけ使い、名前を必ず付ける。

### 意味のはっきりしたアイコンのときだけ使う

場所が限られていて、アイコンと動作の結び付きがはっきりしているときに使う。アプリをまたいで意味が通じるアイコンはとても少ない。場所があるとき、または動作がとても大事なときは、文字のある[ボタン](/design/components/button/)にする。——Convention

1つのアイコンに、いくつもの意味を持たせない。たいていの人にわからないアイコンも使わない。文化や地域が違う人にも同じ意味で伝わるかを考える。——Convention

### 5秒で思いつかなければ、文字のボタンにする

ふさわしいアイコンを思いつくのに5秒より長くかかるなら、アイコンではその動作を伝えにくい。文字のあるボタンにする。——Convention

### 既存のアイコンを使う

アイコンボタンに独自のアイコンを作らない。新しいアイコンが要るほどの動作は、たいてい込み入っていて、文字のボタンが合う。用意されたアイコン（[Icon](/design/components/icon/)）から選ぶ。——Convention

### 名前を必ず付ける

すべてのアイコンボタンに、動作をはっきり書いた名前（label）を付ける。名前は画面読み上げとヒント（[Tooltip](/design/components/tooltip/)）の両方に使う。名前は目に見えない文（visually hidden）としてボタンの中に置く。`aria-label` は翻訳の道具で訳されないことがあるため使わない。——Convention

## 詳細

### 部分

| 部分 | 役割 |
|---|---|
| ボタン | 押せる範囲。たいてい正方形。上部のナビの一部だけが丸い |
| アイコン | 用意されたアイコンから選ぶ |
| ヒント（Tooltip） | 名前を見せる。すべてのアイコンボタンに要る |

### 線のアイコンを使う

たいていは線で描いたアイコンを使う。塗ったアイコンは、動作を済ませたことや選んでいることを示すときに使う。——Convention

### 種類

ふつうの形を、たいていの場面で使う。重要な動作を表すほどは目立たない。——Convention

| 種類 | 使う場面 |
|---|---|
| ふつう（default） | たいていの場面 |
| 主（primary） | その区画でいちばん大事な動作。ただし大事な動作は文字のボタンのほうが伝わるので、まれにしか使わない |
| 控えめ（subtle） | 二番目の動作 |
| Rovo | Rovo（Atlassian の AI）の主な動作。入力欄の「送る」など。私たちは使わない |

### 大きさと形

ふつうの大きさを、たいていの場面で使う。表の中や狭い場所では詰めた形（compact）にする。——Convention

丸い形は、上部のナビのように、すでに丸いボタンが並ぶ場所でだけ使う。——Convention

### ヒントは組み込みのものを使う

ヒントは、アイコンボタンに組み込まれたものを使う。外から自分で包まない。中身は名前と同じになる。Atlassian では、いまは既定で切ってあり、のちの版で既定で入るようになる。——Convention

### 状態

| 状態 | 見せ方 |
|---|---|
| 押せない（disabled） | 薄く見え、反応しない。できるだけ使わない。押せないボタンにヒントを付けない |
| 選んだ（selected） | 選んでいることを示す |
| 読み込み中（loading） | アイコンの代わりにくるくる回る印（Spinner）を出す。そのあいだは押せない |

押せなくすることの決まりは、[ボタン](/design/components/button/)と同じである。——Convention

### 名前の書き方

- ヒントと名前は、英語なら文の形の大文字（最初の語と固有名詞だけ大文字）にする。支援技術での読まれ方がそろう。——Convention
- できるだけ、何に対する動作かまで書く。「編集」ではなく「ページを編集」と書く。——Convention
- そのほかは、ボタンのラベルの書き方に従う。——Convention

### ほかの部品との使い分け

移動のためのアイコンボタンは、[Link icon button](/design/components/button/link-icon-button/) にする。——Convention

## 媒体ごとの違い

### Web・Wiki

このルールブックでは、画面幅 900px 以下で上部の右に出る、ナビを開くボタン（Menu）がアイコンボタンである。名前「Menu」は、目に見えない文（[Visually hidden](/design/components/visually-hidden/)）としてボタンの中に置き、同じ名前をヒント（[Tooltip](/design/components/tooltip/)）で見せる。——Draft

Wiki で使うときも、名前を必ず付け、このページの決まりに従う。——Draft

### スライド

使わない。押せない場所にボタンの形を描くと、押せると誤解される。——Draft

### 印刷する文書

使わない。

## 値

| 名前 | 値 | 補足 |
|---|---|---|
| 大きさ | 32×32px（詰めた形 24×24px） | `@atlaskit/button` の値（2rem、1.5rem）。tokens.css にはない |
| `--radius-full` | 9999px | 丸い形のとき。Atlassian の `radius.full` |

色は[ボタン](/design/components/button/)の値と同じ役割を使う。

## 根拠と出典

- [Atlassian Design System — Icon button（Usage）](https://atlassian.design/components/button/icon-button/usage)：使う場面、部分、既存のアイコン、5秒の目安、名前、線のアイコン、名前の書き方
- [Atlassian Design System — Icon button（Examples）](https://atlassian.design/components/button/icon-button/examples)：種類、大きさ、丸い形、ヒント、状態
- `@atlaskit/button` 25.8.6 のソース：大きさと丸い形の値

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Icon button をトレースした |
| 2026-12-03 | ルールブックのメニューのボタンを、この決まりに合わせた（名前を目に見えない文にし、ヒントを付けた） |
