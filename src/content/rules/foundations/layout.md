---
slug: foundations/grid
title: 格子
nav: Grid
lead: 枠・ナビ・本文の列・目次の寸法と、画面幅ごとの変わり方。
order: 5
updated: 2026-12-02
---

## よい使い方

格子（Grid）は、本文の領域の中身を同じ線にそろえるための下敷きである。列、溝、余白の3つでできている。

### 格子は本文の領域にだけ引く

格子を引くのは、本文の領域（main content area）だけ。ヘッダー、左のナビ、横の板（panel）には引かない。それらの寸法は骨格の側で決める。——Convention

### 列にそろえるのは中身の入れ物

列の境目にそろえるのは、文の塊、画像、表、カード、入力のまとまりといった、いちばん外側の入れ物だけ。ボタンやアイコンのような小さな要素は格子にそろえず、[余白](../spacing/)の段で間隔を決める。入れ物の中も余白の段で組む。——Convention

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

入れ物の中に列を引きたいときも、考え方（列、溝、余白）は同じ。ただし値は本文の領域の格子を使わず、[余白](../spacing/)の段から選ぶ。——Convention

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

#### 単位は 8px

スライドの位置と大きさは、すべて 8 の倍数にする。Web の尺度（4px）のちょうど2倍なので、Web の余白の段を2倍すればスライドでも使える。——Convention

#### 12列の格子

1920×1080 の画面に、左右の余白 112、列 112、列の間 32 で12列を引く。n 列ぶんの幅は 144n − 32（3列 400、4列 544、6列 832、8列 1120、12列 1696）。——Convention

<svg viewBox="0 0 1920 1080" width="100%" role="img" aria-label="1920×1080 の画面に引いた12列の格子" style="margin-top:var(--gap-text-to-figure);border:1px solid var(--color-border)"><rect x="0" y="0" width="1920" height="1080" style="fill:var(--elevation-surface)"/><g style="fill:var(--color-background-information)"><rect x="112" y="104" width="112" height="872"/><rect x="256" y="104" width="112" height="872"/><rect x="400" y="104" width="112" height="872"/><rect x="544" y="104" width="112" height="872"/><rect x="688" y="104" width="112" height="872"/><rect x="832" y="104" width="112" height="872"/><rect x="976" y="104" width="112" height="872"/><rect x="1120" y="104" width="112" height="872"/><rect x="1264" y="104" width="112" height="872"/><rect x="1408" y="104" width="112" height="872"/><rect x="1552" y="104" width="112" height="872"/><rect x="1696" y="104" width="112" height="872"/></g><g style="fill:var(--color-text-subtle);font:400 40px var(--family-sans)"><text x="112" y="72">余白 112</text><text x="256" y="1040">列 112・間 32</text><text x="1808" y="72" text-anchor="end">1920 × 1080</text></g></svg>

#### 端を列の境目にそろえる

文字の塊、写真、箱の左端と右端は、どれも列の境目に合わせる。版面の上下は y104〜976。——Convention

#### 縦は見出し帯と6行

見出し帯は y104〜208（小見出しの行 32 ＋ 題名の行 72）。間を 32 空けて、本文を y240〜976 に置く。本文は6行で、行 96、行の間 32。n 行ぶんの高さは 128n − 32 で、2行ぶん（224）は本文の3等分、3行ぶん（352）は2等分にもなる。——Convention

#### 上端と下端を行の境目にそろえる

写真、箱、図の上端と下端は、行の境目に合わせる。本文の下端は、どのスライドでも 976 にそろえる。ページ番号は、右端を 1808 にそろえて y1008〜1040 に置く。——Convention

#### 写真の縦横比は保つ

写真を区画に入れるときは、元の縦横比を保ち、切るのは 5% 以内にする。たとえば 16:9 の写真は 9列×6行（1264×736）なら 3.4%、3:2 の写真は 4列×3行（544×352）なら 2.9% 切るだけで入る。——Convention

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
| `--slide-unit` | 8px |
| `--slide-margin-x` | 112px |
| `--slide-column` | 112px |
| `--slide-gutter` | 32px |
| `--slide-margin-top` / `-bottom` | 104px |
| `--slide-body-top` | 240px（本文の上端） |
| `--slide-row` | 96px（6行） |
| `--slide-row-gap` | 32px |

## 根拠と出典

- [Atlassian Design System — Grid](https://atlassian.design/foundations/grid)：本文の領域だけに引く12列、そろえるもの・そろえないもの、画面幅ごとの区切り、格子の3つの種類
- [Atlassian Design System — Spacing](https://atlassian.design/foundations/spacing)：8px を基本の段にした余白の尺度
- このルールブックの実装：`public/tokens.css` の `--layout-*`、`src/layouts/Doc.astro`、`src/layouts/Base.astro`
- スライドを作ったときのユーザーの判断（格子に全要素をそろえる、下端をそろえる）

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-02 | スライドの格子を決めた。単位 8px、12列（余白 112、列 112、間 32） |
| 2026-12-02 | スライドの縦の格子を決めた。見出し帯 y104〜208、本文 y240〜976 を6行 |
| 2026-12-02 | Web の格子を加えた。Atlassian の Grid をトレースし、このルールブックの骨格の寸法を書いた |
