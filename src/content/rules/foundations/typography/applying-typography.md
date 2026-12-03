---
group: Typography
title: Applying typography
nav: Applying typography
lead: 文字の段の使い分けと、見出し・本文・数字・リンクの書き方。読みやすさと、そろった見た目のために。
order: 7.1
updated: 2026-12-03
---

書体と文字の段そのものは [Typography](/design/foundations/typography/) に書く。このページは、その段をどこにどう使うかを書く。

## よい使い方

段がそろっていても、使う場所を間違えると階層が崩れる。見出しの段を部品の中に使ったり、本文の段で見出しを作ったりすると、読む人も読み上げソフトも組み立てを読み違える。だから、段は役割で選び、下の決まりで使う。

### デザインは文字のスタイル、コードはトークンと部品

Figma でデザインするときは文字のスタイルを、コードではトークンと部品を使う。見出しの文字には見出しの部品（[Heading](/design/components/heading/)）を、本文には文字の部品（Text）を使う。——Convention

### 見出しは短く、はっきり書く

見出しは、ページや区画の中身を短くはっきりまとめる。長すぎる題名は書かない。短い題名は、どの大きさの画面でも見やすい。——Convention

### 見出しは本文より小さくせず、本文の2倍以内にする

大きな見出しは、中身へ目を向けさせる。ただし見出しを本文の文字より小さくしない。見出しの大きさは、本文の2倍以内にする。——Convention

このルールブックの題名（`--font-h1`、40px）は本文の2.5倍で、この決まりから外れている。直すかどうかは、まだ決めていない。——Draft

### 見出しの段ごとの大きさをはっきり変える

見出しは、本文との大きさの差で階層を見せる。段ごとの大きさをはっきり変え、近い大きさを別の段に使わない。Atlassian は、段と段の間の差を「2〜4」としている（単位は書いていない）。——Convention

### 本文の段は本文に、見出しの段は見出しに

本文の段は、段落（説明、ブログなど）と、部品の中の文字（ボタン、入力欄、小札、メニュー）に使う。見出しに本文の段を使わない。部品の中の文字に見出しの段を使わない。目立たせたいときは、本文の段のまま太さを上げる。——Convention

本文の段は、楽に読めるように行送りを合わせてある。段を使えば、行送りを自分で決めなくてよい。——Convention

### 文字を途中で切らない

文の末尾を「…」で切って隠さない。部品に入る最大の字数まで表示する。大事な情報なら、なおさらだ。長さの分からない文（使う人が書いた文など）をどうしても切るときは、広げて全部を読む手段を必ず用意する。——Convention

### 全部を大文字にしない

欧文の語を全部大文字で書かない。読みにくく、読み上げにも翻訳にも向かない。略語（ID など）は大文字のままでよい。Atlassian では、小札（Lozenge）だけは当分のあいだ大文字のままにする。スライドの欧文の小見出しは、[Typography](/design/foundations/typography/) の「スライド」の決まりのとおり大文字にする。——Convention

## 詳細

### 文字のスタイルとトークンの対応

| Figma の文字のスタイル | トークン | 使う所 |
|---|---|---|
| Heading / XXL、XL | `font.heading.xxlarge`、`font.heading.xlarge` | ブランドと宣伝の中身 |
| Heading / L | `font.heading.large` | アプリのページの題名（入力の画面など） |
| Heading / M | `font.heading.medium` | 大きな部品の見出し（ダイアログなど） |
| Heading / S、XS | `font.heading.small`、`font.heading.xsmall` | 場所の限られた小さな部品の見出し（知らせなど） |
| Heading / XXS | `font.heading.xxsmall` | 細かい注記や狭い所の見出し。控えめに使う |
| Body / L（Regular、Medium、Bold） | `font.body.large` と太さのトークン | 長い文章（ブログなど）。長い段落を読むときのふつうの大きさ |
| Body / M（Regular、Medium、Bold） | `font.body` と太さのトークン | 短い文（知らせの説明、ボタンの文字など）。部品の中と短い中身のふつうの大きさ |
| Body / S（Regular、Medium、Bold） | `font.body.small` と太さのトークン | 細かい注記、補足の知らせ。控えめに使う |
| Metric / L | `font.metric.large` | 大きな円グラフの中の数字 |
| Metric / M | `font.metric.medium` | 中くらいの円グラフの中の数字 |
| Metric / S | `font.metric.small` | 1つの値だけを示す枠、小さな円グラフの中の数字と語 |
| Code / Regular | `font.code` | コードの塊だけ |

——Convention

このルールブックの段（`--font-*`）との対応は、[Typography](/design/foundations/typography/) の「Web の文字の段」にある。

### アクセシビリティ

文字の段と部品は、アクセシビリティを考えて作ってある。画面の大きさや拡大の倍率を変えて読む人がいる。文字を正しくコードにすると、支援技術が中身の組み立てを読み取れる。次のことを守る。——Standard

- 大きさは相対の値（rem）で決め、ブラウザの標準の大きさが変わっても合わせて変わるようにする。
- 文字のスタイル（Figma）とトークン・部品（コード）を使い、読みやすい書体、大きさ、段どうしの階層を保つ。
- 正しい段の見出しを使う。見出しで関係のある中身をまとめ、ページの中の移動と拾い読みを助ける。
- 文字の色の役割（[Color](/design/foundations/color/)）を使い、読むのに要るコントラストを満たす。
- HTML のタグの階層を正しくする。
- 文字を使う操作は、決まった型に従う。

長い文章（ブログなど）は、最小 16px で組む。Atlassian の段でいちばん小さいのは 12px で、細かい注記のほかには使わない。詳しくは [Accessibility](/design/foundations/accessibility/)。——Convention

### 本文の段落の間

Figma では、段落の間の余白は本文の文字のスタイルにだけ入っている。コードでは、段落ごとに文字の部品を分け、段落の間を縦並びの部品（Stack）で取る（[Layout primitives](/design/foundations/spacing/primitives/)）。——Convention

### 数字を目立たせる段（metric）の使い方

数字を目立たせたいときに使う。使える数字は次のとおり。——Convention

- 指標や単独の数字（45%、100）
- 単位の付いた数字（12 km、8 時間、4 日）
- 金額、合計、価格（$70、合計 $550.00）

数字には %、$、#、* などの記号を付けてよい。目立たせない数字には、目立たせる数字より小さい本文の段を使う。——Convention

数字と短い語の組（「10% capacity」「55% complete」「3 in review」）にも使える。短い語に向く。——Convention

| 大きさ | 使う所 |
|---|---|
| S（`--font-metric-small`） | 小さな円グラフの中の数字、1つの値だけを示す枠 |
| M（`--font-metric-medium`） | 中くらいの円グラフの中の数字 |
| L（`--font-metric-large`） | 大きな円グラフの中の数字 |

| 使う | 使わない |
|---|---|
| 円グラフの中の数字（「10%」）。下の添え書き（「capacity」）は小さい本文の段、ふつうの太さ | 円グラフの中の数字の下の添え書き |
| グラフの凡例、軸、目盛は小さい本文の段 | 凡例の数字（「On track 12」など） |
| 1つの値だけを示す枠の、短い語と数字（「3 in review」） | 長い文（「サイクルタイムが7日を超えるチーム」など） |
| グラフの題名は見出しの段 | グラフの題名 |
| グラフの中の合計（$100.00） | 請求の画面の合計。16px の本文の段にする |

——Convention

### コードの文字

コードの段は、コードを示すときだけに使う。文中のコードか、コードの塊（[Code](/design/components/code/)）のどちらかだ。文中のコードは、周りの文字の大きさに合わせて少し小さくなる。——Convention

### 太さの使い分け

Atlassian の太さは、ふつう（regular）、中くらい（medium）、やや太い（semibold）、太字（bold）の4つだ。OS ごとの代わりの書体で見た目の差が小さくなるように選んである。——Convention

- 本文のふつうの太さ：段落。
- 本文の中くらいの太さ：部品の中と、アイコンと並ぶ文字。
- 本文の太字：特に区別したい所や強調したい所だけ。控えめに使う。
- やや太い（semibold）は気をつけて使う。代わりの書体の多くはこの太さを持たず、太字で表示される。

見出しは太字にして、ふつうの太さの本文と差を付ける。アイコンの横の文字は、ふつうの太さにも太字にもせず、中くらいにする。アイコンの線の太さは、中くらいの文字に合わせて作ってあるためだ。——Convention

このルールブックで使う太さ（400、600、700）と游ゴシック体での表示は、[Typography](/design/foundations/typography/) の「太さは3つ」に書く。

### リンクの文字

文中のリンクは `--color-link` にし、周りの文字と同じ色にしない。下線も付けて、色だけに頼らない。押せる文字の見た目の型を崩さない。詳しくは [Link](/design/components/link/) と、Atlassian の [Link button](https://atlassian.design/components/button/link-button)。——Convention

### 1行の長さ

1行が長すぎると読みにくい。読む人が広い画面を選ぶこともあるが、理想の1行の長さで設計しておく。Atlassian は英語で1行60〜80字（空白を含む。約10〜12語）を勧める。書体、大きさ、表示のしかたで変わり、小さい画面では、もっと短くする。——Convention

和文は目安30字、上限40字にする。本文の列の最大の幅 `--layout-measure`（640px）は、16px の文字で約40字に当たる。——Research

### 階層は大きさ、太さ、色で作る

階層とは、太さと大きさの差で、どの中身がいちばん大事かをすぐ見えるようにすることだ。いちばん大事な所（題名など）は、文字の段と太さで目を引く。主な内容と補足は、大きさと文字の色（`--color-text` → `--color-text-subtle`・`--color-text-subtlest`）で分ける。明るいときの Web では文字の色は 2 段で、subtle と subtlest は同じ値なので、その間は大きさと太さで分ける（[Color](/design/foundations/color/) の「文字の濃さは 2 段」）。見出しに色は付けない（[Color](/design/foundations/color/) を参照）。——Convention

### 書き方

原稿の書き方は [Content](/design/foundations/content/) に従う。——Convention

### Atlassian では、案内と教育のサイトは場面ごとに決める

Atlassian の仕組みはアプリの画面のためのものだ。Atlassian のサポートや教育のサイトは、宣伝の文字とアプリの文字を混ぜて使う。どちらにするかは、次の点を見て場面ごとに決める。——Convention

- Atlassian からの知らせか、使う人が書いた中身か
- 読み物か、技術の資料か
- ブランドの宣伝の見た目か、アプリの見た目か
- サイトをまたいでそろえるか、その場だけの答えか

Atlassian の古い製品（Data Center）では、新しい機能に Atlassian の部品を使い、既存のコードは古い部品の仕組み（AUI）のままでよいとしている。——Convention

## 媒体ごとの違い

### Web・Wiki

上のとおり。このルールブックは、見出しに `--font-h1`〜`--font-h3`、本文に `--font-body`、部品の中に `--font-ui` を使う。——Draft

### スライド

段は [Typography](/design/foundations/typography/) の「スライド」の6段を使う。見出しは短く書く、文字を切らない、階層は大きさと太さと色で作る、の3つはスライドでも守る。——Draft

### 印刷する文書

まだ決めていない。

## 値

新しい値はない。文字の段は [Typography](/design/foundations/typography/) の「値」にある。

## 根拠と出典

- [Atlassian Design System — Applying typography](https://atlassian.design/foundations/typography/applying-typography)：文字のスタイルとトークンの対応、アクセシビリティ、見出しと本文の決まり、metric、コード、太さ、リンク、大文字、文字を切らない、1行の長さ、階層、案内と教育のサイト、Data Center
- [W3C — 日本語組版処理の要件（JLReq）](https://www.w3.org/TR/jlreq/)：1行の字数
- [WCAG 2.2 — 1.3.1 Info and Relationships、1.4.8 Visual Presentation](https://www.w3.org/TR/WCAG22/)：見出しとタグの階層、1行の長さ
- 小林ほか（2016）：日本語を画面で読むときの1行の字数（共通デザインガイドライン「1. 文字」から）

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Applying typography をトレースした。[Typography](/design/foundations/typography/) にあった使い分け、見出しと本文の決まり、metric の使い方、リンク、大文字、文字を切らない、1行の長さ、階層をここへ移し、文字のスタイルとトークンの対応、アクセシビリティ、4つの太さ、案内と教育のサイトを足した |
| 2026-12-03 | 文字の色が 2 段になったことを、階層の決まりに書き足した |
