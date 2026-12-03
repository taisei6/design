---
title: Icon
nav: Overview
lead: 操作、もの、場所、よくある動作を、小さな記号で表す。
order: 203
group: Images and icons/Icon
updated: 2026-12-03
---

## よい使い方

アイコン（icon）は、うまく使えば操作の手がかりになる。ただし、どの文化でも同じ意味に読める記号はとても少ない。だから、意味の定まった記号を選び、数を絞り、言葉を添える。

### 意味の定まった記号を使う

歯車で設定を表すように、多くのアプリで同じ意味に使われている記号を選ぶ。見慣れない記号や新しく作った記号は、別の意味に取り違えられやすい。——Convention

### アイコンの使い道を守る

アイコンには2つの種類がある。1つの機能や考えだけを表す単一目的（single purpose）と、文脈で意味が変わる多目的（multi-purpose）。単一目的のアイコンは、その目的の外で使わない。それぞれのアイコンがふつうどこで使われるかは、アイコンの一覧（Icon explorer）や Figma の説明で確かめる。——Convention

### 使いすぎない

メニューのすべての項目にアイコンを付けると、かえって見つけにくくなる。全部の項目に合うアイコンを選べずに迷うなら、アイコンそのものが要らないかを考え直す。——Convention

## 詳細

### 言葉を添える

アイコンだけで意味が伝わる人は少ない。機能やボタンの目的は、文字のラベルで示す。——Convention

### 代替テキストは、言葉があるかで決める

- 横に同じ意味の言葉があるとき：アイコンには代替テキストを付けない（空にする）。同じことを二度読ませない。——Convention
- 言葉がないとき：アイコンに、はっきりした代替テキストを付ける。——Convention
- 注意の状態や外部リンクのように、アイコンが言葉にない情報を足しているとき：その情報が支援技術にも届くようにする。——Convention

### 押せる範囲は 24×24 以上

ボタンやリンクの中にアイコンを置くとき、押せる範囲は 24×24px 以上にする（例外を除く）。——Standard

### 大きさは決まった段だけ

アイコンは文字と余白の仕組みに合わせて描かれている。拡大や縮小をせず、決まった大きさを使う。——Convention

| 大きさ | 使う場面 |
|---|---|
| 16（既定） | ほとんどの場所 |
| 12（小） | 小さな文字の横（署名の行など）、lozenge のような小さな部品の中、ボタンやメニューの山形（chevron）。読みにくいので控えめに |
| 16 より大きい | ふつうのアイコンにはない。色の付いた地に載せる [Icon tile](/design/components/icon/icon-tile/)（20、24、32、40、48）を使う |

### 余白はアイコンに持たせない

アイコンには周りの余白がない。余白は、アイコンを置く側（ボタンや並びの組み立て）で決める。広い場所では中央にそろえる。——Convention

アイコンに余白を持たせる設定（spacing）は、移行のための仮のもので、廃止予定。使っているところは、余白を周りの部品や枠に移す。——Convention

12px の小さなアイコンは、全体を縮めた一式としてそろっている。前の「utility icons」は廃止予定で、小さなアイコンに置き換わった。——Convention

### 色はトークンで付ける

アイコンの色は、アイコン用、文字用、リンク用の色のトークンか、周りの文字の色（currentColor）を使う。——Convention

### 16px より大きく見せたいときは Icon tile

アイコンタイル（Icon tile）は、アイコンを色の付いた四角い地に載せ、20〜48px に大きくして目立たせる部品。部位、大きさ、色、濃い版の使いどころは [Icon tile](/design/components/icon/icon-tile/) に書く。——Convention

### 動くアイコン（Animated icon）

触れたときに一度だけ動くアイコンがある（Atlassian では先行公開の段階）。いつも 16px で、動きを減らす設定の人には動かない。決まりは [Animated icon](/design/components/icon/animated-icon/) に、動かすきっかけの決まりは [Animated icon trigger](/design/components/icon/animated-icon-trigger/) に書く。——Convention

### 関係する部品

- アイコンの描き方は、土台の [Iconography](/design/foundations/iconography/)。
- 新しいアイコンを足すときは、Atlassian の手順（Iconography の「アイコンを足す」）に従う。
- 色の付いた地に載せるなら [Icon tile](/design/components/icon/icon-tile/)。アイコンだけのボタンは [Icon button](/design/components/button/icon-button/)。——Convention

## 媒体ごとの違い

### Web・Wiki

決まりのとおり。16 を基本に、小さな部品の中だけ 12 にする。——Draft

### スライド

Atlassian の大きさの段は、画面の 14px 前後の文字に合わせたもの。スライドでは文字が大きいので、アイコンも並ぶ文字の高さに合わせて大きくする。言葉を添える、使いすぎないの決まりはそのまま守る。——Draft

### 印刷する文書

並ぶ文字の高さに合わせる。印刷ではアイコンの色だけで意味を伝えない。——Draft

## 値

| 項目 | 値 | 補足 |
|---|---|---|
| 既定の大きさ | 16px | トークンはない |
| 小さい大きさ | 12px | トークンはない |
| 押せる範囲の最小 | 24×24px | WCAG 2.5.8 |
| 意味のある色 | `--color-icon-information` ほか | tokens.css の「アイコン」の役割 |

## 根拠と出典

- [Atlassian Design System — Icon（Usage）](https://atlassian.design/components/icon/usage)：記号の選び方、種類、使いすぎ、ラベル、大きさ、余白
- [Atlassian Design System — Icon（Examples）](https://atlassian.design/components/icon/examples)：12px の使い道、色のトークン、余白の設定（spacing）の廃止
- [Atlassian Design System — Icon explorer](https://atlassian.design/components/icon/icon-explorer)：アイコンの一覧と使い道の説明（一覧そのものは写していない）
- [Atlassian Design System — Iconography](https://atlassian.design/foundations/iconography)：アイコンの描き方
- [WCAG 2.2 — 2.5.8 Target Size (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)：押せる範囲 24×24px

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-02 | 初版。Atlassian の Icon をトレースした |
| 2026-12-03 | Atlassian と照合し、余白の設定の廃止、小さなアイコンへの置き換え、Icon tile、Animated icon と Animated icon trigger、関係する部品を足した |
| 2026-12-03 | 下のページ（Icon tile、Animated icon、Animated icon trigger）を別のページに分け、ここには要約とリンクを残した |
