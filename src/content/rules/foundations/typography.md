---
title: Typography
nav: Typography
lead: 書体、大きさ、行送り、1行の長さ。
order: 7
updated: 2026-12-03
---

## よい使い方

文字の決まりの目的は、読みやすくすること、全体をそろえること、読む人と場面に合わせることの3つである。そのために、文字は決まった段（`--font-*`）だけで組む。

### 決まった段だけを使う

文字の大きさ、行送り、太さは、tokens.css の役割（`--font-h2`、`--font-body` など）から選ぶ。大きさの数を直接書かない。役割には、大きさに合った行送りが組み込んである。——Convention

### 見出しは見出しの段で作る

新しい区画を始めるときは、見出し（h2、h3）を使う。太字や大きい文字で見出しのように見せない。読み上げソフトは、見出しの印で区画を見分けるため。——Standard

### 見出しの順番を飛ばさない

h1 は1ページに1つ（ページの題名）。その下は h2、h3 と順に下げ、h2 の次に h4 のように段を飛ばさない。——Convention

### 長い文章の本文は 16px

長く読む文章の本文は 16px（`--font-body`）にする。16px より小さい文字は、表、ナビ、補足など短い文に限る。いちばん小さい 12px は、小札のような細かい所だけに使う。——Convention

### 文字を途中で切らない

文の末尾を「…」で切って隠さない。長さの分からない文をどうしても切るときは、全部を読む手段を必ず用意する。——Convention

## 詳細

### 書体は Helvetica Neue と游ゴシック体

欧文は Helvetica Neue、和文は游ゴシック体にする。Helvetica Neue がない端末（Windows、Android など）は Inter、游ゴシック体がない端末（iPhone、Android など）は IBM Plex Sans JP で表示する。欧文の書体を先、和文の書体を後に指定する（`--family-sans`）。——Convention

游ゴシック体は、本文を Medium、太字を Bold で使う。Regular は画面で細くかすれて見えるので使わない。——Convention

コードは等幅の書体（`--family-mono`）にする。——Convention

Atlassian は自社の書体（Inter をもとにした Atlassian Sans と、等幅の Atlassian Mono）を使う。このルールブックの書体はユーザーが選んだもので、Atlassian とは違う。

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

### 見出しの使い分け

見出しは、本文との大きさの差で階層を見せる。段ごとの大きさをはっきり変え、近い大きさを別の段に使わない。見出しは本文より小さくしない。——Convention

Atlassian は、見出しを本文の2倍以内にするとしている。このルールブックの題名（`--font-h1`、40px）は本文の2.5倍で、この決まりから外れている。直すかどうかは、まだ決めていない。——Draft

Atlassian の段の使い分けは、28〜32px が宣伝の題名、24〜28px がアプリのページの題名、20px が大きな部品（ダイアログなど）の見出し、14〜16px が小さな部品の見出し、12px が細かい注記の見出し（控えめに使う）。——Convention

### 本文の使い分け

本文の段は3つの大きさで使い分ける。——Convention

- 長い文章：16px（`--font-body`）。読み物のふだんの大きさ。
- 部品の中と短い文：14px（`--font-ui`）。ボタン、ナビ、表、短い説明。
- 補足：12〜13px（`--font-label`、`--font-caption`）。控えめに使う。

部品の中の文字に見出しの段を使わない。目立たせたいときは、本文の段のまま太さを上げる。見出しに本文の段を使わない。——Convention

### 太さは3つ

使う太さは、ふつう（400）、600、太字（700）の3つ。見出しは太字にして、ふつうの太さの本文と差を付ける。本文の中の太字は、ほかと区別したい所だけに控えめに使う。——Convention

游ゴシック体は 500 以下を Medium、600 以上を Bold で表示する。そのため和文では、600 と 700 はどちらも Bold になる。Atlassian も、600（semibold）は代わりの書体に無いことが多く、太字で表示されると注意している。——Convention

Atlassian はアイコンの横の文字を 500（medium）にする。アイコンの線の太さが 500 に合わせてあるため。tokens.css には 500 の役割がまだない。和文の本文はもともと Medium なので、この差は欧文にだけ出る。——Draft

### 大きさの比と行送り

Atlassian の大きさの段は、16px を基準に 1.2 倍ずつ大きく（小さく）し、4 の倍数に丸めている。行送りは、見出しで大きさの約1.2倍、本文で約1.5倍を 4 の倍数に丸めている。——Convention

このルールブックの本文の行送りは 1.8倍で、Atlassian より広い。和文は行間を文字の50〜100%（行送り1.5〜2.0倍）にし、行が長いときは広めにする。——Standard

### 大きさの単位

Atlassian は文字の大きさを rem で指定する。ブラウザの文字の大きさの設定を変えた人に、文字が合わせて大きくなるため。tokens.css はいま px で書いている。rem に直すかどうかは、まだ決めていない。——Draft

### 1行の長さ

1行が長すぎると読みにくい。Atlassian は英語で1行60〜80字（約10〜12語）を勧める。小さい画面では、もっと短くする。——Convention

和文は目安30字、上限40字にする。本文の列の最大の幅 `--layout-measure`（640px）は、16px の文字で約40字に当たる。——Research

### 階層は大きさ、太さ、色で作る

いちばん大事な所は、文字の段と太さで目を引く。主な内容と補足は、大きさと文字の色（`--color-text` → `--color-text-subtle` → `--color-text-subtlest`）で分ける。見出しに色は付けない（[Color](../color/) を参照）。——Convention

### 数字を目立たせる段（metric）

数字を大きく見せたいときは、数字用の段（metric）を使う。使うのは、円グラフの中央の数字、1つの値だけを示す枠（「3 件確認中」のような短い語を含む）、グラフの合計。グラフの凡例・軸・目盛は小さい本文の段にし、グラフの題名は見出しの段にする。長い文や請求の画面の合計には使わない。——Convention

metric の段は tokens.css の `--font-metric-large`、`--font-metric-medium`、`--font-metric-small` を使う。

### コードの文字

コードの段は、コードを示すときだけに使う。文中のコードは、周りの文字の大きさに合わせて少し小さくする。——Convention

### リンクの文字

文中のリンクは `--color-link` にし、周りの文字と同じ色にしない。下線も付けて、色だけに頼らない。——Convention

### 全部を大文字にしない

欧文の語を全部大文字で書かない。読みにくく、翻訳もしにくい。略語（ID など）は大文字のままでよい。スライドの欧文の小見出しは、下の「スライド」の決まりのとおり大文字にする。——Convention

## 媒体ごとの違い

### Web・Wiki

上のとおり。このルールブックは上の Web の文字の段で組んである。Wiki の文字の段は、このページではまだ決めていない。——Draft

### スライド

#### 文字の大きさは6段だけ

スライドで使う文字の大きさは、次の6段に限る。段を増やすほど、大きさの差が意味を持たなくなる。——Convention

| 段 | 大きさ / 行送り | 太さ | 使う所 |
|---|---|---|---|
| 題名（title） | 56 / 72 | 太字 | スライドの題名。1行で、全角で約30字まで |
| 表紙の題名（display） | 48 / 64 | 太字 | 表紙 |
| 主文（lead） | 40 / 64 | 太字 | 結論の1文。6列の幅で約20字 |
| 本文（body） | 32 / 48 | ふつう | 項目、写真の名前 |
| 補足（note） | 24 / 40 | ふつう | 説明、英語の副題 |
| ラベル（label） | 20 / 32 | 太字 | 小見出し、段のラベル、ページ番号 |

#### 行送りは 8 の倍数、文字は行に乗せない

行送りは 8 の倍数にする（余白の段と同じ単位）。文字の大きさは 8 の倍数でなくてよい。文字の塊は[スライドの格子](../grid/)の行には乗せず、本文の上端と下端にそろえて、間を中身の量で配る。行送り（48、64）と行の周期（61）がそろわないので、行に乗せると下に半端な空きが残るため。——Convention

#### 大きさは Web のほぼ2倍

6段の大きさは、Web の文字の大きさのほぼ2倍に当たる（本文 32 = Web の 16 × 2）。スライドは Web の2倍の尺度で考える。——Convention

#### 20px より小さい文字は置かない

図の中の文字も同じ。遠くの席からも読めるようにする。——Convention

#### 字間を広げるのは欧文の小見出しだけ

欧文の小見出し（METHOD など）だけ、大文字にして字間を 0.12em 広げる。和文のラベルにはかけない。和文で字間を広げると、字が散って読みにくい。——Convention

#### スライドの書体の基準は Web と同じ

スライドの書体の基準は、和文を游ゴシック体、欧文を Helvetica Neue にする。Neue の付かない Helvetica ではない。太さは Regular と Bold の2つ。HTML から PDF にするスライドは、この組み合わせで組む。——Convention

#### Figma では IBM Plex Sans JP × Inter

Figma で作るスライドは、和文を含む文を IBM Plex Sans JP、欧文だけの文（小見出し、英語の副題、英語の表紙の題）を Inter にする。太さは Regular と Bold の2つ。Claude が Figma に書き込む仕組みでは游ゴシック体と Helvetica Neue が使えないので、ルールブックが「書体がない端末」用に決めている2つを使う。——Convention

Figma の文字の書式は、1つのスタイルに1つの書体しか持てない。そのため、和文の文の中の英数字も IBM Plex Sans JP の字形になる。——Convention

#### 小見出しは欧文だけで書く

小見出しには和文を入れず、欧文だけで書く（例：`POCORHYTHM / ISSUES`）。小見出しは「いまどこの話か」を示す目印なので、どのスライドでも同じ書式（Figma では Inter、太字、大文字、字間 0.12em）にそろえる。細かい内容は、すぐ下の和文の題名が伝える。——Convention

#### 小見出しの区切りは半角の「/」

小見出しの中を区切るときは、前後に半角の空白を置いた半角の「/」を使う（例：`HYDROPHONE / 2`）。全角の「｜」は Inter にない字なので使わない。パンくずの区切りと同じ記号にそろえる。——Convention

#### 小見出しは灰色

小見出しは、太字の灰色（`--color-text-subtlest`）にする。強調の青は1枚に1か所までなので、毎枚に出る小見出しには使わない。——Convention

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
| `--slide-font-title` | 700 56px / 72px |
| `--slide-font-display` | 700 48px / 64px |
| `--slide-font-lead` | 700 40px / 64px |
| `--slide-font-body` | 400 32px / 48px |
| `--slide-font-note` | 400 24px / 40px |
| `--slide-font-label` | 700 20px / 32px |
| `--slide-kicker-tracking` | 0.12em |

## 根拠と出典

- [Atlassian Design System — Typography](https://atlassian.design/foundations/typography)：段の考え方、見出しと本文の段、太さ、metric、コード、rem
- [Atlassian Design System — Applying typography](https://atlassian.design/foundations/typography/applying-typography)：使い分け、見出しと本文の決まり、太さ、リンク、大文字、文字を切らない、1行の長さ、階層
- [Atlassian Design System — App typefaces and scale](https://atlassian.design/foundations/typography/product-typefaces-and-scale)：1.2倍の段、行送りの決め方
- [@atlaskit/tokens 20.15.0](https://www.npmjs.com/package/@atlaskit/tokens)（Apache-2.0）：metric と太さの値
- [W3C — 日本語組版処理の要件（JLReq）](https://www.w3.org/TR/jlreq/)：行間、1行の字数
- [WCAG 2.2 — 1.3.1 Info and Relationships、1.4.8 Visual Presentation](https://www.w3.org/TR/WCAG22/)：見出しの印、行送り、1行の長さ
- 小林ほか（2016）：日本語を画面で読むときの1行の字数（共通デザインガイドライン「1. 文字」から）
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
