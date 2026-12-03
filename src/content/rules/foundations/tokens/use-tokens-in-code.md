---
title: Use tokens in code
nav: Use tokens in code
group: Tokens
lead: コードでテーマを準備し、トークンを使う方法。予備の値の扱いと、トークンを最新に保つ道具。
order: 1.2
updated: 2026-12-03
---

Atlassian のこのページは、@atlaskit/tokens を使うアプリの手順だ。決まりは Atlassian どおりに写す。このルールブックは @atlaskit/tokens を使わず、tokens.css の CSS 変数を直接読む。その読み替えは「媒体ごとの違い」に書く。

## よい使い方

### テーマを準備してからトークンを使う

@atlaskit/tokens を入れただけでは、トークンが要るテーマの CSS は読み込まれない。アプリは、起動のときにテーマを1回だけ準備する（`setGlobalTheme`）。`AppProvider` など、テーマを準備する仕組みをすでに使っていれば要らない。——Convention

いまの既定は、明るいときに `light`、ダークに `dark` のテーマを使い、色のモードは OS の設定に従う（`colorMode: 'auto'`）。既定のままなら、`setGlobalTheme({})` と書いても同じだ。——Convention

### 準備できたかを HTML で確かめる

準備できていれば、`<html>` に `data-theme` と `data-color-mode` の2つの属性が付く。`data-color-mode="dark"` のように、いまのテーマの状態を表す。テーマの CSS は、この属性を手がかりに CSS 変数を切り替える。——Convention

### トークンは `token()` で書く

ページに読み込まれた CSS 変数を直接書いても使える。それでも、`token()` 関数で書くのがよい。接頭辞の付け忘れを防ぎ、型の確かめと lint が効く。トークンが変わったり、消えたり、誤って使われたりすると気づける。——Convention

`token()` は「.」でつないだ名前を受け取り、その CSS 変数を返す。知らない名前を渡すと警告する。例：`token('color.background.neutral')` は `var(--ds-background-neutral)` を、`token('space.200')` は `var(--ds-space-200)` を返す。——Convention

### 予備の値を書かない

`token()` は2つ目に予備の値（fallback）を受け取れる。テーマが準備されていないときに出る値だ。移行のあいだも、予備の値を書かずに使う。ビルドのときに Babel のプラグインが自動で補うので、テーマがまだ有効でなくても値は正しく出る。——Convention

トークンの値が、コードの古い値とぴったり合わないこともある。そのときも、なるべくトークンの値を使う。合うトークンがなく、どうしても残す値は、予備の値にせず、トークンに変えないまま残す。予備の値は、昔の大きな移行で使ったもので、いまは勧めない。——Convention

### lint の道具で最新に保つ

トークンは、色の仕組みが新しいアプリに広がるにつれて、定期的に更新される。CSS in JS には ESLint、素の CSS、Less、Sass には Stylelint の決まりを入れる。非推奨のトークンを使うと警告し、新しいトークンへの更新を手伝う。——Convention

## 詳細

### テーマの準備

- Atlassian Sans と Atlassian Mono の Web フォントは、社内向けの手順で入れる。`setGlobalTheme()` を使うと、文字のテーマは既定で有効になる。——Convention
- Connect と Forge のアプリ（Marketplace のアプリを含む）も、テーマを準備する。それぞれ専用の手順に従う。——Convention
- サーバーで描画する（SSR）アプリは、SSR 用の道具を使い、テーマが正しい時に出るようにする。——Convention

### Babel のプラグイン

ビルドのときに、`token()` の呼び出しを、それが返す CSS の値に置き換える。実行のときの速さを保つため、必ず入れる。——Convention

- 予備の値がないときは、明るい既定のテーマの値を予備として自動で付ける。例：`token('space.200')` は `var(--ds-space-200, 1rem)` になる。止めるときは、2つ目の設定 `shouldUseAutoFallback` を `false` にする。——Convention
- 既定では、コードに書いた予備の値を無視する。書いた値に従わせるときは、`shouldForceAutoFallback` を `false` にする。——Convention
- Babel の設定の `plugins` に `@atlaskit/tokens/babel-plugin` を足す。Compiled を使うなら、その設定（`transformerBabelPlugins`）にも足す。——Convention

### 予備の値を消す

移行で予備の値を使ったなら、移行が終わり、テーマが有効になったところで、コードから消す。最初に読み込む CSS が小さくなって速くなり、開発も単純になる。——Convention

始める前に、次の2つを確かめる。——Convention

- Babel のプラグインが、`shouldUseAutoFallback: true` で動いている。予備の値がビルドで自動で補われる
- そのアプリでテーマが有効になっている。予備の値を消してよいのは、テーマが有効な種類（色、余白、文字など）だけ

消す手順は3つ。——Convention

1. 自動の予備に切り替える。Babel のプラグインの設定に `shouldForceAutoFallback: true` を足す。コードに書いた予備を無視し、既定のテーマの値を使うようになる。まだテーマがない種類は `forceAutoFallbackExemptions` に入れ、いま出ている予備の値を残す。
2. 書いた予備の値を消す。codemod（`@atlaskit/codemod-cli` の `remove-token-fallbacks`）を走らせる。`--skipTokens` は、1 の除外と同じ種類にそろえる（角丸のトークンは自動で除かれる）。`--forceUpdate` を付けると、値に関係なく消す。付けないと、トークンの値と違う予備は残る。自動の予備を有効にしていないときや、テーマが有効か分からないときに、見た目が変わらないものから少しずつ消す場合だけ、付けずに走らせる。`--addEslintComments` を付けると、残す予備に ESLint の抑止の注釈を付ける。
3. ESLint の `@atlaskit/design-system/no-unsafe-design-token-usage` を `fallbackUsage: 'none'` で有効にする。新しい予備の値が足されるのを防ぐ。

### lint の決まり

Atlassian の設定の例は、次の3つの決まりを有効にする。`ensure-design-token-usage`（色と余白を対象に、エラー）、`no-unsafe-design-token-usage`（エラー）、`no-deprecated-design-token-usage`（警告）。いずれも `@atlaskit/design-system/` で始まる。——Convention

### 多くの値を移すとき

たくさんの値をトークンに移すときは、codemod を使う。手順は [Migrate to tokens](/design/foundations/tokens/migrate-to-tokens/) にある。画像をテーマに合わせるときは、Image の部品（[Image](/design/components/image/)）を使う。——Convention

## 媒体ごとの違い

### Web・Wiki

このルールブックは @atlaskit/tokens を使わない。[tokens.css](/design/tokens.css) を `<link>` で読み込み、`var(--color-text)` のように CSS 変数を直接書く。JavaScript で CSS を組み立てていないので、`token()` と Babel のプラグインは使わない。——Draft

予備の値を書かない、合うトークンがない値は生の値のまま残す、という決まりは同じだ（[Tokens](/design/foundations/tokens/) の「よい使い方」）。——Draft

ダークは、`<html data-color-mode="dark">` を付けたときだけ切り替わる。Atlassian の既定（OS の設定に従う）と違い、tokens.css は OS の設定では自動で切り替えない。いつダークにするかは媒体ごとに決める。——Draft

いまは lint の道具（ESLint、Stylelint）を入れていない。——Draft

### スライド

[slides.css](/design/slides.css) の値も、tokens.css の役割を `var()` で指して作る。Figma での使い方は [Use tokens in design](/design/foundations/tokens/use-tokens-in-design/) にある。——Draft

### 印刷する文書

Web と同じ CSS を使うときは、明るいときの値だけを使う。——Draft

## 値

このページで使う値はない。

## 根拠と出典

- [Atlassian Design System — Use tokens in code](https://atlassian.design/foundations/tokens/use-tokens-in-code)：テーマの準備と確かめ方、`token()`、予備の値、Babel のプラグイン、予備の値を消す手順、lint の決まり
- tokens.css の冒頭のコメント：`data-color-mode` での切り替え、OS の設定では切り替えないこと

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Use tokens in code をトレースした |
