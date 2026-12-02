---
title: 色
nav: Color
lead: 役割ごとの色。形が決まった後に決める。値は Atlassian Design System をそのまま使う。
order: 5
updated: 2026-12-02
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

### 強調する語

強調は、まず太字（`--color-text` のまま）でする。色も付けたいときだけ `--color-text-brand` を使い、太字と組にする。色の付いた語は、1つの区画（スライドなら1枚）に1か所までにする。——Draft

### まとまりを囲む地

ふつうのまとまりは `--elevation-surface-sunken`（灰色の地）で囲む。読む人に知らせたいことは、[注記の箱](../../components/section-message/)（`--color-background-information` など）にする。灰色の地は、白い地（`--elevation-surface`）の上でだけ使う。——Convention

### 文中のハイライト

`==語==` で付けるハイライトは、黄色の `--color-background-accent-yellow-subtler` を地にし、文字はふつうの色のままにする。マウスで選んだ範囲の色（選択範囲）は、ブラウザの既定のままにする。——Draft

### 選択中と現在地

選択中は、薄い青の地と青い文字に、もう1つ形の手がかり（左端の印、下線、チェックなど）を加える。キーボードのフォーカス（2px の青い枠）とは別のものとして扱い、両方が重なったら両方を見せる。——Convention

### ダークモード

ダークの値は tokens.css の `:root[data-color-mode="dark"]` にある。使う側が `<html data-color-mode="dark">` を付けたときだけ切り替わる。役割の名前で色を選んでいれば、部品は書き直さなくてよい。ただし、明るいときに読めた組み合わせがダークでも読めるとは限らないので、両方で確かめる。——Convention

## 媒体ごとの違い

### Web・Wiki

上のとおり。ダークモードに切り替える仕組み（ボタン、OS の設定に合わせるか）は、媒体ごとに決める。——Draft

### スライド

青は主ボタンのような操作がないので、強調の語、図の主役、現在の章の印に使う。囲みの地は上の「まとまりを囲む地」に従う。グラフの色は[図](../figures/)に従う。——Draft

流れ図の要の箱と予定表の到達点は、薄い青の地（`--slide-highlight-background`）に、文字はふつうの色の太字にする。流れ図の箱には 2px の青い縁（`--slide-highlight-border`）を付ける。青い面（`--color-background-brand-bold`）と太い青い枠は使わない。手順の番号の丸や年の下線は灰色（`--color-border-bold`）にする。値は注記（information）と同じだが、意味が違うので、役割を足さずに `slides.css` の部品の値にした。——Draft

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
| `--color-text-brand` | `#1868DB` | `#669DF1` |
| `--color-link` | `#1868DB` | `#669DF1` |
| `--color-border` | `#0B120E24` | `#E3E4F21F` |
| `--color-border-bold` | `#7D818A` | `#7E8188` |
| `--color-border-focused` | `#4688EC` | `#8FB8F6` |
| `--color-background-brand-bold` | `#1868DB` | `#669DF1` |
| `--color-background-selected` | `#E9F2FE` | `#1C2B42` |
| `--color-background-accent-yellow-subtler` | `#F5E989` | `#533F04` |

ほかの値は [tokens.css](/design/tokens.css) にある。

## 根拠と出典

- [Atlassian Design System — Color](https://atlassian.design/foundations/color)：役割、無彩色を先に、選択中とフォーカスを分ける、コントラスト
- [Atlassian Design System — Accents](https://atlassian.design/foundations/color/accents)：意味のない色の使い方
- [Atlassian Design System — Design tokens](https://atlassian.design/foundations/tokens/design-tokens)：値ではなく意味で選ぶ
- [@atlaskit/tokens 20.15.0](https://www.npmjs.com/package/@atlaskit/tokens)（Apache-2.0）：明るいときとダークの値
- [WCAG 2.2 — 1.4.1 Use of Color、1.4.3 Contrast、1.4.11 Non-text Contrast](https://www.w3.org/TR/WCAG22/)：色だけに頼らない、明るさの差

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-02 | 初版。Atlassian Design System の色をそのまま使うことにした |
| 2026-12-02 | 強調の語、まとまりの地、ハイライト、ダークモードを加えた |
