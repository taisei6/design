---
slug: components/navigation-system
title: Navigation system
nav: Overview
lead: ページを区画に分け、サイトの中の現在地と、ほかのページへの道を示す。
order: 704
group: Navigation/Navigation system
updated: 2026-12-03
---

## よい使い方

ナビゲーションの骨格（navigation system）は、ページの区画（上のナビ、左ナビ、本文など）と、その中に置くナビの部品をまとめたもの。どのページでも同じ骨格にすると、読む人は迷わない。

### 現在地は、黒の太字と橙の印で示す

Atlassian は、いま開いているページの項目を、薄い青の地、青い文字、太字、左端の縦の印の4つで示す。ルールブックでは、面を塗らず、黒の太字（`--color-text-selected`、太さ 600）と、左端の橙の線（`--color-background-selected-bold`、幅 2px、高さ 12px）で示す。色だけに頼らないよう、太字と印を必ず付ける。——Convention

### フォーカスとは分ける

キーボードで選んだ項目には、現在地とは別に、2px の黒い枠（`--color-border-focused`）を付ける。現在地の項目にフォーカスが来たら、両方を見せる。——Convention

### 区画の幅と格子は、Layout に従う

区画の幅は、決められた既定・最小・最大の値を使う。内容を並べる格子は、本文の区画の中だけに引く。決まりは [Layout](/design/components/navigation-system/layout/) に書く。——Convention

### 上のナビには、決められた項目だけを使う

上のナビには、上のナビ用の項目を使い、ふつうのボタン（Button）を置かない。決まりは [Top nav items](/design/components/navigation-system/top-nav-items/) に書く。——Convention

## 詳細

### 区画

ページは、帯（banner）、上のナビ（top nav）、左ナビ（side nav）、本文（main）、横の区画（panel）、チャットの区画（chat panel）に分かれる。区画の役割、開け閉め、幅の変え方と覚え方、画面がせまいときの重なり方、区画のアクセシビリティ、上のナビの色の変更は [Layout](/design/components/navigation-system/layout/) に書く。——Convention

### 上のナビの項目

上のナビは、左・中央・右の3か所に、決められた順で項目を置く。項目の順、ロゴや検索の寸法、幅による変わり方、色の変更に合わせる決まり、項目のアクセシビリティは [Top nav items](/design/components/navigation-system/top-nav-items/) に書く。——Convention

### 骨格の仲間

| 部品 | 使う場面 |
|---|---|
| [Layout](/design/components/navigation-system/layout/) | ページを区画に分け、開け閉めと幅を受け持つ |
| [Top nav items](/design/components/navigation-system/top-nav-items/) | 上のナビに置く、決められた項目 |

### ナビのアクセシビリティ

- **ナビの名前**：名前に区画の役割の言葉（「ナビ」など）を入れない。「左のナビ」のような位置の言葉でなく、中身を表す言葉にする。同じナビを別の場所にも出すときは、同じ名前にする。区画ごとの既定の名前は [Layout](/design/components/navigation-system/layout/) に書く。——Convention
- **入れ子**：ナビの段の入れ子は少なくする。入れ子にするなら、上の段へ戻るボタンを必ず置く。——Convention

## 媒体ごとの違い

### このルールブック（Astro）

骨格は `src/layouts/Base.astro`（上のナビ）と `src/layouts/Doc.astro`（左ナビ・題名の帯・本文・目次）。——Draft

- 骨格は TK Wiki と同じ（2026-12-03 に戻した）。幅 1220px の枠を中央に置き、外は灰色の地にする。
- 上のナビの高さは 64px（`--layout-header`）。左はナビの列と同じ幅で、サイト名を置く。ページと同じ地（`--elevation-surface`）に下線を引く。
- 左ナビの幅は 260px（`--layout-nav`）。幅は変えられない。行の高さ 32、文字は 500 14/20。章は開け閉めでき、いまのページを含む章だけを開いておく。開いたときは、いまのページの行が見える所までナビを動かす。
- 画面の幅が 900px 以下になると、左ナビは隠れる。上のナビの右のボタン（`aria-expanded` 付き）で開く。境目は TK Wiki と同じ。
- 区画の印は、左ナビ（`nav`、名前「Rulebook navigation」）、本文（`main`）、目次（`aside`、名前「On this page」）、前後のページ（`nav`、名前「Previous and next pages」）。
- 飛ばすリンクは、まだない。

### Wiki（Quartz）

左のファイル一覧で、いまのページを上と同じ形で示す。——Draft

左ナビの値は、atlassian.design のサイドナビを測って合わせた。行の高さ 32px、文字の太さ 500（いまのページも 500）、入れ子の字下げ 12px。章の見出しは 12/16 の太字で `--color-text-subtlest`。——Convention

検索のボタンは、枠のない控えめなボタンにしている（atlassian.design のヘッダーの Search と同じ形）。——Convention

### 目次（ルールブックと Wiki）

右の目次は、Atlassian の「Contents」の形にする。左のナビより控えめにし、地も太さも変えない。——Convention

- 各行の左に 1px の線（`--color-border`）を引く。項目は 500 12px/16px、`--color-text-subtlest`、上下の余白 6px、左の余白 12px。小見出しはさらに 16px 下げる。
- いま読んでいる節は、文字を `--color-text-selected`、その行の左の線を `--color-border-selected` にする。
- マウスを重ねると `--color-text-subtle` に変わり、下線が付く。
- 見出しは「Contents」（600 12px/16px、`--color-text`）。
- 「いま読んでいる節」は、画面の上から 60% の線を越えた見出しのうち、いちばん下のもの。ページの頭で、どの見出しも線を越えていないときは、印を付けない。

### スライド

使わない。

### 印刷する文書

使わない。

## 値

| 名前 | 値 | 補足 |
|---|---|---|
| `--color-background-selected` | `#0515240F`（マウスを重ねると `#0B120E24`） | 選んだ項目の地。ルールブックの左ナビの現在地には塗らない |
| `--color-text-selected` | `#292A2E` | 現在地の文字。太さは 600 |
| `--color-background-selected-bold` | `#EF5600` | 左端の印。幅 2px、高さ 12px、上下の真ん中 |

区画の寸法（Atlassian の既定・最小・最大の幅）は [Layout](/design/components/navigation-system/layout/) に、上のナビの項目の寸法は [Top nav items](/design/components/navigation-system/top-nav-items/) に書く。

## 非推奨の部品との関係

Atlassian の Page layout、Side navigation、Atlassian navigation は非推奨になり、この骨格（Navigation system）にまとめられた。新しく作るときは、このページに従う。——Convention

それぞれの元の決まりは、Deprecated のまとまりに写してある：[Page layout](/design/components/page-layout/)、[Side navigation](/design/components/side-navigation/)、[Atlassian navigation](/design/components/atlassian-navigation/)。——Convention

## 根拠と出典

- [Atlassian Design System — Navigation system](https://atlassian.design/components/navigation-system/examples)：骨格と部品のまとまり
- 区画と上のナビの項目の出典は、[Layout](/design/components/navigation-system/layout/) と [Top nav items](/design/components/navigation-system/top-nav-items/) の各ページに書く
- [Atlassian Design System — Side navigation（Usage）](https://atlassian.design/components/side-navigation/usage)：ナビの名前の付け方、入れ子（Atlassian ではやめた部品。この2つの決まりだけを使った）
- [Atlassian Design System — Color](https://atlassian.design/foundations/color)：選択中は色と別の手がかりを組にする、フォーカスと分ける
- Atlassian の `@atlaskit/side-nav-items` 2.8.5：現在地の地・文字・左端の印（2×12px）

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-02 | 現在地の示し方を書いた（Atlassian の値） |
| 2026-12-02 | 目次を Atlassian の「Contents」の形にした（Wiki と同じ） |
| 2026-12-03 | 非推奨の3部品（Page layout、Side navigation、Atlassian navigation）との関係を書いた |
| 2026-12-02 | Atlassian の Navigation system（Layout、Top nav items）をトレースし、区画・幅・アクセシビリティの決まりを足した。題名を「ナビゲーションの骨格」に変えた。現在地の見出しを本文に合わせて「4つ」に直した |
| 2026-12-03 | Wiki の節を、Atlassian に合わせた Wiki の今の値（_wiki 8838820）に書き直した |
| 2026-12-03 | Atlassian と照合し、チャットの区画、区画の縮み方と重なり方、幅の覚え方、飛ばすリンクと幅を変えるキー、上のナビの項目の順・幅による変わり方・色の変更・フォーカスを足した。非推奨の3部品のページへのリンクを足した |
| 2026-12-03 | このルールブックの節を、atlassian.design に合わせた今の寸法に書き直した |
| 2026-12-03 | このルールブックの節を、TK Wiki と同じ骨格に戻した今の寸法に書き直した |
| 2026-12-03 | 下のページ（Layout、Top nav items）を別のページに分け、ここには要約とリンクを残した |
| 2026-12-03 | Web の地を灰（`#EEEEEE`）にしたのに合わせ、値の表の明るいときの値を tokens.css の新しい値にした（[Color](/design/foundations/color/) の「Web の地は明るい灰」） |
| 2026-12-03 | 青のアクセントをやめたのに合わせ、現在地とフォーカスの示し方（青の地と文字から、黒の太字と橙の印へ）を書き直した（[Color](/design/foundations/color/) の「アクセントは橙の印だけ」） |
