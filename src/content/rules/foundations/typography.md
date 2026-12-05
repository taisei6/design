---
group: Typography
title: Typography
nav: Overview
lead: 書体、文字の段、大きさの単位。文字は決まった段だけで組む。
order: 7
quick: 3
updated: 2026-12-03
---

文字の決まりは、次の3つのページに分けて書く。

| ページ | 決めること |
|---|---|
| Overview（このページ） | 原則、書体、文字の段（見出し、本文、数字、コード）、大きさの単位。スライドの文字 |
| [Applying typography](/design/foundations/typography/applying-typography/) | 段の使い分け、見出しと本文の書き方、太さ、リンク、大文字、文字を切らない、1行の長さ、階層 |
| [App typefaces and scale](/design/foundations/typography/product-typefaces-and-scale/) | 書体の性質（字形の設定）、大きさの比、行送りの決め方 |

## よい使い方

文字の決まりの目的は、読みやすくすること、全体をそろえること、読む人と場面に合わせることの3つである。そのために、文字は決まった段（`--font-*`）だけで組む。

### 決まった段だけを使う

文字の大きさ、行送り、太さは、tokens.css の役割（`--font-h2`、`--font-body` など）から選ぶ。大きさの数を直接書かない。役割には、大きさに合った行送りが組み込んである。余白の段（[Spacing](/design/foundations/spacing/)）と色の役割（[Color](/design/foundations/color/)）と組みで使う。——Convention

### 見出しは見出しの段で作る

新しい区画を始めるときは、見出し（h2、h3）を使う。太字や大きい文字で見出しのように見せない。読み上げソフトは、見出しの印で区画を見分けるため。——Standard

### 見出しの順番を飛ばさない

h1 は1ページに1つ（ページの題名）。その下は h2、h3 と順に下げ、h2 の次に h4 のように段を飛ばさない。正しい段の見出しは、読み上げソフトを使う人がページの中を移動する助けになり、中身をまとまりに分けて拾い読みしやすくする。——Convention

### 長い文章の本文は 16px

長く読む文章の本文は 16px（`--font-body`）にする。16px より小さい文字は、表、ナビ、補足など短い文に限る。いちばん小さい 12px は、小札のような細かい所だけに使う。——Convention

## 詳細

### 3つの原則

| 原則 | 意味 |
|---|---|
| 読みやすくする（Optimize for readability） | 読む人の能力にかかわらず、すぐに理解できるようにする |
| 調和させる（Create visual harmony） | 文字をそろえ、まとまりを持たせる。階層と余白で込み入った情報を単純にする |
| 場面に合わせる（Contextualize for different users） | 好み、OS、アプリの違いと、人が情報をどう受け取り処理するかを考えて合わせる |

——Convention

### 書体は Helvetica Neue と游ゴシック体

欧文は Helvetica Neue、和文は游ゴシック体にする。Helvetica Neue がない端末（Windows、Android など）は Inter、游ゴシック体がない端末（iPhone、Android など）は IBM Plex Sans JP で表示する。欧文の書体を先、和文の書体を後に指定する（`--family-sans`）。——Convention

游ゴシック体は、本文を Medium、太字を Bold で使う。Regular は画面で細くかすれて見えるので使わない。——Convention

コードは等幅の書体（`--family-mono`）にする。——Convention

このルールブックの書体はユーザーが選んだもので、Atlassian とは違う。Atlassian の書体は次のとおり。

### Atlassian では、ブランドの書体とアプリの書体を分ける

Atlassian では、宣伝などブランドを見せる場面に、自社の書体 Charlie Sans を使う。アプリの中では、Atlassian Sans（Inter をもとにした書体）と、等幅の Atlassian Mono を使う。どの OS でも同じに見え、アプリを行き来しても違和感がないようにするためだ。新しい文字の仕組みに移っていないアプリは、OS の書体を使う。書体の性質は [App typefaces and scale](/design/foundations/typography/product-typefaces-and-scale/) に書く。——Convention

### 文字のスタイルとトークン

文字のスタイル（Figma）と文字のトークン（コード）は、書体、大きさ、行送りをまとめて持つ。デザインでは文字のスタイルを、コードではトークンを使う。見出し、本文、コードの段を使う。どの段も、大きさに合った間隔を持ち、余白や色の決まりと一緒に働くように作ってある。コードでは、見出しの部品（[Heading](/design/components/heading/)）と文字の部品（Text）を使うと、トークンを当てやすい。——Convention

### 大きさの単位は rem

Atlassian は文字の大きさと行送りを rem で指定する。1rem は、ブラウザの標準の文字の大きさ 16px に当たる。px は決まった大きさだが、rem はページの根（html）の文字の大きさに合わせて変わる。だから、ブラウザの文字の大きさの設定を変えた人に、文字が合わせて大きくなる。——Convention

tokens.css はいま px で書いている。rem に直すかどうかは、まだ決めていない。——Draft

### Web の文字の段

| 役割 | 大きさ / 行送り | 太さ | 使う所 | Atlassian で近いもの |
|---|---|---|---|---|
| `--font-h1` | 40 / 1.3（52px） | 太字 | ページの題名。1ページに1つ | なし |
| `--font-h2` | 24 / 1.35（約32px） | 太字 | 区画の見出し | `font.heading.large`（24 / 28） |
| `--font-h3` | 20 / 1.4（28px） | 太字 | まとまりの見出し | `font.heading.medium`（20 / 24） |
| `--font-lead` | 18 / 1.75（約32px） | ふつう | ページの導入文 | なし |
| `--font-body` | 16 / 1.8（約29px） | ふつう | 本文 | `font.body.large`（16 / 24） |
| `--font-ui` | 14 / 1.45（約20px） | ふつう | ナビ、ボタン、表 | `font.body`（14 / 20） |
| `--font-caption` | 13 / 1.55（約20px） | ふつう | パンくず、補足 | なし |
| `--font-label` | 12 / 2（24px） | 600 | 小札 | `font.body.small`（12 / 16） |

### 見出しの段

見出しは、ページの題名や小見出しとして中身を紹介する。本文との大きさの差で階層を作り、中身の組み立てをわかりやすくする。——Convention

Atlassian の見出しの段は7つで、どれも太字だ。——Convention

| Atlassian の名前 | 大きさ | 行送り | 使う所 |
|---|---|---|---|
| `font.heading.xxlarge` | 32px（2rem） | 36px | ブランドと宣伝 |
| `font.heading.xlarge` | 28px（1.75rem） | 32px | ブランドと宣伝、アプリのページの題名 |
| `font.heading.large` | 24px（1.5rem） | 28px | アプリのページの題名（入力の画面の題名など） |
| `font.heading.medium` | 20px（1.25rem） | 24px | 場所に余裕のある大きな部品（ダイアログなど）。本文の 14px とよく釣り合う |
| `font.heading.small` | 16px（1rem） | 20px | 場所の限られた小さな部品（知らせなど） |
| `font.heading.xsmall` | 14px（0.875rem） | 20px | 場所の限られた小さな部品 |
| `font.heading.xxsmall` | 12px（0.75rem） | 16px | 細かい注記。本文の 12px と組にし、控えめに使う |

このルールブックは、見出しにこの表ではなく、上の「Web の文字の段」（`--font-h1`〜`--font-h3`）を使う。見出しの書き方は [Applying typography](/design/foundations/typography/applying-typography/) に書く。

### 本文の段

本文は、中身そのものに使う。ふつうは見出しの後の説明や知らせに使うが、部品の中の独立した文にも使う。——Convention

Atlassian の本文の段は3つで、どれもふつうの太さだ。段落の間の余白も決めてある。——Convention

| Atlassian の名前 | 大きさ | 行送り | 段落の間 | 使う所 |
|---|---|---|---|---|
| `font.body.large` | 16px（1rem） | 24px | 16px | 長い文章のふだんの大きさ（ブログなど）。楽に読める |
| `font.body` | 14px（0.875rem） | 20px | 12px | 部品の中や場所の限られた所のふだんの大きさ（知らせの説明など） |
| `font.body.small` | 12px（0.75rem） | 16px | 8px | 細かい注記、補足の知らせ。控えめに使う |

段落の間の余白は、Figma の文字のスタイルにだけ入っている。コードでは段落ごとに文字の部品を分け、段落の間は縦並びの部品（Stack、[Layout primitives](/design/foundations/spacing/primitives/)）で取る。——Convention

このルールブックの本文は、次の3つの大きさで使い分ける。——Convention

- 長い文章：16px（`--font-body`）。読み物のふだんの大きさ。
- 部品の中と短い文：14px（`--font-ui`）。ボタン、ナビ、表、短い説明。
- 補足：12〜13px（`--font-label`、`--font-caption`）。控えめに使う。

### 太さは3つ

使う太さは、ふつう（400）、600、太字（700）の3つ。見出しは太字にして、ふつうの太さの本文と差を付ける。本文の中の太字は、ほかと区別したい所だけに控えめに使う。——Convention

游ゴシック体は 500 以下を Medium、600 以上を Bold で表示する。そのため和文では、600 と 700 はどちらも Bold になる。Atlassian も、600（semibold）は代わりの書体に無いことが多く、太字で表示されると注意している。——Convention

Atlassian の本文の太さは、ふつう（regular）、中くらい（medium）、太字（bold）の3つだ。ふつうは段落、中くらいはアイコンと並ぶ文字とほとんどの部品、太字は特に区別したい所だけに使う。Figma では文字のスタイルで、コードでは太さのトークンで選ぶ。太さの使い分けは [Applying typography](/design/foundations/typography/applying-typography/) に書く。——Convention

Atlassian はアイコンの横の文字を 500（medium）にする。アイコンの線の太さが 500 に合わせてあるため。和文の本文はもともと Medium なので、この差は欧文にだけ出る。——Draft

### 数字を目立たせる段（metric）

数字を大きく見せたいときは、数字用の段（metric）を使う。どれも太字だ。使う場面と、使わない場面は [Applying typography](/design/foundations/typography/applying-typography/) に書く。——Convention

| Atlassian の名前 | 大きさ | 行送り | tokens.css |
|---|---|---|---|
| `font.metric.large` | 28px（1.75rem） | 32px | `--font-metric-large` |
| `font.metric.medium` | 24px（1.5rem） | 28px | `--font-metric-medium` |
| `font.metric.small` | 16px（1rem） | 20px | `--font-metric-small` |

### コードの文字

コードの段（`font.code`、ふつうの太さ、12px / 20px）は、コードの塊（[Code](/design/components/code/)）でコードを示すときだけに使う。文中のコードは、置かれた文の書式に従い、周りの文字の大きさに対する割合で決まる。Atlassian では周りの 0.875 倍で、14px の文の中なら 12.25px になる。行送りは文字の大きさと同じにする。——Convention

## 媒体ごとの違い

### Web・Wiki

上のとおり。このルールブックは上の Web の文字の段で組んである。Wiki の文字の段は、このページではまだ決めていない。——Draft

### スライド

#### 文字の大きさは7段だけ

スライドで使う文字の大きさは、次の7段に限る。段を増やすほど、大きさの差が意味を持たなくなる。——Convention

| 段 | 大きさ / 行送り | 太さ | 使う所 |
|---|---|---|---|
| 特大（hero） | 72 / 88 | 太字 | 短い語がそのページの主役になるとき（例：名前、締めの語、章の扉） |
| 題名（title） | 56 / 72 | 太字 | スライドの題名。1行で、全角で約30字まで |
| 表紙の題名（display） | 48 / 64 | 太字 | 表紙 |
| 主文（lead） | 40 / 64 | 太字 | 結論の1文。6列の幅で約20字 |
| 本文（body） | 32 / 48 | ふつう | 項目、写真の名前 |
| 補足（note） | 24 / 40 | ふつう | 説明、英語の副題 |
| ラベル（label） | 20 / 32 | 太字 | 小見出し、段のラベル、ページ番号 |

特大は 2026-12-04 に足した。56 はふつうの題名と同じ格なので、名前や締めの語がそのページの主役だと伝わりにくい。72 は 56 の約 1.29倍で、いまの段の並び（1段ごとに約 1.2〜1.3倍）の次の1段に当たる。使う場面は上の例に限らない。——Convention

#### 行送りは 8 の倍数、文字は行に乗せない

行送りは 8 の倍数にする（余白の段と同じ単位）。文字の大きさは 8 の倍数でなくてよい。文字の塊は[スライドの格子](../grid/)の行には乗せず、本文の上端と下端にそろえて、間を中身の量で配る。行送り（48、64）と行の周期（61）がそろわないので、行に乗せると下に半端な空きが残るため。——Convention

#### 大きさは Web のほぼ2倍

題名から下の6段の大きさは、Web の文字の大きさのほぼ2倍に当たる（本文 32 = Web の 16 × 2）。スライドは Web の2倍の尺度で考える。——Convention

#### 20px より小さい文字は置かない

図の中の文字も同じ。遠くの席からも読めるようにする。——Convention

#### 字間を広げるのは欧文の小見出しだけ

欧文の小見出し（METHOD など）だけ、大文字にして字間を 0.12em 広げる。和文のラベルにはかけない。和文で字間を広げると、字が散って読みにくい。——Convention

#### スライドの書体の基準は Web と同じ

スライドの書体の基準は、和文を游ゴシック体、欧文を Helvetica Neue にする。Neue の付かない Helvetica ではない。太さは Regular と Bold の2つ。HTML から PDF にするスライドは、この組み合わせで組む。——Convention

#### Figma でも游ゴシック体 × Helvetica Neue

Figma で作るスライドも、仕上がりは基準と同じ書体にする。和文を含む文は游ゴシック体（本文は Medium、太字は Bold。Regular は画面で細く見えるので使わない）、欧文だけの文（小見出し、英語の副題、英語の表紙の題）は Helvetica Neue（Regular と Bold）。——Convention

Figma の文字の書式は、1つのスタイルに1つの書体しか持てない。そのため、和文の文の中の英数字も游ゴシック体の字形になる。——Convention

Claude が Figma に書き込む仕組み（MCP）はサーバー側で動き、Mac の書体が見えない（2026-12-02 の判断。試した記録はなく、推測を含む）。そこで Claude は IBM Plex Sans JP × Inter のテキストスタイルで組み、仕上げに Figma デスクトップアプリで動く開発用のプラグインで書体を付け替える（Plex Regular／Bold → 游ゴシック体 Medium／Bold、Inter Regular／Bold → Helvetica Neue Regular／Bold）。付け替えると字の幅が変わり、改行がずれることがあるので、仕上げの書体にしたあとで見て確かめる。手順は Slide Maker が受け持つ。——Draft

#### 小見出しは欧文だけで書く

小見出しには和文を入れず、欧文だけで書く（例：`POCORHYTHM / ISSUES`）。小見出しは「いまどこの話か」を示す目印なので、どのスライドでも同じ書式（Helvetica Neue、太字、大文字、字間 0.12em）にそろえる。細かい内容は、すぐ下の和文の題名が伝える。——Convention

#### 小見出しの区切りは半角の「/」

小見出しの中を区切るときは、前後に半角の空白を置いた半角の「/」を使う（例：`HYDROPHONE / 2`）。全角の「｜」は欧文の書体（Helvetica Neue）にない字なので使わない。パンくずの区切りと同じ記号にそろえる。——Convention

#### 小見出しは灰色

小見出しは、太字の灰色（`--color-text-subtlest`）にする。強調の色（Teal）は1枚に1か所までなので、毎枚に出る小見出しには使わない。——Convention

### 印刷する文書

まだ決めていない。

## 値

### Web

値は [tokens.css](/design/tokens.css) にある。

| 名前 | 値 |
|---|---|
| `--family-sans` | "Helvetica Neue", Inter, "YuGo", YuGothic, "IBM Plex Sans JP", sans-serif |
| `--family-mono` | ui-monospace, "SFMono-Regular", Menlo, monospace |
| `--font-h1` | 700 40px / 1.3 |
| `--font-h2` | 700 24px / 1.35 |
| `--font-h3` | 700 20px / 1.4 |
| `--font-lead` | 400 18px / 1.75 |
| `--font-body` | 400 16px / 1.8 |
| `--font-ui` | 400 14px / 1.45 |
| `--font-caption` | 400 13px / 1.55 |
| `--font-label` | 600 12px / 2 |

次の値は、Atlassian の値をそのまま tokens.css に置いたもの。

| 名前 | 値 | Atlassian の名前 |
|---|---|---|
| `--font-metric-large` | 太字 28px / 32px | `font.metric.large` |
| `--font-metric-medium` | 太字 24px / 28px | `font.metric.medium` |
| `--font-metric-small` | 太字 16px / 20px | `font.metric.small` |
| `--font-body-small` | 400 12px / 16px | `font.body.small` |
| `--font-weight-medium` | 500 | `font.weight.medium` |

### スライド

値は [slides.css](/design/slides.css) にある。

| 名前 | 値 |
|---|---|
| `--slide-font-hero` | 700 72px / 88px |
| `--slide-font-title` | 700 56px / 72px |
| `--slide-font-display` | 700 48px / 64px |
| `--slide-font-lead` | 700 40px / 64px |
| `--slide-font-body` | 400 32px / 48px |
| `--slide-font-note` | 400 24px / 40px |
| `--slide-font-label` | 700 20px / 32px |
| `--slide-kicker-tracking` | 0.12em |

## 根拠と出典

- [Atlassian Design System — Typography](https://atlassian.design/foundations/typography)：3つの原則、ブランドの書体とアプリの書体、文字のスタイルとトークン、rem、見出しと本文の段（段落の間）、太さ、metric、コード
- [Atlassian Design System — Applying typography](https://atlassian.design/foundations/typography/applying-typography)：使い分けの詳しい決まり（下のページ）
- [Atlassian Design System — App typefaces and scale](https://atlassian.design/foundations/typography/product-typefaces-and-scale)：書体と大きさの比（下のページ）
- [@atlaskit/tokens 20.15.0](https://www.npmjs.com/package/@atlaskit/tokens)（Apache-2.0）：見出し、本文、metric、コード、太さの値（`dist/esm/artifacts/themes/atlassian-typography.js`）
- [WCAG 2.2 — 1.3.1 Info and Relationships](https://www.w3.org/TR/WCAG22/)：見出しの印
- スライドを作ったときのユーザーの判断（文字は大きく、本文 36〜40px）と、2つの発表資料で使われていた16通りの大きさの整理

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-02 | スライドの文字の段を決めた（6段、行送りを 8 の倍数に） |
| 2026-12-02 | スライドの小見出しを灰色にした |
| 2026-12-02 | Figma のスライドの書体を Inter × IBM Plex Sans JP にした |
| 2026-12-02 | 小見出しの区切りを半角の「/」にした |
| 2026-12-02 | 小見出しは欧文だけで書くことにした |
| 2026-12-02 | スライドの書体の基準を Web と同じ（游ゴシック体 × Helvetica Neue）と明記した。Figma は IBM Plex Sans JP × Inter のまま |
| 2026-12-02 | Web の書体と文字の段、使い分けを加えた。Atlassian の Typography をトレースした |
| 2026-12-03 | スライドの文字を格子の行に乗せないことにした（本文の上端と下端にそろえる） |
| 2026-12-04 | スライドの文字の段に特大（72/88、`--slide-font-hero`）を足し、7段にした。名前や締めの語のように、短い語がページの主役になるとき用（スライドの子の比較でユーザーが決めた） |
| 2026-12-04 | Figma のスライドも游ゴシック体 × Helvetica Neue にした（2026-12-02 の「Figma だけ IBM Plex Sans JP × Inter」を置き換え）。Claude は Plex × Inter で組み、仕上げにプラグインで付け替える（スライドの子の提案でユーザーが決めた） |
| 2026-12-03 | Atlassian と照合し、3つの原則、Atlassian のブランドの書体とアプリの書体、文字のスタイルとトークン、見出しと本文の段（Atlassian の値、段落の間）、コードの文字の大きさを足した。段の使い分け、書き方、1行の長さ、階層を [Applying typography](/design/foundations/typography/applying-typography/) に、大きさの比と行送りの決め方を [App typefaces and scale](/design/foundations/typography/product-typefaces-and-scale/) に移した |
| 2026-12-03 | ブランドの色が Teal になったのに合わせ、スライドの小見出しの節の「強調の青」を「強調の色（Teal）」に直した |
