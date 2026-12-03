---
slug: components/navigation-system
title: Navigation system
nav: Navigation system
lead: ページを区画に分け、サイトの中の現在地と、ほかのページへの道を示す。
order: 704
group: Navigation
updated: 2026-12-03
---

## よい使い方

ナビゲーションの骨格（navigation system）は、ページの区画（上のナビ、左ナビ、本文など）と、その中に置くナビの部品をまとめたもの。どのページでも同じ骨格にすると、読む人は迷わない。

### 現在地は、地・文字・太さ・印の4つで示す

いま開いているページの項目は、薄い青の地（`--color-background-selected`）、青い文字（`--color-text-selected`）、太字、左端の縦の印の4つで示す。色だけに頼らないよう、太字と印を必ず付ける。——Convention

### フォーカスとは分ける

キーボードで選んだ項目には、現在地とは別に、2px の青い枠（`--color-border-focused`）を付ける。現在地の項目にフォーカスが来たら、両方を見せる。——Convention

### 区画の幅は、決められた値を使う

左ナビなどの幅は、既定・最小・最大の値が組になっている。画面の幅や、開いている区画の組み合わせが変わっても崩れないように作られている。値を変えるときは、画面の幅、区画の組み合わせ、利用者による幅の変更、アクセシビリティのすべてで確かめる。——Convention

### 格子は本文の区画の中だけで使う

内容を並べる格子（grid）は、本文の区画（main）の中だけに引く。左ナビや横の区画（panel）を格子に含めない。——Convention

## 詳細

### 区画

| 区画 | 役割 |
|---|---|
| 帯（banner、任意） | 画面のいちばん上。サイト全体への知らせ |
| 上のナビ（top nav） | 帯の下。高さ 56px。左・中央・右の3か所に項目を置く |
| 左ナビ（side nav） | 画面の始まりの側の端。上・中・下の3か所に分かれ、中だけがスクロールする |
| 本文（main） | ページの見出しと中身。残りの幅をすべて使う |
| 横の区画（panel、任意） | 本文の隣、左ナビの反対側。選んだものの詳しい中身など |

### 開く・閉じる・幅を変える

- 左ナビは、上のナビの切り替えボタンで開け閉めする。キーボードの近道（Ctrl+[）も使える。——Convention
- 左ナビと横の区画は、境目をつまんで幅を変えられる。幅を変えても、区画が閉じたり重なったりはしない。——Convention
- 閉じてまた開いたとき、区画は前の幅を覚えている。——Convention
- 左ナビを閉じた状態で切り替えボタンにマウスを重ねると、左ナビが一時的に重なって開く。——Convention

### 画面がせまいとき

- 画面の幅が 1,023px 以下では、左ナビは閉じ、開くと本文の上に重なる。——Convention
- 区画が並ばなくなったら、まず横の区画が本文に重なる。——Convention

### アクセシビリティ

- **読む順番**：区画の並び（HTML の順番）が、キーボードとスクリーンリーダーで移る順番になる。決められた並びを崩さない。——Convention
- **区画の印（landmark）**：上のナビ、左ナビ、本文、横の区画には、区画の役割（`nav`、`main` など）を付ける。同じ区画に2つ目の印を重ねない。——Convention
- **区画の名前**：左ナビの既定の名前は「Sidebar」。横の区画には中身に合った名前を付ける（例：プロジェクトの詳細）。名前に区画の役割の言葉（「ナビ」など）を入れない。「左のナビ」のような位置の言葉でなく、中身を表す言葉にする。同じナビを別の場所にも出すときは、同じ名前にする。——Convention
- **飛ばすリンク（skip link）**：キーボードの利用者が、各区画へ直接移れるリンクを用意する。——Convention
- **拡大**：本文と横の区画は、最小の幅を 320px にする。400% に拡大しても、横にスクロールせずに読めて操作できるようにする。表や地図のように2方向に広がるものは例外。——Standard
- **幅の変更**：境目にフォーカスを置き、矢印キーで広げたり狭めたりできる。Home で最小、End で最大。——Convention
- **入れ子**：ナビの段の入れ子は少なくする。入れ子にするなら、上の段へ戻るボタンを必ず置く。——Convention

### 上のナビの項目

- アイコンだけのボタンやロゴのリンクには、意味のある名前を付ける。その名前はツールチップにも使う。——Convention
- 上のナビの項目がポップアップやメニューを開くなら、開いているかどうか（`aria-expanded`）と、何を開くか（`aria-controls`、`aria-haspopup`）を伝える。——Convention
- 上のナビには、決められた項目だけを置く。ほかの要素を足すと、サイトどうしの一貫性が崩れる。——Convention

## 媒体ごとの違い

### このルールブック（Astro）

骨格は `src/layouts/Base.astro`（上のナビ）と `src/layouts/Doc.astro`（左ナビ・題名の帯・本文・目次）。——Draft

- 上のナビの高さは 64px（`--layout-header`）。Atlassian の 56px より高い。
- 左ナビの幅は 260px（`--layout-nav`）で固定。幅は変えられない。Atlassian の既定 320px・最小 240px とは違う。
- 画面の幅が 900px 以下になると、左ナビは隠れる。上のナビのメニューのボタン（`aria-expanded` 付き）で、画面いっぱいに重ねて開く。Atlassian の 1,023px とは境目が違う。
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
| `--color-background-selected` | `#E9F2FE`（マウスを重ねると `#CFE1FD`） | 現在地の地 |
| `--color-text-selected` | `#1868DB` | 現在地の文字。太さは 600 |
| `--color-background-selected-bold` | `#1868DB` | 左端の印。幅 2px、高さ 12px、上下の真ん中 |

### 区画の寸法（Atlassian）

tokens.css には置かない。このサイトの骨格の寸法は `--layout-*` が持っている。——Draft

| 区画 | 既定の幅 | 最小の幅 | 補足 |
|---|---|---|---|
| 上のナビ | 高さ 56px | — | |
| 左ナビ | 320px | 240px | 1,023px 以下で閉じ、重ねて開く |
| 本文 | 残り全部 | 320px | |
| 横の区画 | 320px（〜1,023px）／400px（1,024〜1,767px）／500px（1,768px〜） | 320px | 並ばないときは本文に重なる |

## 非推奨の部品との関係

Atlassian の Page layout、Side navigation、Atlassian navigation は非推奨になり、この骨格（Navigation system）にまとめられた。この3つの決まりは、ページを分けずにこのページで扱う。——Convention

## 根拠と出典

- [Atlassian Design System — Navigation system](https://atlassian.design/components/navigation-system/examples)：骨格と部品のまとまり
- [Atlassian Design System — Layout（Usage）](https://atlassian.design/components/navigation-system/layout/usage)：区画、開け閉め、幅、アクセシビリティ
- [Atlassian Design System — Layout（Examples）](https://atlassian.design/components/navigation-system/layout/examples)：区画の寸法
- [Atlassian Design System — Top nav items（Usage）](https://atlassian.design/components/navigation-system/top-nav-items/usage)：上のナビの項目
- [Atlassian Design System — Side navigation（Usage）](https://atlassian.design/components/side-navigation/usage)：ナビの名前の付け方、入れ子（Atlassian ではやめた部品。この2つの決まりだけを使った）
- [Atlassian Design System — Color](https://atlassian.design/foundations/color)：選択中は色と別の手がかりを組にする、フォーカスと分ける
- Atlassian の `@atlaskit/side-nav-items` 2.8.5：現在地の地・文字・左端の印（2×12px）
- [WCAG 2.2 — 1.4.10 Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html)：320px の幅で横スクロールなしに読める

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-02 | 現在地の示し方を書いた（Atlassian の値） |
| 2026-12-02 | 目次を Atlassian の「Contents」の形にした（Wiki と同じ） |
| 2026-12-03 | 非推奨の3部品（Page layout、Side navigation、Atlassian navigation）との関係を書いた |
| 2026-12-02 | Atlassian の Navigation system（Layout、Top nav items）をトレースし、区画・幅・アクセシビリティの決まりを足した。題名を「ナビゲーションの骨格」に変えた。現在地の見出しを本文に合わせて「4つ」に直した |
| 2026-12-03 | Wiki の節を、Atlassian に合わせた Wiki の今の値（_wiki 8838820）に書き直した |
