---
title: Link
nav: Link
lead: 押すと、サイトの中の別の場所や、ほかのサイトへ移る。
order: 702
group: Navigation
updated: 2026-12-03
---

## よい使い方

リンク（link）は「移動」の部品である。ページの別の場所や別のページへ移るときに使う。ファイルのダウンロードや、電話番号・メールアドレスにも使える。

### 移動にはリンク、動作にはボタン

URL が変わるならリンク、その場で何かが起きる（送る、開くなど）ならボタンにする。支援技術は両者を別のものとして扱うので、入れ替えない。——Convention

### 文中のリンクは、色と下線の両方で示す

ふつうのリンク（default）は、文字の色と下線で示す。Atlassian は青い文字に下線を付ける。ルールブックでは、文字は灰（`--color-link`）にして、下線で見分ける。マウスを重ねると、下線が橙の 2px になる。まわりの文と見分けられることは、アクセシビリティの要件である。文の中では、下線のない控えめなリンク（subtle）を使わない。——Standard

### 控えめなリンクは、まわりでリンクとわかるときだけ

ナビやパンくずのように、置き場所からリンクだとわかるときだけ、控えめなリンクにする。そういう場所では、ふつうのリンクにしない。——Convention

### 行き先がわかる言葉にリンクを張る

「こちら」「詳しくはこちら」のようなあいまいな言葉にリンクを張らない。リンクの文字だけを読んでも、行き先がわかるようにする。——Convention

### 新しい窓で開くのは、必要なときだけ

新しい窓やタブで開くと、読む人が戸惑う。次のときだけにする。——Convention

- いまの作業や場所を失うおそれがあるとき
- そのサイトやアプリの外へ出るとき

新しい窓で開くリンクには、印のアイコンを付ける。スクリーンリーダーには、目に見えない注意書きで伝える。印を付けたくないなら、新しい窓で開くこと自体を考え直す。——Convention

## 詳細

### 部分

| 部分 | 役割 |
|---|---|
| ラベル | 行き先や目的を書いた文字 |
| アイコン（任意） | 新しい窓で開くときに自動で付く印 |

### 種類

| 種類 | 見た目 | 使う場所 |
|---|---|---|
| ふつう（default） | `--color-link`、下線あり | 文の中、ほとんどの場所 |
| 控えめ（subtle） | `--color-text-subtle`、ふだんは下線なし。マウスを重ねると下線 | ナビ、パンくずなど、置き場所でリンクとわかるところ |
| 反転（inverse） | `--color-text-inverse` | 濃い地の上 |

Atlassian は、訪れたことのあるリンクを `--color-link-visited`（紫）にする。ルールブックでは、訪問済みもふつうのリンクと同じ灰にする（文字に色を付けない）。反転のリンクは、コントラストが足りなくなるので訪問済みの色を付けない。——Convention

リンクは、まわりの文字の書体と大きさを受け継ぐ。文の中では、必要なら次の行に折り返す。——Convention

### 文字は 12px より小さくしない

小さい文字は読みにくく、押しにくい。——Convention

### 言葉の書き方

- 同じページの中で、同じリンクの文字をくり返さない。——Convention
- ダウンロードになるリンクは、そう書く。何が落ちてくるかと、ファイルの形式と大きさも書く。——Convention
- 要らないリンクを置かない。リンクが多いと、大事なことが埋もれる。——Convention
- 文の中では、行き先をはっきりさせるのに要る言葉だけにリンクを張る。文全体には張らない。短い句に張るほうが、語順の違うほかの言葉に訳すときにも扱いやすい。動詞は、行き先をより正しく表すときだけ含める（例：「Jira に登録する」の「Jira」だけに張ると、登録のページだとわからない）。——Convention
- 単独で置くリンク（ナビの項目など）は、句全体に張り、句読点を付けない。ボタンのラベルと同じ書き方にする。——Convention

### ほかの部品との使い分け

- ボタンの形をしたリンクが要るときは、リンクボタン（link button）を使う。——Convention
- カードのように、文字でないものをリンクにするときは、リンクの部品ではなく土台の要素（anchor）を使う。決まった種類のほかに見た目を変えたいときも、土台の要素で組み、アクセシビリティの決まりを守る。——Convention
- ナビの項目には、リンクではなく、ナビの骨格（[Navigation system](/design/components/navigation-system/)）のボタンや、メニューのリンクの項目（[Menu](/design/components/menu/)）を使う。——Convention
- 人が編集できる中身（文書の本文など）に置くリンクには、スマートリンク（smart link）を使う。——Convention

## 媒体ごとの違い

### このルールブック（Astro）

`src/styles/base.css` の `.prose a` で、本文のリンクを Atlassian のふつうのリンクと同じにしている。——Draft

- 色は `--color-link`、下線は 1px、文字からの距離 3px。マウスを重ねると、下線が橙（`--brand-orange`）の 2px になる。
- 訪問済みは `--color-link-visited`、押している間は `--color-link-pressed`、訪問済みで押している間は `--color-link-visited-pressed`。
- 外へ出るリンクにアイコンは付けず、同じ窓で開く。Atlassian の「新しい窓は必要なときだけ」に合っている。

本文の外にある移動の部品は、控えめなリンクにしている。左ナビ（`SideNav.astro`）は `--color-text-subtle`、目次（`Toc.astro`）は `--color-text-subtlest`（重ねると下線）、前後のページ（`Pager.astro`）は `--color-text` で、どれも下線を付けない。——Draft

### Wiki（Quartz）

本文のリンク（`article a`）は、`quartz/styles/custom.scss` でルールブックと同じ色・下線・訪問済みの色にしている。——Draft

- バックリンクやページの一覧のリンクは、控えめなリンク（`--color-text-subtle`、下線なし）にしている。
- マウスを重ねても、リンク先の中身を小さく見せる窓は出さない（Quartz の `enablePopovers: false`）。ユーザーが選んだ。——Convention
- 外へ出るリンクに「↗」のアイコンは付けない（`configuration.links.externalLinkIcon: false`）。リンクは同じ窓で開くので、「新しい窓で開く」印という Atlassian の意味に合わせた。ユーザーが選んだ。——Convention

### スライド

押せないので、リンクの色と下線を使わない。出典などの行き先は、URL を補足の文字で書く。——Draft

### 印刷する文書

文中のリンクは、色と下線をそのまま残す。紙では押せないので、大事な行き先は URL も書く。——Draft

## 値

| 名前 | 値 | 補足 |
|---|---|---|
| `--color-link` | `#505258` | ふつうのリンク |
| `--color-link-pressed` | `#292A2E` | 押している間 |
| `--color-link-visited` | `#505258` | 訪問済み。ふつうのリンクと同じ灰 |
| `--color-link-visited-pressed` | `#292A2E` | 訪問済みで押している間 |
| `--color-text-subtle` | `#505258` | 控えめなリンク |
| `--color-text-inverse` | `#FFFFFF` | 反転のリンク |
| 下線 | 1px、文字から 3px | このルールブックと Wiki の値。Atlassian は太さと距離を決めていない（ブラウザの既定） |

## 根拠と出典

- [Atlassian Design System — Link（Usage）](https://atlassian.design/components/link/usage)：使い方、アクセシビリティ、言葉の書き方、関係する部品
- [Atlassian Design System — Link（Migration guide）](https://atlassian.design/components/link/migration-guide)：決まった見た目のほかは anchor で組む
- [Atlassian Design System — Link（Examples）](https://atlassian.design/components/link/examples)：種類（ふつう・控えめ・反転・訪問済み）、新しい窓の印
- Atlassian の `@atlaskit/link` 5.1.8：各状態の色
- [WCAG 2.2 — 1.4.1 Use of Color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html)：色だけで伝えない
- [WCAG 2.2 Technique G200](https://www.w3.org/WAI/WCAG22/Techniques/general/G200)：新しい窓は必要なときだけ

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-02 | 初版。Atlassian の Link をトレースした。ルールブックと Wiki の今の形との違いを書いた |
| 2026-12-03 | Wiki の節を、Atlassian に合わせた Wiki の今の値（_wiki 8838820）に書き直した |
| 2026-12-03 | Atlassian と照合し、ナビの項目と編集できる中身でのリンクの使い分け、見た目を変えるときは anchor で組むこと、短い句に張る理由を足した |
| 2026-12-03 | Web の地を灰（`#EEEEEE`）にしたのに合わせ、値の表の明るいときの値を tokens.css の新しい値にした（[Color](/design/foundations/color/) の「Web の地は明るい灰」） |
| 2026-12-03 | 文字の濃さを 2 段にしたのに合わせ、`--color-text-subtle` の明るいときの値を `#505258` にした（[Color](/design/foundations/color/) の「文字の濃さは 2 段」） |
| 2026-12-03 | 青のアクセントをやめたのに合わせ、ふつうのリンクと訪問済みの色の説明を、灰の文字＋下線（重ねると橙の 2px）に書き直した（[Color](/design/foundations/color/) の「アクセントは橙の印だけ」） |
