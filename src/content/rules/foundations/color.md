---
group: Color
title: Color
nav: Overview
lead: 役割ごとの色。形が決まった後に決める。値は Atlassian Design System を使い、ブランドの色だけ Teal にした。
order: 6
quick: 2
updated: 2026-12-03
---

## よい使い方

色は、形（レイアウト、線、余白）で作った構造を引き出すために使う。色を増やすほど、1つ1つの色の意味は弱くなる。だから、ふだんは無彩色で組み、色は意味のある場所にだけ置く。

### まず無彩色で組む

文字、線、面は無彩色にする。見出しにも色を付けない。文字の階層は、濃さの3段（`text` → `text-subtle` → `text-subtlest`）と、大きさ・太さで作る。——Convention

### ブランドの色は Teal

ブランドの色は Teal（`#0B7A8F`）にする。Atlassian の青から変えた（2026-12-03 にユーザーが決めた）。——Convention

値は手で決めず、Atlassian の custom theme の手順（`@atlaskit/tokens` の `setGlobalTheme` に `UNSAFE_themeOptions.brandColor` を渡したときの計算）で作る。手順は次のとおり。——Convention

1. 入力の色の色相と彩度を保ったまま、白との比が決まった 10 段を作る（tokens.css の `--brand-100`〜`--brand-1000`）。いちばん近い段（Teal では 700）を入力の色に置き換える。
2. 入力が白に対して 4.5:1 以上なら、主ボタン・選択中の印・線はその段を、文字とリンクは 1 段濃い段（800）を使う。Teal は 5.0:1 なのでこちらに当たる。
3. 薄い灰の地（`--elevation-surface-sunken`）や選択中の地との比が足りない役割は、1 段濃くする。
4. ダークの値は、明るいときの段を上下に折り返して決める（700 → 400、800 → 300 など）。

この手順で変わるのは、ブランド（brand）、選択中（selected）、リンク（link）、ブランドのグラフ（`--color-chart-brand`）の役割だけ。キーボードのフォーカスの枠、情報（information）、訪問済みのリンクは、Atlassian の青・紫のまま残す。Atlassian の手順もこれらを変えない。——Convention

ブランドの色を使うのは、主ボタン、リンク、選択中・現在地の4つだけ。飾りや見出しには使わない。色を試すときは、手順を組み込んだ見本（Brand Color Tester）で、ルールブックの部品に当てた姿を確かめる。——Convention

### 値ではなく役割で選ぶ

「この色がちょうどいい」で選ばない。「これはリンクだから `--color-link`」と、役割の名前で選ぶ。値で選ぶと、ダークモードや値の変更で崩れる。——Convention

### 色だけで意味を伝えない

色と一緒に、言葉、アイコンの形、下線などでも伝える。色の見分けにくい人がいるため。——Standard

### 文字と背景の明るさの差

24px より小さい文字は 4.5:1 以上。24px 以上の文字と、意味を持つ線や部品は 3:1 以上。——Standard

## 詳細

### 役割の一覧

| 役割 | 使う場面 | 主な名前 |
|---|---|---|
| 中立（neutral） | 文字、線、面、副ボタン、ナビ | `--color-text`、`--color-border`、`--elevation-surface` |
| ブランド（brand） | 主ボタン、強調の語 | `--color-background-brand-bold`、`--color-text-brand` |
| 選択中（selected） | 選んだ項目、現在地 | `--color-background-selected`、`--color-text-selected` |
| 情報（information） | 補足、作業中 | `--color-background-information` |
| 成功（success） | よい結果 | `--color-background-success` |
| 注意（warning） | 間違いを防ぐ注意 | `--color-background-warning` |
| 危険（danger） | 重大なエラー、戻せない操作 | `--color-background-danger` |
| 新しいこと（discovery） | 新しく加わったこと | `--color-background-discovery` |
| 意味のない色（accent） | ハイライトなど、色に意味を持たせないとき | `--color-background-accent-yellow-subtler` |

意味のある場面で accent を使わない。accent はほかの accent と入れ替えても意味が変わらない色。——Convention

accent の色は、灰、赤、緑、青、黄、橙、ティール（teal）、紫、マゼンタ（magenta）、ライム（lime）の10色ある。使い方は [Accents](/design/foundations/color/accents/) に書く。——Convention

状況に合った役割を選ぶ。ボタンなら、主の操作、副の操作、注意の操作、危険な操作を、役割で見分けられるようにする。——Convention

### 表にない2つの役割

Atlassian には、上の表のほかに2つの役割がある。反転（inverse）は、濃い地（`bold` の地）の上に置く文字・線・アイコンに使う。入力（input）は、入力欄に使う。——Convention

### 色は3つの種類でできている

色の段階（パレット）は3つの種類に分かれる。彩度のある色（青、緑、赤など）は、意味を持たせたり、目立たせたりするのに使う。無彩色（neutral）は、地、文字、形のほとんどに使い、ふつうは意味を持たない（使えないことを示す程度）。透明の色（alpha、tokens.css の `--neutral-*a`）は、下の地の色が透けるので、どの地や面の上でもなじむ。無彩色には、明るいとき用とダーク用の別々の段階がある。役割の名前を使わずに色の値が要るときは、[Color palette](/design/foundations/color/color-palette/) の値を見る。——Convention

### 名前は「色・どこに・役割・強さ・状態」の順

色の名前は `color` で始まり、次に塗る所（`background`、`text`、`border`、`icon`）、その後に役割、強さ、操作の状態が続く。たとえば `--color-background-danger-bold-hovered` は「危険の、濃い地の、マウスを重ねたとき」と読める。名前を読めば、使う所が分かる。——Convention

### 強さは地との差の大きさ

強さ（emphasis）は、ふつうの地（`--elevation-surface`）との差の大きさを表す。いちばん弱い `subtlest` から、いちばん強い `boldest` まである。強いほど差が大きく、目を引く。文字の3段（`text` → `text-subtle` → `text-subtlest`）も強さの段である。目立たせたい度合いで強さを選ぶ。——Convention

### 濃い地の上は反転の色

濃い地（`--color-background-brand-bold` など）の上の文字、線、アイコンは、反転の色（`--color-text-inverse` など）にする。濃い黄色の注意の地だけは白い文字では差が足りないので、専用の `--color-text-warning-inverse`（明るいとき `#292A2E`）を使う。濃い黄色の地は `--color-background-warning-bold`。——Convention

### 操作の状態は、いまの状態に重ねる

押せるものの状態は、マウスを重ねたとき（hovered）、押したとき（pressed）、選択中（selected）、フォーカス（focused）、使えない（disabled）の名前の付いた色で示す。hovered と pressed は一時的な状態なので、その要素のいまの状態（ふつう、選択中など）に合わせた hovered・pressed の色を使う。選択中の要素は、マウスを重ねても選択中と分かるままにする。——Convention

選択を示すのは `selected` の名前の付いた色だけにする。リンク、ブランド、フォーカスの色で選択を示さない。——Convention

アイコンには hovered・pressed の色がない。アイコンの状態は、後ろに薄い無彩色の地（`--color-background-neutral-subtle-hovered`、`--color-background-neutral-subtle-pressed`）を敷いて示す。——Convention

### accent の使い方は下のページに

accent の強さの段と組み合わせ、同じ色どうしで組むこと、薄い地に縁を付けること、黄色を避けることは [Accents](/design/foundations/color/accents/) に書く。色を選ぶ部品で色をどう呼ぶかは [Color picker swatches](/design/foundations/color/color-picker-swatches/) に書く。——Convention

### 強調する語

強調は、まず太字（`--color-text` のまま）でする。色も付けたいときだけ `--color-text-brand` を使い、太字と組にする。色の付いた語は、1つの区画（スライドなら1枚）に1か所までにする。——Draft

### まとまりを囲む地

ふつうのまとまりは `--elevation-surface-sunken`（灰色の地）で囲む。読む人に知らせたいことは、[Section message](../../components/section-message/)（`--color-background-information` など）にする。灰色の地は、白い地（`--elevation-surface`）の上でだけ使う。——Convention

### 文中のハイライト

`==語==` で付けるハイライトは、黄色の `--color-background-accent-yellow-subtler` を地にし、文字はふつうの色のままにする。マウスで選んだ範囲の色（選択範囲）は、ブラウザの既定のままにする。——Draft

### 選択中と現在地

選択中は、ブランドの色の薄い地と濃い文字に、もう1つ形の手がかり（左端の印、下線、チェックなど）を加える。キーボードのフォーカス（2px の青い枠）とは別のものとして扱い、両方が重なったら両方を見せる。——Convention

### ダークモード

ダークの値は tokens.css の `:root[data-color-mode="dark"]` にある。使う側が `<html data-color-mode="dark">` を付けたときだけ切り替わる。役割の名前で色を選んでいれば、部品は書き直さなくてよい。明るい値とダークの値の対応は [Color palette](/design/foundations/color/color-palette/) の「ダークの色の選び方」にある。ただし、明るいときに読めた組み合わせがダークでも読めるとは限らないので、両方で確かめる。——Convention

### 下のページ

| ページ | 書くこと |
|---|---|
| [Accents](/design/foundations/color/accents/) | 意味のない色（accent）の使い方 |
| [Color palette](/design/foundations/color/color-palette/) | 素の色の値と、ダークの色の選び方 |
| [Color picker swatches](/design/foundations/color/color-picker-swatches/) | 色を選ぶ部品に並べる色と、その呼び方 |
| [Data visualization](/design/foundations/color/data-visualization-color/) | グラフの色 |

## 媒体ごとの違い

### Web・Wiki

上のとおり。ダークモードに切り替える仕組み（ボタン、OS の設定に合わせるか）は、媒体ごとに決める。——Draft

### スライド

ブランドの色（Teal）は、主ボタンのような操作がないので、強調の語、図の主役、現在の章の印に使う。囲みの地は、ふつうのまとまりは上の「まとまりを囲む地」に従う。知らせたいことの箱（わかったこと、できたことなど）は、下の要の箱と同じ Teal の地にする。Web の注記（Section message の information の青）とは分ける。1枚の中で青と Teal が混ざらないようにするため。グラフの色は [Figures](/design/tk/figures/) に従う。——Draft

流れ図の要の箱と予定表の到達点は、ブランドの色（Teal）の薄い地（`--slide-highlight-background`、`--brand-100` `#E7F9FF`）に、文字はふつうの色の太字にする。流れ図の箱には 2px の縁（`--slide-highlight-border`、`--brand-600` `#3C97AD`）を付ける。強調の語と要の箱が同じ話をしているときに、同じ色でつながるようにするため。青と Teal は似ているが同じではないので、1枚に並ぶと色をそろえ損ねたように見える。濃い面（`--color-background-brand-bold`）と太い枠は使わない。手順の番号の丸や年の下線は灰色（`--color-border-bold`）にする。——Draft

### 印刷する文書

明るい値だけを使う。——Convention

## 値

| 名前 | 明るいとき | ダーク |
|---|---|---|
| `--elevation-surface` | `#FFFFFF` | `#1F1F21` |
| `--elevation-surface-sunken` | `#F8F8F8` | `#18191A` |
| `--color-text` | `#292A2E` | `#CECFD2` |
| `--color-text-subtle` | `#505258` | `#A9ABAF` |
| `--color-text-subtlest` | `#6B6E76` | `#96999E` |
| `--brand-100`〜`--brand-1000` | `#E7F9FF` `#BAEFFF` `#86DCF3` `#6DC3DA` `#59B1C7` `#3C97AD` `#0B7A8F` `#006B7F` `#004855` `#003944` | 同じ段を使う |
| `--color-text-brand` | `#006B7F` | `#86DCF3` |
| `--color-link` | `#006B7F` | `#86DCF3` |
| `--color-border` | `#0B120E24` | `#E3E4F21F` |
| `--color-border-bold` | `#7D818A` | `#7E8188` |
| `--color-border-focused` | `#4688EC` | `#8FB8F6` |
| `--color-background-brand-bold` | `#0B7A8F` | `#6DC3DA` |
| `--color-background-selected` | `#E7F9FF` | `#003944` |
| `--color-background-accent-yellow-subtler` | `#F5E989` | `#533F04` |
| `--color-text-inverse` | `#FFFFFF` | `#1F1F21` |
| `--color-background-neutral-subtle-hovered` | `#0515240F` | `#CECED912` |
| `--color-background-neutral-subtle-pressed` | `#0B120E24` | `#E3E4F21F` |

ほかの値は [tokens.css](/design/tokens.css) にある。

濃い黄色の地とその上の文字、色分けの線は、次の名前で tokens.css にある。

| 名前 | 明るいとき | ダーク | Atlassian の名前 |
|---|---|---|---|
| `--color-background-warning-bold` | `#FBC828` | `#FBC828` | `color.background.warning.bold` |
| `--color-text-warning-inverse` | `#292A2E` | `#1F1F21` | `color.text.warning.inverse` |
| `--color-border-accent-*` | 色ごとに違う（紫は `#AF59E1`） | 色ごとに違う（紫は `#BF63F3`） | `color.border.accent.*` |

## 根拠と出典

- [Atlassian Design System — Color](https://atlassian.design/foundations/color)：役割、無彩色を先に、選択中とフォーカスを分ける、コントラスト、色の3つの種類、名前の付け方、強さ、反転、操作の状態
- [Atlassian Design System — Accents](https://atlassian.design/foundations/color/accents)：accent の10色（詳しくは [Accents](/design/foundations/color/accents/)）
- [Atlassian Design System — Color picker swatches](https://atlassian.design/foundations/color/color-picker-swatches)：色を強さの言葉で呼ぶ（詳しくは [Color picker swatches](/design/foundations/color/color-picker-swatches/)）
- [Atlassian Design System — Design tokens](https://atlassian.design/foundations/tokens/design-tokens)：値ではなく意味で選ぶ
- [@atlaskit/tokens 20.15.0](https://www.npmjs.com/package/@atlaskit/tokens)（Apache-2.0）：明るいときとダークの値。ブランドの色の作り方（`utils/generate-colors.js`、`utils/generate-token-map.js`、`utils/custom-theme-token-contrast-check.js`）
- [WCAG 2.2 — 1.4.1 Use of Color、1.4.3 Contrast、1.4.11 Non-text Contrast](https://www.w3.org/TR/WCAG22/)：色だけに頼らない、明るさの差

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-02 | 初版。Atlassian Design System の色をそのまま使うことにした |
| 2026-12-02 | 強調の語、まとまりの地、ハイライト、ダークモードを加えた |
| 2026-12-02 | Atlassian の Color とその下のページから、まだ書いていなかった決まりを加えた（色の種類、名前の読み方、強さ、反転、操作の状態、accent の組み合わせ、色の呼び方） |
| 2026-12-03 | Atlassian と照合し、accent の10色、役割を状況で選ぶこと、下のページへの案内を足した。accent の細かい決まりは [Accents](/design/foundations/color/accents/)、色の呼び方は [Color picker swatches](/design/foundations/color/color-picker-swatches/) へ移した（中身は変えていない） |
| 2026-12-03 | Web の地を明るい灰（`#EEEEEE`）にし、青のアクセントを橙の印と黒の文字に替えたが、同じ日に Atlassian の色（白の地と青）に戻した。試した中身は git の履歴（a1b0797、d4ef53b）と TK Wiki の判断の記録にある |
| 2026-12-03 | ブランドの色を Atlassian の青から Teal（`#0B7A8F`）にした。値は Atlassian の custom theme の手順で作った 10 段（`--brand-*`）。フォーカス・情報・訪問済みは青・紫のまま |
| 2026-12-03 | スライドの要の箱を、注記と同じ薄い青から Teal の段（地 `--brand-100`、縁 `--brand-600`）にした。強調の語の Teal と並んだとき、青と Teal が混ざって見えるため（スライドの子の比較でユーザーが決めた） |
| 2026-12-03 | スライドの知らせたいことの箱も、注記の青から要の箱と同じ Teal の地にした。Web の注記は青のまま（スライドの子の提案でユーザーが決めた） |
