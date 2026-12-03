---
slug: foundations/grid
title: Grid
nav: Grid
lead: 枠・ナビ・本文の列・目次の寸法と、画面幅ごとの変わり方。
order: 5
updated: 2026-12-03
---

## よい使い方

格子（Grid）は、本文の領域の中身を同じ線にそろえるための下敷きである。列、溝、余白の3つでできている。

### 格子は本文の領域にだけ引く

格子を引くのは、本文の領域（main content area）だけ。ヘッダー、左のナビ、横の板（panel）には引かない。それらの寸法は骨格の側で決める。——Convention

### 列にそろえるのは中身の入れ物

列の境目にそろえるのは、文の塊、画像、表、カード、入力のまとまりといった、いちばん外側の入れ物だけ。ボタンやアイコンのような小さな要素は格子にそろえず、[Spacing](../spacing/) の段で間隔を決める。入れ物の中も余白の段で組む。——Convention

### 溝と余白にはみ出さない

中身は列の中に収める。列の間の溝（gutter）や、外側の余白（margin）にはみ出すと、そろいが崩れて先が読めない形になる。——Convention

### 画面幅の区切りは画面全体の幅で決める

格子を切り替える区切り（breakpoint）は、本文の領域の幅ではなく、画面全体の幅で決める。ナビや横の板を出し入れしても、区切りは変わらない。——Convention

### 読み物は幅を狭く固定する

長く読む文章（記事、説明書、このルールブック）は、最大の幅を狭く固定した格子に置き、1行を長くしない。行が長すぎると読みにくい。——Convention

## 詳細

### 格子の3つの要素

| 要素 | 内容 |
|---|---|
| 列（column） | 本文の領域を12等分した縦の帯 |
| 溝（gutter） | 列と列の間。中身どうしを一定の間隔で離す |
| 余白（margin） | いちばん外の列と、本文の領域の端との間 |

中身は 12、6、4 列などにまたがって置ける。中央に寄せるときは 8、10、12 列にまたがらせる。——Convention

### 格子の種類は3つ

| 種類 | 最大の幅（余白を含む） | 使う場面 |
|---|---|---|
| 広い固定（fixed-wide） | 1296px | 一覧、検索結果、ダッシュボード。ふだんはこれ |
| 狭い固定（fixed-narrow） | 864px | 記事、説明書など、読むことが主のページ |
| 伸びる（fluid） | なし | 横に伸び続ける中身（かんばん、ホワイトボード） |

固定の格子は、本文の領域の中央に置く。本文の領域が最大の幅より狭いときは、伸びる格子と同じに振る舞う。伸びる格子は控えめに使う。広い画面では行が長くなり、要素どうしの関係も崩れる。——Convention

構造のある中身を狭い格子に詰めない。読み物を広い格子に置かない。——Convention

### 画面幅ごとの切り替え（Atlassian の既定）

| 端末 | 区切り | 画面の幅 | 列 | 溝 | 余白 |
|---|---|---|---|---|---|
| スマホ | xxs | 320〜479px | 2 | 12px（`--space-3`） | 16px（`--space-4`） |
| タブレット | xs | 480〜767px | 6 | 12px | 16px |
| タブレット | s | 768〜1023px | 6 | 12px | 16px |
| パソコン | m | 1024〜1439px | 12 | 16px（`--space-4`） | 32px（`--space-8`） |
| パソコン | l | 1440〜1767px | 12 | 16px | 32px |
| パソコン | xl | 1768px〜 | 12 | 16px | 32px |

画面を設計するときは、この表の大きさのうち2つ以上で確かめる。スマホ（xxs）は必ず入れる。——Convention

### 入れ物の中の格子は余白の段で作る

入れ物の中に列を引きたいときも、考え方（列、溝、余白）は同じ。ただし値は本文の領域の格子を使わず、[Spacing](../spacing/) の段から選ぶ。——Convention

### 浮かぶものは格子の外

ダイアログ、ツールチップ、メニューのように、ページの上に浮かぶものは格子にそろえない。——Convention

### このルールブックの骨格

このルールブックは、ヘッダー、左のナビ、本文の領域の3つでできている。本文の領域の中は、本文の列と目次の2列で、12列の格子は使っていない。読み物なので、本文の列の幅を `--layout-measure`（640px、16px の文字で約40字）までに抑えている。——Convention

<svg viewBox="0 0 1220 520" width="100%" role="img" aria-label="パソコンの幅でのルールブックの骨格。上にヘッダー、左にナビ、右の本文の領域に本文の列と目次" style="margin-top:var(--gap-text-to-figure);border:1px solid var(--color-border)"><rect x="0" y="0" width="1220" height="520" style="fill:var(--elevation-surface)"/><g style="fill:var(--elevation-surface-sunken)"><rect x="0" y="0" width="1220" height="64"/><rect x="0" y="64" width="260" height="456"/></g><g style="fill:var(--color-background-information)"><rect x="308" y="112" width="630" height="360"/><rect x="986" y="112" width="184" height="200"/></g><g style="stroke:var(--color-border-bold);stroke-width:1;fill:none"><line x1="0" y1="64" x2="1220" y2="64"/><line x1="260" y1="64" x2="260" y2="520"/></g><g style="fill:var(--color-text-subtle);font:400 18px var(--family-sans)"><text x="24" y="40">ヘッダー 高さ 64</text><text x="24" y="104">ナビ 260</text><text x="324" y="148">本文の列 最大 640</text><text x="1002" y="148">目次 184</text><text x="276" y="100">余白 48</text><text x="938" y="300">間 48</text><text x="1196" y="40" text-anchor="end">枠 最大 1220</text></g></svg>

### 画面幅ごとの変わり方（このルールブック）

| 画面の幅 | 変わること |
|---|---|
| 1101px〜 | ナビ・本文の列・目次の3列。本文の領域の外側の余白は `--layout-gutter`（48px） |
| 901〜1100px | 目次を隠す。ナビと本文の列の2列 |
| 601〜900px | ナビを隠し、ヘッダーのボタンで開く。余白は `--layout-gutter-tablet`（40px） |
| 〜600px | 左右の余白を `--layout-gutter-mobile`（24px）、上下を 32px にする |

区切りの値（600、900、1100px）は `src/layouts/Doc.astro` と `src/layouts/Base.astro` に直接書いてあり、tokens.css にはない。Atlassian の区切り（480、768、1024、1440、1768px）とも違う。合わせるかどうかは、まだ決めていない。——Draft

## 媒体ごとの違い

### Web・Wiki

このルールブックは上の「このルールブックの骨格」のとおり。Wiki の骨格の値は、このページではまだ決めていない。——Draft

### スライド

スライドの決まりは3層に分ける。このページに書くのは、どのスライドでも変えない数字（基礎）。組み方の判断（原則）と目指す水準（見本）は [Slides](../../patterns/slides/) に書く。——Convention

#### 12列×12行の格子

1920×1080 の画面に、上下左右とも 124 の余白をとる。版面は x124〜1796、y124〜956（1672×832）。——Convention

列は12、列 99、列の間 44。n 列ぶんの幅は 143n − 44（3列 385、4列 528、5列 671、6列 814、7列 957、12列 1672）。列の左端は x = 124 + 143k。——Convention

行は12、行 17、行の間 44。本文は y268〜956（688）。行の上端は y = 268 + 61k、m 行ぶんの高さは 61m − 44（3行 139、4行 200、6行 322、12行 688）。よく使う配置に縦の2・3・4等分が要るので、12行にした。——Convention

<svg viewBox="0 0 1920 1080" width="100%" role="img" aria-label="1920×1080 の画面に引いた12列×12行の格子" style="margin-top:var(--gap-text-to-figure);border:1px solid var(--color-border)"><rect x="0" y="0" width="1920" height="1080" style="fill:var(--elevation-surface)"/><rect x="124" y="124" width="1672" height="104" style="fill:var(--color-background-neutral)"/><g style="fill:var(--color-background-information)"><rect x="124" y="124" width="99" height="832"/><rect x="267" y="124" width="99" height="832"/><rect x="410" y="124" width="99" height="832"/><rect x="553" y="124" width="99" height="832"/><rect x="696" y="124" width="99" height="832"/><rect x="839" y="124" width="99" height="832"/><rect x="982" y="124" width="99" height="832"/><rect x="1125" y="124" width="99" height="832"/><rect x="1268" y="124" width="99" height="832"/><rect x="1411" y="124" width="99" height="832"/><rect x="1554" y="124" width="99" height="832"/><rect x="1697" y="124" width="99" height="832"/></g><g style="fill:var(--color-border-information);opacity:0.5"><rect x="124" y="268" width="1672" height="17"/><rect x="124" y="329" width="1672" height="17"/><rect x="124" y="390" width="1672" height="17"/><rect x="124" y="451" width="1672" height="17"/><rect x="124" y="512" width="1672" height="17"/><rect x="124" y="573" width="1672" height="17"/><rect x="124" y="634" width="1672" height="17"/><rect x="124" y="695" width="1672" height="17"/><rect x="124" y="756" width="1672" height="17"/><rect x="124" y="817" width="1672" height="17"/><rect x="124" y="878" width="1672" height="17"/><rect x="124" y="939" width="1672" height="17"/></g><g style="fill:var(--color-text-subtle);font:400 40px var(--family-sans)"><text x="124" y="84">余白 124</text><text x="124" y="1040">列 99・間 44／行 17・間 44</text><text x="1796" y="84" text-anchor="end">1920 × 1080</text></g></svg>

#### 見出し帯は y124〜228

小見出し（20/32）を y124、題名（56/72）を y156〜228 に置き、題名の下を 40 空けて本文を y268 から始める。見出しのないページ（写真だけなど）は行に乗せず、版面 y124〜956 をそのまま使う。——Convention

#### 端を列の境目にそろえる

文字の塊、写真、箱の左端と右端は、どれも列の境目に合わせる。——Convention

#### 行に合わせるのは写真と図だけ

写真と図の上端・下端は行の境目に置く。文字と箱は行に乗せず、本文の上端と下端（または写真の端）にそろえ、間は中身の量で配る。文字の行送り（48、64）と行の周期（61）は公倍数が小さくならないので、文字を行に乗せると項目の間が不ぞろいになり、下に半端な空きが残る。——Convention

写真の下に文章や箱が付くときは、写真の上端だけを行に合わせ、写真の高さは文章（箱）を除いた残りにする。——Convention

#### 写真は区画に合わせて切る

写真の比率で区画を選ばず、格子の区画に合わせて切る（`object-fit: cover`）。ただし区画の細長さ（長い辺 ÷ 短い辺）は、横長は 2.0 まで（1.78＝16:9 以下が好ましい）、縦長は 2.6 まで（2.0 以下に留める）。細長く切ると、写っているものが分からなくなる。限度を超える区画は使わず、組み方を変える（列を減らして写真を細くし、文を広げる、など）。——Convention

#### 8px 単位は余白と行送りだけ

格子（143、61）は 8 の倍数ではない。8px の単位は、[余白の段](../spacing/)と[文字の行送り](../typography/)だけに使う。——Convention

#### ページ番号は右下

ページ番号は、右端を版面の右端 1796 にそろえ、上端を y988（本文の下端 ＋ 32）に置く。文字はラベルの段。——Convention

### 印刷する文書

まだ決めていない。

## 値

### Web

値は [tokens.css](/design/tokens.css) にある。

| 名前 | 値 | 使う所 |
|---|---|---|
| `--layout-frame` | 1220px | 枠の最大の幅 |
| `--layout-header` | 64px | ヘッダーの高さ |
| `--layout-nav` | 260px | 左のナビの幅 |
| `--layout-measure` | 640px | 本文の列の最大の幅 |
| `--layout-toc` | 184px | 目次の幅 |
| `--layout-gutter` | 48px（`--space-12`） | 本文の領域の余白、本文の列と目次の間 |
| `--layout-gutter-tablet` | 40px（`--space-10`） | 900px 以下の余白 |
| `--layout-gutter-mobile` | 24px（`--space-6`） | 600px 以下の左右の余白 |

Atlassian の12列の格子の値（上の「画面幅ごとの切り替え」の表）と、格子の最大の幅（1296px、864px）は tokens.css にまだない。いまの媒体では12列の Web の格子を使っていない。

### スライド

値は [slides.css](/design/slides.css) にある。

| 名前 | 値 |
|---|---|
| `--slide-margin-x` / `-top` / `-bottom` | 124px |
| `--slide-column` | 99px |
| `--slide-gutter` | 44px |
| `--slide-body-top` | 268px（本文の上端） |
| `--slide-body-height` | 688px |
| `--slide-rows` | 12 |
| `--slide-row` | 17px |
| `--slide-row-gap` | 44px |
| `--slide-header-gap` | 40px（題名の下の空き） |
| `--slide-page-number-top` | 988px |
| `--slide-photo-max-ratio-landscape` / `-portrait` | 2 / 2.6 |
| `--slide-unit` | 8px（余白の段と行送りだけ） |

## 根拠と出典

- [Atlassian Design System — Grid](https://atlassian.design/foundations/grid)：本文の領域だけに引く12列、そろえるもの・そろえないもの、画面幅ごとの区切り、格子の3つの種類
- [Atlassian Design System — Spacing](https://atlassian.design/foundations/spacing)：8px を基本の段にした余白の尺度
- このルールブックの実装：`public/tokens.css` の `--layout-*`、`src/layouts/Doc.astro`、`src/layouts/Base.astro`
- スライドを作ったときのユーザーの判断（格子に全要素をそろえる、本文の上端と下端にそろえる、写真は格子を優先する、細長さの限度）

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-02 | スライドの格子を決めた。単位 8px、12列（余白 112、列 112、間 32） |
| 2026-12-02 | スライドの縦の格子を決めた。見出し帯 y104〜208、本文 y240〜976 を6行 |
| 2026-12-02 | Web の格子を加えた。Atlassian の Grid をトレースし、このルールブックの骨格の寸法を書いた |
| 2026-12-03 | スライドの格子を組み直した。余白 124、12列（列 99、間 44）×12行（行 17、間 44）、本文 y268〜956。文字は行に乗せず、写真と図だけを行に合わせる。写真は区画に合わせて切り、細長さに限度を置く（「縦横比を保ち 5% 以内」は取り消し）。ページ番号は x1796・y988 |
