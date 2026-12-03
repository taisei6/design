---
title: Pressable
nav: Pressable
lead: 自作のボタンを作るための基本部品。既存のボタンで足りないときだけ使う。
order: 1112
group: Primitives
updated: 2026-12-03
---

## よい使い方

押せる部品（Pressable）は、見た目を自分で決めたボタンや、押せる要素を作るための基本部品だ。HTML の `<button>` と同じように働き、Atlassian のフォーカスの枠、操作の記録（analytics）、見た目の書き方が入っている。たとえば、押すと色を選ぶ画面が開く色の四角や、押すと詳しい中身が出る簡単なカードを作れる。

### 既存のボタンや部品で足りるなら、そちらを使う

押せる部品は、[Button](/design/components/button/) や [Menu](/design/components/menu/) などの既存の部品を、決まった範囲の調整でも合わせられないときだけ使う。既存の部品を使うほうが速く、見た目もそろい、変更にも付いていける。——Convention

既存の部品（ボタンなど）を作り直すために使わない。見た目と動きがアプリの中でばらばらになる。——Convention

### 押せることがわかる見た目にする

自作のボタンは、押せるように見せる。見た目、まわりの文脈、ラベルなどの手がかりで、押せる要素だとすぐわかるようにする。マウスを重ねたとき（`:hover`）と押したとき（`:active`）の見た目も付ける。——Convention

### ページの中の操作に使い、移動には使わない

押せる部品は、ダイアログを開く、フォームを送るなど、ページの中の操作に使う。別のページへ移るものは、HTML の `<a>` を出す部品（[Link](/design/components/link/)、または自作なら [Anchor](/design/components/primitives/anchor/)）で作る。——Convention

押せる部品に下線を付けない。リンクに見え、「新しいウィンドウで開く」のようなリンクにしかできない操作ができると思わせてしまう。——Convention

## 詳細

### 部品の構成

| 部分 | 決まり |
|---|---|
| 押せる範囲 | 24×24px 以上。WCAG の Target Size (Minimum)（AA）の例外に当たるときを除く |
| フォーカスの枠 | 初めから入っていて、キーボードで選んだときに出る |
| 読み上げのラベル | いつも付ける。押すと何が起きるかを伝える |

——Convention

### 見えるラベルがないときは、目に見えない文字で名前を付ける

アイコンだけのボタンのように見えるラベルがないときは、[Visually hidden](/design/components/visually-hidden/) でボタンの中に名前を入れる。`aria-label` より向く。`aria-label` は、読み上げによっては別の言語に翻訳されないためだ。目で見る人のために、[Tooltip](/design/components/tooltip/) で同じ情報を出すことも考える。——Convention

### フォーカスの枠を足さない

押せる部品は、Tab の順に入り、初めからフォーカスの枠が付いている。ほかのフォーカスの見た目を足す必要はない。——Convention

### 押せなくすることは避ける

押せなくした（disabled）ボタンは、Tab の順から外れ、アクセシビリティの問題になる。できるだけ押せなくしない。代わりに、確かめの知らせなどで、どうすれば進めるかを示す。押せなくするときは、その見た目を条件で付ける。——Convention

### 動きは、見た目と働きで選ぶ

押せる部品には、初めは動きがない。いろいろな要素に使うためだ。——Convention

| 見た目と働き | 当てる動きのトークン |
|---|---|
| ボタンに見え、ボタンとして働く | 地の色の変化に `motion.button.hovered`（ふつうとマウスを重ねたとき）と `motion.button.pressed`（押したとき）。地の色の変化にだけ当てる |
| リストの項目に見え、項目として働く（横のナビのリンク、メニューの項目など） | `motion.listitem.hovered`（50ms）、`motion.listitem.pressed`（100ms）、`motion.listitem.selected`（100ms）。選んだ項目に重ねたときは hovered、選んだ項目を押したときは pressed |
| どちらでもない（カードなど） | 意味の合う動きのトークンがあればそれを、なければ基本の動きのトークン（`motion.duration.*`、`motion.easing.*`）で作る |

リストの項目は、並んだ項目の上を素早く動くので、短くきびきびした動きにする。フォーカスの枠は動かさない。フォーカスはすぐに出す。ボタンの動きを付けられる [Button](/design/components/button/) が使えるなら、そちらを使う。——Convention

### `type` は初めから `button`

押せる部品は、HTML の属性をそのまま `<button>` に渡す。`type` は初めから `button` で、フォームを思わず送らないようになっている。——Convention

### 言葉の書き方

- 文の頭と固有名詞だけを大文字にする（sentence case）。ほかの大文字は見た目の指定（`text-transform`）で付ける。——Convention
- 押すと何が起きるかを、短く、動詞で、はっきり書く。たとえば「黄色」ではなく「課題の色を黄色に変える」。——Convention
- ほかは [Button](/design/components/button/) の言葉の決まりと、[Content](/design/foundations/content/) に従う。——Convention

## 媒体ごとの違い

### Web・Wiki

部品としては使わない。アプリを作るときに従う。——Draft

ルールブックと Wiki で自作のボタン（`<button>`）を置くときも、決まりは同じだ。24×24px 以上、ラベルを付ける、下線を付けない、移動には `<a>` を使う。フォーカスの枠は base.css の `:focus-visible` がすでに付けているので、足さない。——Draft

### スライド

使わない。

### 印刷する文書

使わない。

## 値

| トークン | 値 | tokens.css |
|---|---|---|
| `motion.button.hovered` | `background-color` と `border-color` に 150ms、`cubic-bezier(0.4, 1, 0.6, 1)` | `--motion-button-hovered` |
| `motion.button.pressed` | 同上（150ms） | `--motion-button-pressed` |
| `motion.listitem.hovered` | `background-color`、`border-color`、`color`、`text-decoration-color` に 50ms、`cubic-bezier(0.4, 1, 0.6, 1)` | `--motion-listitem-hovered` |
| `motion.listitem.pressed` | 同上（100ms） | `--motion-listitem-pressed` |
| `motion.listitem.selected` | 同上（100ms） | `--motion-listitem-selected` |

時間と曲線の部品は、tokens.css の `--motion-duration-*` と `--motion-easing-out-practical`（`cubic-bezier(0.4, 1, 0.6, 1)`）にある。値は `@atlaskit/tokens` 20.15.0 の `token-default-values` による。

## 根拠と出典

- [Atlassian Design System — Pressable（Usage）](https://atlassian.design/components/primitives/pressable/usage)：使う場面、部品の構成、アクセシビリティ、押せる見た目、動き、移動に使わない、言葉
- [Atlassian Design System — Pressable（Examples）](https://atlassian.design/components/primitives/pressable/examples)：状態の見た目、動き、押せなくする、ラベル、`type`
- [WCAG 2.2 — 2.5.8 Target Size (Minimum)](https://www.w3.org/TR/WCAG22/#target-size-minimum)：24×24px
- Atlassian の `@atlaskit/tokens` 20.15.0（`dist/cjs/artifacts/token-default-values.js`）：動きの値

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Pressable をトレースした |
