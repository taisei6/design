---
title: Table
nav: Table
lead: 値や比較を、行と列で見せる。
order: 1005
group: Text and data display
updated: 2026-12-03
---

Atlassian の Table は試作の部品で、いまは製品での利用を勧めていない（代わりに [Dynamic table](../dynamic-table/) を勧めている）。使い方のページもない。このページでは、Atlassian が「簡単な表はふつうの HTML の表で作る」としていることに従い、Table の見本と、Dynamic table・Table tree の表の決まりから、ふつうの表の決まりをまとめる。

## よい使い方

### 表は表のデータにだけ使う

表は、行と列で整理できるデータのためだけに使う。見た目を並べるための配置に使わない。——Standard

### 見出しの行を必ず付ける

列の見出しのない表を作らない。列の見出しには、その列に何があるかを簡単な言葉で書く。——Standard

### 線は横だけ

行の区切りは横の線だけで示す。縦の線と外枠は引かない。見出しの行の下だけ太い線にする。——Convention

### 省略せず、折り返す

中身がマスに収まらないときは、末尾を省略（truncate）せず、複数行に折り返す。——Standard

### 地の色だけで意味を伝えない

行やマスの地の色だけで、大事な意味を伝えない。言葉や印と組にする。——Standard

## 詳細

### 部分

| 部分 | 役割 |
|---|---|
| 見出しの行（head） | 列ごとに、何の情報かを示す。表が長いときは、スクロールしても上に残してよい |
| 見出しのマス（head cell） | 1つの列の名前 |
| 行（row） | 別々のマスが1つのまとまりであることを示す |
| マス（cell） | 1つの値 |

### 込み入った表には名前を付ける

込み入った表には、目に見える表の名前（caption）を付ける。名前を見せないときは、読み上げ用の名前を付ける。両方は付けない。——Standard

### 見出しのマスに、リンクやボタンを置かない

見出しのマスには、リンクやボタンなどの操作を置かない。——Convention

### 操作が要るときは、別の部品にする

| したいこと | 使う部品 |
|---|---|
| 並べ替え、ページ送り、行の入れ替え、行を選ぶ | [Dynamic table](../dynamic-table/) |
| 行を開いて、入れ子の行を見せる | [Table tree](../table-tree/) |

### 横にはみ出すときは、まず表を簡単にする

横のスクロールは、スクロールできることが見てわからないと使いにくい。はみ出す前に、列を減らすなどして表を簡単にできないか考える。——Convention

## 媒体ごとの違い

### Web・Wiki

ルールブックと Wiki の表は、Markdown の表で書く。ルールブックの表は横線だけにし、文字は `--font-ui`（14px）、見出しのマスは太さ 600 の `--color-text-subtle`、見出しの下に 2px、行の間に 1px の線（どちらも `--color-border`）を引く。——Convention

Wiki の表は、Atlassian の本文の表と同じにしている。行の高さ 48px、マスの内側 8px、文字は上下の中央。見出しのマスは太さ 700 の `--color-text`。そのため、見出しの太さと色、行の高さがルールブックの表（太さ 600 の `--color-text-subtle`）と違う。どちらかにそろえるかは、まだ決めていない。——Draft

### スライド

表を置くときも、線は横だけにする。文字は [Typography](../../foundations/typography/) の「スライド」の節の段から選び、20px より小さくしない。——Draft

### 印刷する文書

Web と同じく、線は横だけにし、見出しの行を付ける。——Draft

## 値

ルールブックの値。

| 部分 | トークン | 値 |
|---|---|---|
| 文字 | `--font-ui` | 400 14px / 1.45 |
| 見出しのマスの文字 | `--color-text-subtle` | `#505258`、太さ 600 |
| 見出しの下の線 | `--color-border`、`--border-width-selected` | 2px |
| 行の間の線 | `--color-border`、`--border-width` | 1px |
| 見出しのマスの内側の余白 | — | 上下 10px、左右 8px |
| マスの内側の余白 | — | 上下 14px、左右 8px |

Atlassian の Table の値（参考）。

| 部分 | トークン | 値 |
|---|---|---|
| 見出しの行の地 | `--elevation-surface` | `#EEEEEE`。上に残すとき、下の行が透けないようにする |
| 見出しの下の線 | `color.border`、`border.width.selected` | 2px |
| 行の間の線 | `color.border`、`border.width` | 1px |
| 行の高さ | — | 48px |
| マウスを重ねた行 | `--color-background-neutral-subtle-hovered` | `#0515240F` |
| 選んだ行 | `--color-background-selected` | `#0515240F`。マウスを重ねると `--color-background-selected-hovered` |

## 根拠と出典

- [Atlassian Design System — Table（Examples）](https://atlassian.design/components/table/examples)：試作の部品であること、見出しの行・行・マスの組み立て、行を選ぶ表、開く行
- [Atlassian Design System — Dynamic table（Usage）](https://atlassian.design/components/dynamic-table/usage)：表の名前、配置に使わない、見出しの行、見出しに操作を置かない、色だけに頼らない
- [Atlassian Design System — Dynamic table（Examples）](https://atlassian.design/components/dynamic-table/examples)：操作が要らないときはふつうの HTML の表、横のはみ出し
- [Atlassian Design System — Table tree（Usage）](https://atlassian.design/components/table-tree/usage)：簡単な表はふつうの HTML の表、省略せず折り返す
- Atlassian の `@atlaskit/table` 1.3.6（`ui/thead.compiled.css`、`ui/tr.compiled.css`）：線、行の高さ、行の色
- [WCAG 2.2 — 1.3.1 Info and Relationships](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html)：表の構造
- [WCAG 2.2 — 1.4.1 Use of Color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html)：色だけで伝えない

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-02 | 初版。Atlassian の Table をトレースし、Dynamic table と Table tree の表の決まりを足した |
| 2026-12-03 | Wiki の節を、Atlassian に合わせた Wiki の今の値（_wiki 8838820）に書き直した |
| 2026-12-03 | Web の地を灰（`#EEEEEE`）にしたのに合わせ、値の表の明るいときの値を tokens.css の新しい値にした（[Color](/design/foundations/color/) の「Web の地は明るい灰」） |
| 2026-12-03 | 文字の濃さを 2 段にしたのに合わせ、`--color-text-subtle` の明るいときの値を `#505258` にした（[Color](/design/foundations/color/) の「文字の濃さは 2 段」） |
| 2026-12-03 | 青のアクセントをやめたのに合わせ、値の表の選んだ行の地（青から中立の灰）を書き直した（[Color](/design/foundations/color/) の「アクセントは橙の印だけ」） |
