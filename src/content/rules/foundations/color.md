---
group: Color
title: Color
nav: Overview
lead: 役割ごとの色。形が決まった後に決める。値は Atlassian Design System を元にし、Web の地だけ明るい灰にした。
order: 6
updated: 2026-12-03
---

## よい使い方

色は、形（レイアウト、線、余白）で作った構造を引き出すために使う。色を増やすほど、1つ1つの色の意味は弱くなる。だから、ふだんは無彩色で組み、色は意味のある場所にだけ置く。

### まず無彩色で組む

文字、線、面は無彩色にする。見出しにも色を付けない。文字の階層は、濃さの3段（`text` → `text-subtle` → `text-subtlest`）と、大きさ・太さで作る。——Convention

### 青は5つの役割だけに使う

青（Atlassian の brand）を使うのは、主ボタン、リンク、キーボードのフォーカス、選択中・現在地、情報の5つだけ。飾りや見出しには使わない。——Convention

### 値ではなく役割で選ぶ

「この青がちょうどいい」で選ばない。「これはリンクだから `--color-link`」と、役割の名前で選ぶ。値で選ぶと、ダークモードや値の変更で崩れる。——Convention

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

### Web の地は明るい灰

Web のページの地（`--elevation-surface`）は、白ではなく明るい灰の `#EEEEEE` にする。色みのない灰で、[taito-hasegawa.com](https://taito-hasegawa.com/) の地と同じ値。粒などの質感は付けず、平らに塗る。カード、ポップアップ、入力欄（`--elevation-surface-raised`、`--elevation-surface-overlay`、`--color-background-input`）は白のままにして、地から浮いて見せる。スライドと印刷する文書の地は白にする。——Draft

灰の地の上でも明るさの差を保つため、次の役割は Atlassian の値より 1 段濃くした。`--color-text-subtle`（neutral-900、地の上で 9.4:1）、`--color-text-subtlest`（neutral-800、6.7:1）、`--color-link`・`--color-text-brand`・`--color-text-selected`（blue-800、5.7:1）、`--color-border-input`（neutral-600、3.4:1）、`--color-border-focused`（blue-700、4.5:1）。Atlassian の値のままだと、補足の文字とリンクが 4.4:1 で 4.5:1 に届かない。——Standard

意味を表すアイコンの色（`--color-icon-success`、`--color-icon-warning`、`--color-icon-accent-*` の一部）は、灰の地の上で 2.9:1 前後になり、図に要る 3:1 に届かない。灰の地の上にじかに置くときは、文字と組にして、色だけで意味を伝えない。——Draft

### まとまりを囲む地

ふつうのまとまりは `--elevation-surface-sunken`（地より少し暗い灰）で囲む。読む人に知らせたいことは、[Section message](../../components/section-message/)（`--color-background-information` など）にする。sunken の地は、ページの地（`--elevation-surface`）の上でだけ使う。——Convention

### 文中のハイライト

`==語==` で付けるハイライトは、黄色の `--color-background-accent-yellow-subtler` を地にし、文字はふつうの色のままにする。マウスで選んだ範囲の色（選択範囲）は、ブラウザの既定のままにする。——Draft

### 選択中と現在地

選択中は、薄い青の地と青い文字に、もう1つ形の手がかり（左端の印、下線、チェックなど）を加える。キーボードのフォーカス（2px の青い枠）とは別のものとして扱い、両方が重なったら両方を見せる。——Convention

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

青は主ボタンのような操作がないので、強調の語、図の主役、現在の章の印に使う。囲みの地は上の「まとまりを囲む地」に従う。グラフの色は [Figures](/design/tk/figures/) に従う。——Draft

流れ図の要の箱と予定表の到達点は、薄い青の地（`--slide-highlight-background`）に、文字はふつうの色の太字にする。流れ図の箱には 2px の青い縁（`--slide-highlight-border`）を付ける。青い面（`--color-background-brand-bold`）と太い青い枠は使わない。手順の番号の丸や年の下線は灰色（`--color-border-bold`）にする。値は注記（information）と同じだが、意味が違うので、役割を足さずに `slides.css` の部品の値にした。——Draft

### 印刷する文書

明るい値だけを使う。地は灰ではなく白にする。——Convention

## 値

| 名前 | 明るいとき | ダーク |
|---|---|---|
| `--elevation-surface` | `#EEEEEE` | `#1F1F21` |
| `--elevation-surface-sunken` | `#E7E7E7` | `#18191A` |
| `--color-text` | `#292A2E` | `#CECFD2` |
| `--color-text-subtle` | `#3B3D42` | `#A9ABAF` |
| `--color-text-subtlest` | `#505258` | `#96999E` |
| `--color-text-brand` | `#1558BC` | `#669DF1` |
| `--color-link` | `#1558BC` | `#669DF1` |
| `--color-border` | `#0B120E24` | `#E3E4F21F` |
| `--color-border-bold` | `#7D818A` | `#7E8188` |
| `--color-border-focused` | `#1868DB` | `#8FB8F6` |
| `--color-border-input` | `#7D818A` | `#7E8188` |
| `--color-background-brand-bold` | `#1868DB` | `#669DF1` |
| `--color-background-selected` | `#E9F2FE` | `#1C2B42` |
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
- [@atlaskit/tokens 20.15.0](https://www.npmjs.com/package/@atlaskit/tokens)（Apache-2.0）：明るいときとダークの値
- [WCAG 2.2 — 1.4.1 Use of Color、1.4.3 Contrast、1.4.11 Non-text Contrast](https://www.w3.org/TR/WCAG22/)：色だけに頼らない、明るさの差
- [taito-hasegawa.com](https://taito-hasegawa.com/)：Web の地の灰（`#EEEEEE`）。2026-12-03 にページの計算された背景色で確かめた

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-02 | 初版。Atlassian Design System の色をそのまま使うことにした |
| 2026-12-02 | 強調の語、まとまりの地、ハイライト、ダークモードを加えた |
| 2026-12-02 | Atlassian の Color とその下のページから、まだ書いていなかった決まりを加えた（色の種類、名前の読み方、強さ、反転、操作の状態、accent の組み合わせ、色の呼び方） |
| 2026-12-03 | Atlassian と照合し、accent の10色、役割を状況で選ぶこと、下のページへの案内を足した。accent の細かい決まりは [Accents](/design/foundations/color/accents/)、色の呼び方は [Color picker swatches](/design/foundations/color/color-picker-swatches/) へ移した（中身は変えていない） |
| 2026-12-03 | Web の地を白から明るい灰（`#EEEEEE`、taito-hasegawa.com と同じ）にした。灰の上で明るさの差を保つため、補足の文字・リンク・入力欄の縁・フォーカスの枠を 1 段濃くした。スライドと印刷の地は白のまま |
