---
title: ESLint plugin
nav: ESLint plugin
lead: Atlassian の部品とトークンを正しく使っているかを、コードの段階で確かめる道具。
order: 1302
group: Tooling
updated: 2026-12-03
---

## よい使い方

ESLint plugin（`@atlaskit/eslint-plugin-design-system`）は、Atlassian の部品とトークンを使うときに欠かせない決まりの集まりだ。コードを書いている間に、決まりから外れた所を知らせる。直し方を自動で当てたり、提案したりする決まりもある。

決まりの一つ一つは Atlassian の一覧にある。ここでは表を写さず、決まりが何を守らせようとしているかを、まとまりごとに書く。

### すすめられた決まりを入れる

決まりには、Atlassian がすすめるもの（recommended）がある。まず、すすめられた決まりを入れる。——Convention

### 値はトークンで書く

決まったままの値ではなく、トークンを使わせる決まりがある。——Convention

- `ensure-design-token-usage`：色は必ずトークンにする。テーマを切り替えたとき、画面の一部だけがテーマに付いてこない事故を防ぐ。余白と形のトークンも強くすすめる。
- `use-tokens-space`、`use-tokens-typography`、`use-tokens-shape`、`use-tokens-motion`：余白、文字、形、動きをトークンで書く。
- `no-deprecated-design-token-usage`、`no-unsafe-design-token-usage`：廃止されたトークンを使わない。トークンの使い方を、その場で確かめられる形にする。

### 余白は外側に付けず、親が `gap` で決める

`no-margin` は、外側の余白（margin）を使うと知らせる。外側の余白で間を決めた部品は、ほかの場所で使い回せず、組み立ての仕組みを壊す。間は、親の flex や grid の `gap` で決める。そのほうが崩れにくい。——Convention

### 向きは論理的な名前で書く

`no-physical-properties` は、物理的な向き（左右、上下）の性質を、論理的な性質（logical properties）に直す。物理的な向きは、違う書き方の向きや言語を正しく扱えないからだ。——Convention

### HTML の要素を直接使わず、部品を使う

`no-html-button`、`no-html-anchor`、`no-html-heading`、`no-html-checkbox` などは、HTML の要素を直接使わず、Atlassian の部品（[Button](/design/components/button/)、[Link](/design/components/link/)、[Heading](/design/components/heading/) など）を使うようにすすめる。`prefer-primitives` は、基本部品（[Primitives](/design/components/primitives/overview/)）に置き換えられそうな所を知らせる。これは学びと発見のためだけの決まりだ。——Convention

### 読み上げの名前を付ける

アイコンのラベル（`icon-label`）、アイコンだけのボタンの名前（`no-empty-icon-button-label`）、ポップアップ・横から出る板・ボタンの組・札の組・メニューの区画の名前（`use-popup-label`、`use-drawer-label`、`use-button-group-label`、`use-tag-group-label`、`use-menu-section-title`）など、読み上げの名前を付けさせる決まりがある。`use-visually-hidden` は、目に見えない文字に [Visually hidden](/design/components/visually-hidden/) を使わせる。——Convention

### 入力欄の決まり

`no-placeholder` は、入力欄の中の薄い文字（placeholder）を使わせない。形式などの説明は、入力欄に結び付けた補足の文で出す。`no-readonly-or-disabled-inputs` は、読むだけ・使えない入力欄を避けさせる。ふつうは、もっと使いやすい形に置き換えられる。——Convention

### 動きの決まり

動きのトークンを使う（`use-tokens-motion`）、動きの省略形を分けてトークンに置き換えやすくする（`expand-motion-shorthand`）、幅・高さ・余白・線の太さを動かさない（`no-layout-property-animation`）、空間の動きには動きを減らす代わりを用意する（`require-reduced-motion`）、外の動きの道具を使わない（`no-third-party-motion`）、古い動きの部品を使わない（`no-legacy-motion-components`）。——Convention

### 重ね表示の決まり

`z-index` を 10 より大きくしない（`no-global-z-index`）。重なりの順は、ブラウザーの最前面の層（top layer）が受け持つ。外の重ね表示やフォーカスを閉じ込める道具を使わない（`no-third-party-layering`、`no-third-party-focus-traps`）。HTML の `popover` や `<dialog>` を直接使わない（`no-native-popover-or-dialog`）。——Convention

### ドラッグ＆ドロップの決まり

ブラウザーのドラッグ＆ドロップを直接使わず、[Pragmatic drag and drop](/design/components/pragmatic-drag-and-drop/) を使う（`no-direct-use-of-web-platform-drag-and-drop`、`no-unsupported-drag-and-drop-libraries`）。——Convention

### 廃止されたものを使わない

廃止された API や読み込み先を使わない（`no-deprecated-apis`、`no-deprecated-imports`）。決められた読み込み先を使わない（`no-banned-imports`）。——Convention

### 見た目の書き方の決まり

見た目の書き方（入れ子にしない、書き出さない、`cssMap` を正しく使う など）の決まりは、[UI Styling Standard](/design/components/eslint-plugin-ui-styling-standard/) と共通だ。——Convention

## 詳細

### 決まりの性質

| 印 | 意味 |
|---|---|
| Recommended | Atlassian がすすめる。まず入れる |
| Fixable | 自動で直せる |
| Suggestions | 直し方を提案する |

——Convention

## 媒体ごとの違い

### Web・Wiki

使わない。ルールブックと Wiki は、いま ESLint を使っていない。アプリを作るときに従う。——Draft

決まりのいくつかは、ルールブックと Wiki の CSS と HTML にも当てはまる。余白は親が `gap` で持つ。向きは論理的な性質（`margin-inline`、`padding-block` など）で書けるなら書く。`z-index` を大きくしない。動きには動きを減らす指定を添える。——Draft

### スライド

使わない。

### 印刷する文書

使わない。

## 値

新しい値はない。

## 根拠と出典

- [Atlassian Design System — ESLint plugin（Usage）](https://atlassian.design/components/eslint-plugin-design-system/usage)：決まりの一覧と性質
- [Atlassian Design System — ensure-design-token-usage](https://atlassian.design/components/eslint-plugin-design-system/ensure-design-token-usage)：色は必ずトークン
- [Atlassian Design System — no-margin](https://atlassian.design/components/eslint-plugin-design-system/no-margin)：外側の余白を使わない理由
- [Atlassian Design System — no-physical-properties](https://atlassian.design/components/eslint-plugin-design-system/no-physical-properties)：論理的な性質
- [Atlassian Design System — prefer-primitives](https://atlassian.design/components/eslint-plugin-design-system/prefer-primitives)：基本部品への置き換え

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の ESLint plugin をトレースした |
