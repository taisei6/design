---
title: Design tokens explained
nav: Design tokens explained
group: Tokens
lead: デザイントークンとテーマとは何か。名前の読み方と、トークンの選び方。
order: 1.1
updated: 2026-12-03
---

Atlassian は、色、面、余白などの見た目の土台を、トークンで当てるように切り替えている。このページは、その考え方を決める。tokens.css の組み立ては [Tokens](/design/foundations/tokens/) にある。

## よい使い方

### 値ではなく意味で選ぶ

名前と説明が、その場面の用途に合うトークンを使う。色がちょうど同じに見える、という理由だけで選ばない。いまの見た目が合っていても、ほかのテーマに切り替えると崩れる。——Convention

| よい例 | 避ける例 |
|---|---|
| 成功のアイコンに `color.icon.success` を使う | 緑がちょうど合うので、別の用途の緑のトークンを使う |

### 一覧から探し、使い方は土台のページで確かめる

トークンは、一覧（All tokens）で名前と説明を見て探す。迷うときは、選ぶ手助けの道具（Token picker）を使う。色、面、余白の使い分けは、それぞれの土台のページで確かめる。——Convention

私たちの一覧は [tokens.css](/design/tokens.css) だ。使い分けは [Color](/design/foundations/color/)、[Elevation](/design/foundations/elevation/)、[Spacing](/design/foundations/spacing/) にある。——Draft

## 詳細

### デザイントークンとは

デザイントークンは、名前と値の組だ。小さく、何度も使う決めごとを1つずつ表す。色、文字の形、空きの単位、決まった用途の動きも、トークンにできる。——Convention

たとえば、アイコンの緑を何種類もの緑から選ぶかわりに、`color.icon.success` を当てる。そうすれば、同じ用途のアイコンが、どのアプリでも同じ色になる。——Convention

### テーマとは

テーマ（theme）は、ある見た目を作るための、トークンの値の組だ。同じ名前のまま値の組を切り替えると、全体の見た目が変わる。明るいとき、ダーク、高コントラストは、色のテーマの例だ。色以外のテーマもある。詰めた表示と広い表示、動きを減らす表示、文字の設定などだ。——Convention

私たちのダークの値は、tokens.css の `:root[data-color-mode="dark"]` にある。Atlassian と同じく、`<html>` の `data-color-mode` で切り替える。詳しくは [Color](/design/foundations/color/) のダークモードの節にある。——Convention

### トークンを使う理由

- ダークモードのような全体のテーマ、画面の幅に合わせた表示、人ごとの設定ができる。——Convention
- 決めることが減り、デザインと開発のあいだの受け渡しが楽になる。——Convention
- 見た目の決まりが変わっても、1か所を直せば全体が変わる。値を探して置き換えて回らなくてよい。——Convention
- 移行を速める道具がある（[Migrate to tokens](/design/foundations/tokens/migrate-to-tokens/)）。——Convention
- 新しい見た目の土台は、トークンで届く。見た目がそろう。——Convention

### 名前の読み方

トークンの名前は、使い方を表す。名前の各部分が、使い方の1つの面を表す。名前を読めれば、デザインでもコードでも、合うトークンを早く見つけられる。——Convention

| 部分 | 意味 | 例 |
|---|---|---|
| 土台（foundation） | どの種類の決めごとか | `color`、`elevation`、`space`、`motion` |
| 対象（property） | どの要素に当てるか | `text`、`background`、`border`、`icon`、`surface` |
| 補足（modifier） | 役割、強さ、操作の状態 | `danger`、`subtle`、`bold`、`hovered`、`pressed` |

補足はないこともある。たとえば `color.text` は、ふつうの本文の色だ。補足が2つ以上続くときは「役割 → 強さ → 状態」の順に並ぶ（`color.background.danger.bold.hovered`）。——Convention

同じトークンでも、環境や道具によって名前の見た目が変わる。私たちの CSS での書き方は [Tokens](/design/foundations/tokens/) の「名前の書き方」にある。——Convention

### 操作の状態は名前の最後に付ける

マウスを重ねたときは `-hovered`、押したときは `-pressed` を、元の名前の最後に付ける（`--color-background-brand-bold-hovered`）。状態ごとに別の値を選ぶのではなく、元のトークンと組で使う。——Convention

### トークンの種類

| 種類 | 何に使うか | このルールブックの該当ページ |
|---|---|---|
| 色（color） | 文字、リンク、アイコン、背景、線、覆い（blanket）、グラフ、読み込み中の仮の形（skeleton） | [Color](/design/foundations/color/) |
| 面（elevation） | 見た目の面の高さと影 | [Elevation](/design/foundations/elevation/) |
| 透明度（opacity） | 使えない画像、読み込み中の下にある内容 | [Tokens](/design/foundations/tokens/) の「値」 |
| 余白（space） | 要素どうしの縦と横の間。いろいろな場面で使う | [Spacing](/design/foundations/spacing/) |
| 文字（typography） | すべての文字の型の書体、大きさ、太さ、行送り | [Typography](/design/foundations/typography/) |
| 動き（motion） | 動きの時間、加速の曲線、変わる性質 | [Motion](/design/foundations/motion/) |

色のトークンの例は、ふつうの本文の色（`color.text`）や、危険なボタンにマウスを重ねたときの地だ。余白のトークンは、決めることを減らし、ページの中の間をそろえる。——Convention

### 透明度は2つだけ

透明度のトークンは2つある。使えない状態の押せる画像（使えない顔写真など）には `opacity.disabled` を使う。読み込み中の印の下にある内容には `opacity.loading` を使う。——Convention

## 媒体ごとの違い

### Web・Wiki

上のとおり。tokens.css の役割の名前とコメントを読んで選ぶ。——Draft

### スライド

上のとおり。Figma で色や文字を選ぶときも、値ではなく役割の名前で選ぶ（[Use tokens in design](/design/foundations/tokens/use-tokens-in-design/)）。——Draft

### 印刷する文書

上のとおり。明るいときの値だけを使う。——Draft

## 値

このページで新しく使う値はない。透明度の値は [Tokens](/design/foundations/tokens/) の「値」にある。ほかの値は [tokens.css](/design/tokens.css) にある。

## 根拠と出典

- [Atlassian Design System — Design tokens explained](https://atlassian.design/foundations/tokens/design-tokens)：トークンとテーマとは何か、使う理由、名前の読み方、意味で選ぶ、トークンの種類と例、透明度

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Design tokens explained をトレースした。名前の読み方、操作の状態、テーマ、トークンの種類、透明度は [Tokens](/design/foundations/tokens/) から移した |
