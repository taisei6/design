---
title: Tokens
nav: Tokens
lead: 色・余白・文字などの決めごとに名前を付けて、1か所にしまう仕組み。部品やページは値ではなく名前で使う。
order: 1
updated: 2026-12-02
---

## よい使い方

デザイントークン（design token）は、名前と値の組だ。「本文の色」「危険なボタンにマウスを重ねたときの地」のような小さな決めごとを1つずつ名前にし、1か所（[tokens.css](/design/tokens.css)）にしまう。部品やページはその名前を使う。値を変えるときは1か所を直せば、全体が変わる。

### 値ではなく意味で選ぶ

「色がちょうど同じに見える」という理由でトークンを選ばない。いまの見た目が合っていても、ダークモードなど別のテーマに切り替えると崩れる。名前と説明が、その場面の用途に合うものを選ぶ。——Convention

### 生の値を書かない

部品やページの CSS に `#1868DB` や `16px` を直接書かない。合うトークンを探して、その名前で書く。——Convention

### 合うトークンがないときは、作らずに確かめる

合うトークンがないとき、似た値のトークンを無理に当てはめない。Atlassian も、合うトークンがない値は無理に置き換えずに残すとしている。私たちは、まず出典（Atlassian のページ、@atlaskit/tokens）にその役割の名前と値があるかを確かめる。あれば tokens.css に足してから使う。なければ、その場では生の値のまま残し、理由をコメントに書く。——Draft

### 予備の値を書かない

`var(--color-text, #292A2E)` のように、トークンの後ろに予備の値（fallback）を書かない。Atlassian は、予備の値を移行のときだけの手段とし、いまは勧めていない。移行が終わったら消す。CSS が小さくなり、手間も減るためだ。——Convention

## 詳細

### 名前の読み方

トークンの名前は、使い方を表す。名前の各部分が、使い方の1つの面を表す。——Convention

| 部分 | 意味 | 例 |
|---|---|---|
| 土台（foundation） | どの種類の決めごとか | `color`、`elevation`、`space`、`motion` |
| 対象（property） | どの要素に当てるか | `text`、`background`、`border`、`icon`、`surface` |
| 補足（modifier） | 役割、強さ、操作の状態 | `danger`、`subtle`、`bold`、`hovered`、`pressed` |

補足はないこともある。たとえば `color.text` は、ふつうの本文の色だ。補足が2つ以上続くときは「役割 → 強さ → 状態」の順に並ぶ（`color.background.danger.bold.hovered`）。——Convention

### 3段に分ける

tokens.css は、値を3段に分けて書く。部品やページが使うのは2段目と3段目だけだ。——Convention

| 段 | 何を書くか | 例 | 使う所 |
|---|---|---|---|
| 1. 素の値（primitive） | 数や色そのもの。Atlassian のパレット | `--blue-700`、`--neutral-1000`、`--space-4` | 直接は使わない |
| 2. 役割（semantic） | 何に使うかの名前 | `--color-text`、`--color-link`、`--gap-paragraph` | 部品、ページ |
| 3. 部品（component） | その部品だけの値 | `--slide-font-title`、`--slide-highlight-border` | その部品の中だけ |

役割の段は、素の値を `var()` で指す。1段目の値を直接書かない。部品の段は、各部品の CSS（スライドなら [slides.css](/design/slides.css)）に置き、tokens.css には置かない。——Convention

### 名前の書き方

Atlassian のトークン名の「.」を「-」に変えて、CSS の変数名にする。土台の名前（`color`、`elevation` など）は残す。——Convention

| Atlassian の名前 | Atlassian の CSS | 私たちの CSS |
|---|---|---|
| `color.text.subtle` | `--ds-text-subtle` | `--color-text-subtle` |
| `color.background.brand.bold` | `--ds-background-brand-bold` | `--color-background-brand-bold` |
| `color.border.focused` | `--ds-border-focused` | `--color-border-focused` |
| `elevation.surface.sunken` | `--ds-surface-sunken` | `--elevation-surface-sunken` |

Atlassian の CSS は `--ds-` を頭に付け、`color.` を落とす。私たちは頭の印を付けず、土台の名前を残す。色の名前と、ほかの土台（余白、動きなど）の名前がぶつからないようにするためだ。——Draft

いまの tokens.css で Atlassian の名前に合わせているのは、色（`--color-*`）と面（`--elevation-*`）だけだ。余白（`--space-*`、`--gap-*`）、文字（`--font-*`）、骨格（`--layout-*`）は、私たちが付けた名前のまま使っている。——Draft

### 操作の状態は名前の最後に付ける

マウスを重ねたときは `-hovered`、押したときは `-pressed` を、元の名前の最後に付ける（`--color-background-brand-bold-hovered`）。状態ごとに別の値を選ぶのではなく、元のトークンと組で使う。——Convention

### テーマ

テーマ（theme）は、トークンの値の組だ。同じ名前のまま値の組を切り替えると、全体の見た目が変わる。明るいとき、ダーク、高コントラストは、色のテーマの例だ。色以外のテーマもある。詰めた表示と広い表示、動きを減らす表示、文字の設定などだ。——Convention

私たちのダークの値は、tokens.css の `:root[data-color-mode="dark"]` にある。Atlassian と同じく、`<html>` の `data-color-mode` で切り替える。詳しくは [Color](../color/) のダークモードの節にある。——Convention

### トークンの種類

| 種類 | 何に使うか | このルールブックの該当ページ |
|---|---|---|
| 色（color） | 文字、リンク、アイコン、背景、線、覆い（blanket）、グラフ、読み込み中の仮の形（skeleton） | [Color](../color/) |
| 面（elevation） | 面の高さと影 | [Elevation](../elevation/) |
| 透明度（opacity） | 使えない画像、読み込み中の下にある内容 | このページの「値」 |
| 余白（space） | 要素どうしの縦と横の間 | [Spacing](../spacing/) |
| 文字（typography） | 書体、大きさ、太さ、行送り | [Typography](../typography/) |
| 動き（motion） | 動きの時間、加速の曲線、変わる性質 | [Motion](../motion/) |

### 透明度は2つだけ

透明度のトークンは2つある。使えない状態の押せる画像（使えない顔写真など）には `opacity.disabled` を使う。読み込み中の印の下にある内容には `opacity.loading` を使う。——Convention

### 古い値をトークンに置き換える

古いページや部品の生の値は、1つずつ合うトークンに置き換える。Atlassian は置き換えの候補を自動で出す道具を持つが、候補は必ず人が見直す、としている。置き換えたら、明るいときとダークの両方で確かめる。——Convention

## 媒体ごとの違い

### Web・Wiki

tokens.css を読み込み、`var(--color-text)` のように役割の名前で書く。部品だけの値は、その部品の CSS に置く。——Draft

### スライド

slides.css の `--slide-*` は、部品の段のトークンだ。tokens.css の役割を指して作る。Figma で色や文字を選ぶときも、値ではなく役割の名前で選ぶ。Atlassian は、Figma のライブラリにトークンをスタイルとして入れて使っている。——Draft

### 印刷する文書

明るいときの値だけを使う。名前の付け方は Web と同じ。——Draft

## 値

### 透明度

明るいときとダークで同じ値。

| 名前 | 値 | Atlassian の名前 |
|---|---|---|
| `--opacity-disabled` | 0.4 | `opacity.disabled` |
| `--opacity-loading` | 0.2 | `opacity.loading` |

ほかの値は [tokens.css](/design/tokens.css) にある。

## 根拠と出典

- [Atlassian Design System — Tokens](https://atlassian.design/foundations/tokens)：トークンは決めごとを1か所にしまう仕組み
- [Atlassian Design System — Design tokens explained](https://atlassian.design/foundations/tokens/design-tokens)：名前の読み方（foundation・property・modifier）、テーマ、意味で選ぶ、トークンの種類、透明度
- [Atlassian Design System — Use tokens in code](https://atlassian.design/foundations/tokens/use-tokens-in-code)：`data-color-mode` での切り替え、予備の値を使わない、合うトークンがないときは無理に当てない
- [Atlassian Design System — Use tokens in design](https://atlassian.design/foundations/tokens/use-tokens-in-design)：Figma のライブラリでトークンを使う
- [Atlassian Design System — Migrate to tokens](https://atlassian.design/foundations/tokens/migrate-to-tokens)：生の値を置き換える、自動の候補は人が見直す
- [@atlaskit/tokens 20.15.0](https://www.npmjs.com/package/@atlaskit/tokens)（Apache-2.0）：透明度の値（`dist/esm/artifacts/themes/atlassian-light.js`、`atlassian-dark.js`）

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-02 | 初版。Atlassian の Tokens（Design tokens explained、Use tokens in code、Use tokens in design、Migrate to tokens）をトレースした |
