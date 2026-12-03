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

内容を並べる格子（grid）は、本文の区画（main）の中だけに引く。左ナビや横の区画（panel）、チャットの区画（chat panel）を格子に含めない。——Convention

### 上のナビには、決められた項目だけを使う

上のナビには、上のナビ用の項目（top nav items）を使う。ふつうのボタン（Button）を置かない。ふつうのボタンは、上のナビの色の変更（custom theming）に従わないからだ。——Convention

## 詳細

### 区画

| 区画 | 役割 |
|---|---|
| 帯（banner、任意） | 画面のいちばん上。サイト全体への知らせ |
| 上のナビ（top nav） | 帯の下。高さ 56px。左・中央・右の3か所に項目を置く |
| 左ナビ（side nav） | 画面の始まりの側の端。上・中・下の3か所に分かれ、中だけがスクロールする |
| 本文（main） | ページの見出しと中身。残りの幅をすべて使う |
| 横の区画（panel、任意） | 本文の隣、左ナビの反対側。選んだものの詳しい中身など |
| チャットの区画（chat panel、任意） | 画面の終わりの側の端。AI のチャット（Rovo Chat）を出す |

区画が受け持つのは、場所の分け方だけ。本文と横の区画の中身をそろえる、チャットに本文を渡す、といったつなぎは、区画ではなくアプリの側で作る。——Convention

### 開く・閉じる・幅を変える

- 左ナビは、上のナビの切り替えボタンで開け閉めする。キーボードの近道（Ctrl+[）も使える。近道は、はじめは切ってある。——Convention
- 横の区画は、アプリの中の操作（項目やボタンを選ぶ）で開き、区画の閉じるボタンで閉じる。開くとフォーカスを閉じるボタンへ移し、閉じたら開いたボタンへ戻す。——Convention
- チャットの区画は、上のナビの「Ask Rovo」などで開き、チャットの中の閉じるボタンで閉じる。——Convention
- 左ナビ、横の区画、チャットの区画は、境目をつまんで幅を変えられる。本文は幅を直接は変えられず、残りの幅を使う。幅を変えても、区画が閉じたり重なったりはしない。——Convention
- 幅を変えている間、開いているポップアップ、メニュー、ツールチップなどの重なる部品は閉じる。——Convention
- 左ナビの境目をダブルクリックすると、左ナビが閉じる。——Convention
- 閉じてまた開いたとき、区画は前の幅を覚えている。ページを移ったり読み込み直したりしても幅を覚えておくかは、アプリが決める。覚えるときは、区画ごとに別々に覚える。——Convention
- 新しい幅を覚えるのは、境目をつまんだ区画だけ。押されてせまくなった区画は、自分の幅を変えずに覚えている。——Convention
- 左ナビを閉じた状態で切り替えボタンにマウスを重ねると、左ナビが一時的に重なって開く（画面の幅 1,024px 以上）。マウスを離すと閉じる。左ナビの中でポップアップなどが開いている間は、閉じない。——Convention

### 画面がせまいとき

- 画面の幅が 1,023px 以下では、左ナビは閉じ、開くと本文の上に重なる。——Convention
- 開いている区画が既定の幅で並ばないときは、まず区画をせまくする。せまくする順は、本文、横の区画、チャットの区画、左ナビ。1つが最小の幅になってから次をせまくする。この幅は一時的で、場所が空けば元の幅に戻る。——Convention
- 最小の幅でも並ばなくなったら、まず横の区画が本文に重なる。それでも本文とチャットの区画が並ばなければ、チャットの区画が横の区画を含めて全体に重なる。重なるかどうかは、画面の幅の境目ではなく、開いている区画の最小の幅で決まる。——Convention
- 左ナビとチャットの区画は、両方を重ねて開くことはできない。片方を開くと、もう片方は閉じる。閉じても、もう片方は開き直さない。——Convention
- 重なった区画も、幅を変えられる。——Convention

### アクセシビリティ

- **読む順番**：区画の並び（HTML の順番）が、キーボードとスクリーンリーダーで移る順番になる。決められた並びを崩さない。——Convention
- **区画の印（landmark）**：上のナビ、左ナビ、本文、横の区画には、区画の役割（`nav`、`main` など）を付ける。同じ区画に2つ目の印を重ねない。——Convention
- **区画の名前**：既定の名前は、左ナビが「Sidebar」、横の区画が「Panel」、チャットの区画が「Chat panel」。横の区画には中身に合った名前を付ける（例：プロジェクトの詳細）。名前に区画の役割の言葉（「ナビ」など）を入れない。「左のナビ」のような位置の言葉でなく、中身を表す言葉にする。同じナビを別の場所にも出すときは、同じ名前にする。——Convention
- **飛ばすリンク（skip link）**：キーボードの利用者が、各区画へ直接移れるリンクを用意する。飛ばすリンクは、最初に Tab で止まる場所に置く。横の区画とチャットの区画へのリンクは、その区画が開いているときだけ出す。横の区画へのリンクの文言には、区画の名前を使う。骨格が用意するリンクを使い、自分で別に足すのは必要なときだけにする。——Convention
- **拡大**：本文、横の区画、チャットの区画は、最小の幅を 320px にする。400% に拡大しても、横にスクロールせずに読めて操作できるようにする。100% で幅 1,280px の画面は、400% では幅 320px になる。表や地図のように2方向に広がるものは例外。——Standard
- **幅の変更**：境目に Tab でフォーカスを置き、キーで幅を変えられる。右・上の矢印と Page Up で広げる。左・下の矢印と Page Down で狭める。Home で最小、End で最大。——Convention
- **入れ子**：ナビの段の入れ子は少なくする。入れ子にするなら、上の段へ戻るボタンを必ず置く。——Convention

### 上のナビの項目

上のナビは、左・中央・右の3か所に項目を置く。並べる順も決まっている。——Convention

| 場所 | 項目（この順に並べる） |
|---|---|
| 左（start） | 左ナビの切り替えボタン、アプリの切り替え（app switcher）、ロゴ（アプリのロゴか、独自のロゴ）、独自の題名（任意） |
| 中央（middle） | 検索、作成ボタン。検索を必ず先に置く |
| 右（end） | 有料版への案内（任意）、通知、ヘルプ、設定、アカウント（ログイン）、Ask Rovo |

- アプリのロゴは、アイコンとアプリの名前を組にする。幅は最大 320px で、超えた名前は切れる。名前の下に、いまの作業場所などを補う2つ目の名前を置いてよい。——Convention
- 独自のロゴの画像は、幅 320px、高さ 24px の枠に収める。画像に幅と高さを直接書かない。——Convention
- 独自の題名は、ロゴの右に置く。幅は最大 200px で、超えた文字は切れる。——Convention
- 検索の欄は、空いた幅いっぱいに広がる。最大は 680px。——Convention
- 右の項目は、支援技術のために一覧（list）として並べる。——Convention
- Ask Rovo は、ほかの右の項目の後ろに置き、「その他」のメニューにしまわない。チャットの区画が開いている間は隠し、閉じたらまた出す。隠すときは、項目を包む一覧ごと外し、空の一覧を残さない。——Convention
- 決められた項目で足りないときだけ、上のナビ用のボタン（top nav button）で自分の項目を作る。自分で足した項目は、サイトどうしの一貫性を崩しうる。——Convention

#### 幅による変わり方

上のナビの項目は、画面ではなく上のナビ自体の幅に合わせて変わる。チャットの区画が並んで開くと上のナビは狭くなるので、画面の幅が同じでも項目が変わる。——Convention

| 上のナビの幅 | 左 | 中央 | 右 |
|---|---|---|---|
| 320〜479px | ロゴのアイコン | 検索と作成をアイコンのボタンに | 「その他」のボタンと Ask Rovo のアイコン |
| 480〜767px | ロゴのアイコン | 検索の欄と、作成のアイコンのボタン | 「その他」のボタンと Ask Rovo のアイコン |
| 768〜1,023px | ロゴのアイコン | 検索の欄と作成ボタン | 右の項目を1つずつ出す |
| 1,024px〜 | ロゴ全体（アイコンと名前） | 検索の欄と作成ボタン | 右の項目を1つずつ出す |

1,024px より狭いと、アプリの名前、2つ目の名前、独自の題名は出さない。独自のロゴは、アイコンだけを出す。——Convention

#### 色の変更（custom theming）

上のナビは、アプリごとに色を変えられる。決めるのは、上のナビの地の色と、作成ボタンの地の色（強調の色）の2つ。文字は、コントラストが高くなるほうの白か黒が自動で選ばれる。——Convention

#### アクセシビリティ

- アイコンだけのボタンやロゴのリンクには、意味のある名前を付ける。その名前はツールチップにも使う。文字のあるボタンは、動作がはっきりわかる文字にする。——Convention
- 上のナビの項目がポップアップやメニューを開くなら、開いているかどうか（`aria-expanded`）と、何を開くか（`aria-controls`、`aria-haspopup`）を伝える。開いている間も項目が見えるなら、選ばれた形で見せる。——Convention
- キーボードの近道があるときは、ツールチップに近道を出す。左ナビの切り替えボタンは、近道が有効なら自動で「Ctrl+[」を出す。——Convention
- Ask Rovo でチャットの区画を開いたら、フォーカスをチャットの中へ移す。閉じたら Ask Rovo へ戻す。ただし、閉じるために別の操作へフォーカスが移ったときは戻さない。——Convention
- 上のナビには、決められた項目だけを置く。ほかの要素を足すと、サイトどうしの一貫性が崩れる。——Convention

## 媒体ごとの違い

### このルールブック（Astro）

骨格は `src/layouts/Base.astro`（上のナビ）と `src/layouts/Doc.astro`（左ナビ・題名の帯・本文・目次）。——Draft

- 骨格は TK Wiki と同じ（2026-12-03 に戻した）。幅 1220px の枠を中央に置き、外は灰色の地にする。
- 上のナビの高さは 64px（`--layout-header`）。左はナビの列と同じ幅で、サイト名を置く。白い地に下線を引く。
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
| `--color-background-selected` | `#E9F2FE`（マウスを重ねると `#CFE1FD`） | 現在地の地 |
| `--color-text-selected` | `#1868DB` | 現在地の文字。太さは 600 |
| `--color-background-selected-bold` | `#1868DB` | 左端の印。幅 2px、高さ 12px、上下の真ん中 |

### 区画の寸法（Atlassian）

tokens.css には置かない。このサイトの骨格の寸法は `--layout-*` が持っている。——Draft

| 区画 | 既定の幅 | 最小の幅 | 補足 |
|---|---|---|---|
| 上のナビ | 高さ 56px | — | |
| 左ナビ | 320px | 240px | 1,023px 以下で閉じ、重ねて開く。重なったときの最大は、既定の幅か「画面の幅の 90% からチャットの区画を引いた幅」の大きいほう |
| 本文 | 残り全部 | 320px | 横の区画が本文に重なり、左ナビが並んでいるとき、本文は横の区画の最小の幅より 32px 以上広くする |
| 横の区画 | 320px（〜1,023px）／400px（1,024〜1,767px）／500px（1,768px〜） | 320px | 並ばないときは本文に重なる。重なったときの最大は、既定の幅か本文の幅の 90% の大きいほう |
| チャットの区画 | 320px（〜1,023px）／400px（1,024px〜） | 320px | 並ばないときは全体に重なる。重なったときの最大は、既定の幅か画面の幅の 90% の大きいほう |

並んでいるときの最大の幅は決まっていない。ほかの開いている区画の最小の幅で決まる。——Convention

## 非推奨の部品との関係

Atlassian の Page layout、Side navigation、Atlassian navigation は非推奨になり、この骨格（Navigation system）にまとめられた。新しく作るときは、このページに従う。——Convention

それぞれの元の決まりは、Deprecated のまとまりに写してある：[Page layout](/design/components/page-layout/)、[Side navigation](/design/components/side-navigation/)、[Atlassian navigation](/design/components/atlassian-navigation/)。——Convention

## 根拠と出典

- [Atlassian Design System — Navigation system](https://atlassian.design/components/navigation-system/examples)：骨格と部品のまとまり
- [Atlassian Design System — Layout（Usage）](https://atlassian.design/components/navigation-system/layout/usage)：区画、開け閉め、幅、アクセシビリティ
- [Atlassian Design System — Layout（Examples）](https://atlassian.design/components/navigation-system/layout/examples)：区画の寸法
- [Atlassian Design System — Top nav items（Usage）](https://atlassian.design/components/navigation-system/top-nav-items/usage)：上のナビの項目
- [Atlassian Design System — Top nav items（Examples）](https://atlassian.design/components/navigation-system/top-nav-items/examples)：項目の順、ロゴの寸法、幅による変わり方
- [Atlassian Design System — Layout（Custom theming）](https://atlassian.design/components/navigation-system/layout/custom-theming)：上のナビの色の変更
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
| 2026-12-03 | Atlassian と照合し、チャットの区画、区画の縮み方と重なり方、幅の覚え方、飛ばすリンクと幅を変えるキー、上のナビの項目の順・幅による変わり方・色の変更・フォーカスを足した。非推奨の3部品のページへのリンクを足した |
| 2026-12-03 | このルールブックの節を、atlassian.design に合わせた今の寸法に書き直した |
| 2026-12-03 | このルールブックの節を、TK Wiki と同じ骨格に戻した今の寸法に書き直した |
