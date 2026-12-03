---
title: Tokens
nav: Overview
group: Tokens
lead: 色・余白・文字などの決めごとに名前を付けて、1か所にしまう仕組み。部品やページは値ではなく名前で使う。
order: 1
updated: 2026-12-03
---

デザイントークン（design token）は、名前と値の組だ。「本文の色」「危険なボタンにマウスを重ねたときの地」のような小さな決めごとを1つずつ名前にし、1か所（[tokens.css](/design/tokens.css)）にしまう。部品やページはその名前を使う。値を変えるときは1か所を直せば、全体が変わる。

このページには、トークンの一覧の場所と、tokens.css の組み立て（3段と名前の書き方）を置く。考え方と使い方は、次の4つのページで決める。

| ページ | 決めること |
|---|---|
| [Design tokens explained](/design/foundations/tokens/design-tokens/) | トークンとテーマとは何か、名前の読み方、選び方、トークンの種類 |
| [Use tokens in code](/design/foundations/tokens/use-tokens-in-code/) | コードでのテーマの準備、トークンの書き方、予備の値の扱い、最新に保つ道具 |
| [Use tokens in design](/design/foundations/tokens/use-tokens-in-design/) | Figma でトークンを使う、アプリの中で新しい値を確かめる |
| [Migrate to tokens](/design/foundations/tokens/migrate-to-tokens/) | 古い値をトークンに置き換える手順 |

## よい使い方

### トークンは一覧から探す

Atlassian は、すべてのトークンを一覧（All tokens）にまとめ、検索と絞り込みができるようにしている。どれを選ぶか迷うときのために、選ぶ手助けの道具（Token picker）もある。——Convention

私たちの一覧は [tokens.css](/design/tokens.css) だ。役割の名前と、横のコメントを読んで選ぶ。——Draft

### 値ではなく意味で選ぶ

「色がちょうど同じに見える」という理由でトークンを選ばない。いまの見た目が合っていても、ダークモードなど別のテーマに切り替えると崩れる。名前と説明が、その場面の用途に合うものを選ぶ。詳しくは [Design tokens explained](/design/foundations/tokens/design-tokens/) にある。——Convention

### 生の値を書かない

部品やページの CSS に `#1868DB` や `16px` を直接書かない。合うトークンを探して、その名前で書く。置き換えの手順は [Migrate to tokens](/design/foundations/tokens/migrate-to-tokens/) にある。——Convention

### 合うトークンがないときは、作らずに確かめる

合うトークンがないとき、似た値のトークンを無理に当てはめない。Atlassian も、合うトークンがない値は無理に置き換えずに残すとしている。私たちは、まず出典（Atlassian のページ、@atlaskit/tokens）にその役割の名前と値があるかを確かめる。あれば tokens.css に足してから使う。なければ、その場では生の値のまま残し、理由をコメントに書く。——Draft

### 予備の値を書かない

`var(--color-text, #292A2E)` のように、トークンの後ろに予備の値（fallback）を書かない。Atlassian は、予備の値を移行のときだけの手段とし、いまは勧めていない。移行が終わったら消す。CSS が小さくなり、手間も減るためだ。詳しくは [Use tokens in code](/design/foundations/tokens/use-tokens-in-code/) にある。——Convention

## 詳細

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

### 名前の読み方、テーマ、トークンの種類

名前の各部分の意味、操作の状態の付け方、テーマ、トークンの種類、透明度の使い分けは、[Design tokens explained](/design/foundations/tokens/design-tokens/) にある。古い値の置き換えは [Migrate to tokens](/design/foundations/tokens/migrate-to-tokens/) にある。——Convention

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

- [Atlassian Design System — Tokens](https://atlassian.design/foundations/tokens)：トークンは決めごとを1か所にしまう仕組み。一覧（All tokens）と選ぶ手助けの道具（Token picker）、下の4つのページ
- [Atlassian Design System — Design tokens explained](https://atlassian.design/foundations/tokens/design-tokens)：名前の読み方（foundation・property・modifier）、テーマ、意味で選ぶ、トークンの種類、透明度
- [Atlassian Design System — Use tokens in code](https://atlassian.design/foundations/tokens/use-tokens-in-code)：`data-color-mode` での切り替え、予備の値を使わない、合うトークンがないときは無理に当てない
- [Atlassian Design System — Use tokens in design](https://atlassian.design/foundations/tokens/use-tokens-in-design)：Figma のライブラリでトークンを使う
- [Atlassian Design System — Migrate to tokens](https://atlassian.design/foundations/tokens/migrate-to-tokens)：生の値を置き換える、自動の候補は人が見直す
- [@atlaskit/tokens 20.15.0](https://www.npmjs.com/package/@atlaskit/tokens)（Apache-2.0）：透明度の値（`dist/esm/artifacts/themes/atlassian-light.js`、`atlassian-dark.js`）

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-02 | 初版。Atlassian の Tokens（Design tokens explained、Use tokens in code、Use tokens in design、Migrate to tokens）をトレースした |
| 2026-12-03 | Atlassian と照合し、Tokens の下に4つのページを分けた。名前の読み方、操作の状態、テーマ、トークンの種類、透明度の使い分けを Design tokens explained へ、古い値の置き換えを Migrate to tokens へ移した。トークンの一覧から探す決まりを足した |
