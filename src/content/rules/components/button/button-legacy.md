---
title: Button (legacy)
nav: Button (legacy)
lead: 古い型のボタン。もうすぐ非推奨になる。新しいボタンの部品へ移る。
order: 101.7
group: Forms and inputs/Button
updated: 2026-12-03
---

Atlassian では、もうすぐ非推奨になる。代わりは [Button](/design/components/button/)、[Icon button](/design/components/button/icon-button/)、[Link button](/design/components/button/link-button/)、[Link icon button](/design/components/button/link-icon-button/)。新しく作るときは使わない。以下は、古いボタンが残っている場所を読むための決まりである。——Convention

## よい使い方

古いボタン（Button (legacy)）の使い方の決まりは、ほとんど新しい[ボタン](/design/components/button/)と同じである。主ボタンは1つの区画に1つ、動作にはボタン、移動にはリンク、押せなくしない。違うのは、1つの部品にリンクの形やアイコンだけの形まで入っていたことである。新しい部品では、それらが別の部品に分かれた。

### 主ボタンは1つの区画に1つ

主ボタンは、ページや区画でいちばん大事な動作に1つだけ使う。主ボタンが並ぶと、注意を取り合い、わかりにくい。アプリの上部の帯とダイアログの中は数えない。どの画面にも主ボタンが要るわけではない。——Convention

### 動作にはボタン、移動にはリンク

ボタンは、いまのページの中の何かに効く動作に使う。リンクは、別のページやページの中の場所へ移り、URL が変わる。`<button>` をリンクの代わりにしたり、その逆にしたりしない。支援技術は2つを別のものとして扱う。——Convention

### ボタンを押せなくしない

特にフォームでは、押せないボタンを使わない。押せないボタンは理由を伝えず、キーボードでフォーカスもできない。押せるままにして、確かめの文と誤りの文で何をすれば進めるかを伝える。——Convention

## 詳細

### 部分

| 部分 | 役割 |
|---|---|
| アイコン（任意） | たいていは要らない。意味がはっきり定まったアイコンのときだけ付ける |
| ラベル | 押すと何が起きるかを、動作の言葉で書く |

### アイコンだけのボタンに名前を付ける

アイコンだけのボタンには、`aria-label` で代わりの文を付ける。文字とアイコンを並べるときは、アイコンに名前を付けない。画面読み上げで同じ言葉が繰り返されるため。——Convention

新しい [Icon button](/design/components/button/icon-button/) では名前（label）が必須になり、目に見えない文としてボタンの中に置く。翻訳でき、読み上げでも読める。——Convention

### 押せないボタンにヒントを付けない

押せないボタンはタブキーで止まらず、マウスを重ねても、フォーカスしても、押しても反応しない。ヒントを付けても届かない。回避策を作らない。ヒントに書こうとした情報は、[ボタン](/design/components/button/)と同じ順で考える。欠かせない情報なら隠さず見せる。次にできることがないなら見せなくてよいかを考える。要るなら、押せないボタンを、同じ内容の文と、次の操作へのリンクに置き換える。——Convention

### 種類

| 種類 | 使う場面 |
|---|---|
| ふつう（default） | たいていの場面。区画の主な動作を表すほどは目立たない |
| 主（primary） | フォームの動作や、ページでいちばん強い呼びかけ |
| 控えめ（subtle） | 主ボタンと組にする二番目の動作（「やめる」など） |
| リンク（link） | 別のページへ移る。ふつうは同じ窓で開く。入力中の内容が失われるとき、または外のサイト（ヘルプの記事など）へ移るときだけ別に開く |
| 控えめなリンク（subtle link） | リンクのように動く控えめな形。色などの手がかりがなく、まわりの文脈だけで押せることを示すので、支援技術にとって使いにくい。慎重に使う |
| 注意（warning） | 大きな変化の前に、行動を求めるとき。確認のダイアログに多い |
| 危険（danger） | 消すなど、取り返しのつかない動作の最後の確認。確認のダイアログに多い |

### 状態

| 状態 | 見せ方 |
|---|---|
| 押せない（disabled） | タブキーで止まらないので、できるだけ使わない。特にフォームを送るボタンでは使わない |
| 選んだ（selected） | 選んでいることを示す |
| 読み込み中（loading） | ラベルを隠し、くるくる回る印（Spinner）を出す。幅はラベルがあるときのまま保つ |

### 間隔・幅・アイコン

間隔は、たいていの場面でふつう、表の中で詰めた形（compact）、パンくず（[Breadcrumbs](/design/components/breadcrumbs/)）で間隔なし（none）を使う。親の箱の幅いっぱいに広げられる。アイコンはラベルの前か後ろに置ける。ラベルを省くとアイコンだけのボタンになる。——Convention

### 寄せ方とラベルの書き方

寄せ方とラベルの書き方は、新しい[ボタン](/design/components/button/)と同じである。——Convention

### 動き方（開発の決まり）

- どの型のボタンも、ふつうは `<button>`、`href` があれば `<a>`、`component` を渡せばほかの要素を描く。どの要素でも、`<button>` と同じように見え、同じように動く。`role` は要素から決まり、渡すこともできる。——Convention
- 読み込み中の印は、ボタンの上に重ねる（overlay）。重ねている間は、押せない状態と同じく操作を止めるが、押せない状態ではない。フォーカスは外れず、付けたり外したりできる。マウスを重ねたときと押したときの見た目は出さない。——Convention
- 押せない状態にすると、フォーカスを外し、タブキーで止まらなくする（`<button>` の押せない状態と同じ動き）。——Convention
- 押したときの操作は、伝わる順の後半（bubble）で受ける（`onClickCapture` ではなく `onClick`）。どの要素でもいちばん同じに動く。押せない状態では、どちらでも呼ばれない。——Convention

### 色や形を独自に変えるボタン

独自の色や形のためのボタン（CustomThemeButton）は使わない。使いにくく、速さにも問題がある。新しい版のボタンはデザイントークンを使うので、テーマとダークモードが最初から効く。——Convention

### 新しいボタンへの移り方

Atlassian は、古いボタンを新しい部品へ移す手引きと、自動で書き換える道具（codemod）を用意している。古いボタンは次のように移る。——Convention

| 古いボタン | 移る先 |
|---|---|
| 文字と任意のアイコン | [Button](/design/components/button/) |
| リンクのように動くボタン | [Link button](/design/components/button/link-button/) |
| アイコンだけ | [Icon button](/design/components/button/icon-button/) |
| アイコンだけのリンク | [Link icon button](/design/components/button/link-icon-button/) |
| 文の中のリンク | [Link](/design/components/link/) |
| 独自のボタン（`style`、`css` を使うもの） | [Pressable](/design/components/primitives/pressable/) で作る |
| 独自のリンク | [Anchor](/design/components/primitives/anchor/) で作る |
| リンクでない要素に付けた link・subtle link の見た目 | 意味の正しいボタンかリンク、または Link か Anchor にする |
| 読み込み中のための重ね（overlay） | 新しいボタンの読み込み中の状態（`isLoading`）にする |

すべての古いボタンに、1対1の移る先があるわけではない。移せないものは、当面は古いボタンを使い続け、Atlassian の知らせを待つ。新しいボタンでは、アイコンのまわりの余白が少し変わっている（意図した変更）。——Convention

## 媒体ごとの違い

### Web・Wiki

使わない。新しい[ボタン](/design/components/button/)に従う。——Draft

### スライド

使わない。

### 印刷する文書

使わない。

## 値

値は写さない。新しい[ボタン](/design/components/button/)の値を使う。——Draft

## 根拠と出典

- [Atlassian Design System — Button (legacy)（Usage）](https://atlassian.design/components/button/button-legacy/usage)：非推奨の予告、使い方、アクセシビリティ、フォーカス、寄せ方、ラベル、動き方
- [Atlassian Design System — Button (legacy)（Examples）](https://atlassian.design/components/button/button-legacy/examples)：種類、状態、間隔、幅、アイコン、CustomThemeButton
- [Atlassian Design System — Button (legacy)（Migration guide）](https://atlassian.design/components/button/button-legacy/migration-guide)：移る先、自動で移せないもの、見た目の変化

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Button (legacy) をトレースした |
