---
title: Figures
nav: Figures
lead: 学びを助ける図と、グラフの作り方。
order: 31
quick: 8
updated: 2026-12-02
group: Additions
---

このページの残り（図の選び方など）は、今の共通デザインガイドライン「5. 図」から移す。いま書いてあるのは、色に関わる部分だけ。

## よい使い方

### グラフは1色から始める

区別する必要がないなら、すべて `--color-chart-brand` の1色にする。1つだけ目立たせたいときは、それを `--color-chart-brand` にし、ほかを `--color-chart-neutral` にする。——Convention

<div style="display:flex;gap:32px;flex-wrap:wrap;margin-top:var(--gap-text-to-figure)">
<svg width="220" height="120" viewBox="0 0 220 120" role="img" aria-label="1色の棒グラフ"><line x1="0" y1="100" x2="220" y2="100" style="stroke:var(--color-border-bold)"/><rect x="10" y="40" width="36" height="60" style="fill:var(--color-chart-brand)"/><rect x="62" y="20" width="36" height="80" style="fill:var(--color-chart-brand)"/><rect x="114" y="55" width="36" height="45" style="fill:var(--color-chart-brand)"/><rect x="166" y="30" width="36" height="70" style="fill:var(--color-chart-brand)"/><text x="0" y="116" style="fill:var(--color-text-subtle);font:12px var(--family-sans)">ふつうは1色</text></svg>
<svg width="220" height="120" viewBox="0 0 220 120" role="img" aria-label="1本だけ強調した棒グラフ"><line x1="0" y1="100" x2="220" y2="100" style="stroke:var(--color-border-bold)"/><rect x="10" y="40" width="36" height="60" style="fill:var(--color-chart-neutral)"/><rect x="62" y="20" width="36" height="80" style="fill:var(--color-chart-brand)"/><rect x="114" y="55" width="36" height="45" style="fill:var(--color-chart-neutral)"/><rect x="166" y="30" width="36" height="70" style="fill:var(--color-chart-neutral)"/><text x="0" y="116" style="fill:var(--color-text-subtle);font:12px var(--family-sans)">1本だけ目立たせる</text></svg>
</div>

### 分類の色は決まった順に使う

いくつかの系列を分けるときは、`--color-chart-categorical-1` から番号の順に使う。隣り合う色が、色覚の違いがあっても見分けやすい順に並んでいる。分類は5〜6までにし、それより多いときはまとめる。——Convention

<div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:var(--gap-text-to-figure)">
<span style="width:56px;height:32px;background:var(--color-chart-categorical-1)"></span><span style="width:56px;height:32px;background:var(--color-chart-categorical-2)"></span><span style="width:56px;height:32px;background:var(--color-chart-categorical-3)"></span><span style="width:56px;height:32px;background:var(--color-chart-categorical-4)"></span><span style="width:56px;height:32px;background:var(--color-chart-categorical-5)"></span><span style="width:56px;height:32px;background:var(--color-chart-categorical-6)"></span><span style="width:56px;height:32px;background:var(--color-chart-categorical-7)"></span><span style="width:56px;height:32px;background:var(--color-chart-categorical-8)"></span>
</div>

### 色だけで系列を見分けさせない

系列の名前を線や棒の近くに直接書く。必要なら、形や線の種類も変える。グラフと同じ値を表でも見せられるとよい。——Standard

### グラフの色の上に文字を置かない

グラフの色は、地に対しては 3:1 あるが、文字に必要な 4.5:1 はない。数値や名前は、印の外に書く。——Convention

## 詳細

### グラフの部品の色

グラフの色（`--color-chart-*`）は、棒や線などの印だけに使う。まわりの部品は、文字と線の役割を使う。——Convention

| 部品 | 役割 |
|---|---|
| 題名、凡例 | `--color-text` |
| 目盛の文字 | `--color-text-subtle` |
| 補助線（グリッド） | `--color-border` |
| 基準線、目標の線 | `--color-chart-neutral` |
| 印（1色のとき） | `--color-chart-brand` |

### 状態を示すグラフ

「順調」「危うい」「遅れ」などの状態は、`--color-chart-success`、`-warning`、`-danger` などを使う。より強い値には `-bold` を使う。状態の色どうしは色覚によって見分けにくいので、言葉でも示す。——Convention

### 隣り合う印のすき間

グラフの色どうしの差は小さいことがある。隣り合う棒や円グラフの区切りには、地の色で 1〜2px のすき間を空ける。——Convention

### 連続する値の色

濃淡で量を示す色（sequential）や、真ん中から両側に分かれる色（diverging）は、Atlassian にはまだない。必要になったら、そのときに決める。——Draft

### 流れ図・関係図（Mermaid など）

線と矢印は `--color-border-bold`（3:1 を満たす線）。箱は地を `--elevation-surface-sunken`、縁を `--color-border`、文字を `--color-text` にする。1つの箱を目立たせたいときは、色ではなく太字にする。——Draft

## 媒体ごとの違い

### スライド

グラフの色の規則は同じ。文字が大きくなるので、名前を印の近くに直接書きやすい。凡例より直接の名前を優先する。——Draft

### Wiki（Quartz）

Mermaid の図は、上の「流れ図・関係図」の値にそろえる。Quartz のページのつながりのグラフ（graph view）は、点と線を中立の色にし、いまのページだけを `--color-chart-brand` にする。——Draft

## 値

| 名前 | 明るいとき | ダーク |
|---|---|---|
| `--color-chart-brand` | `#3C97AD` | `#59B1C7` |
| `--color-chart-neutral` | `#8C8F97` | `#7E8188` |
| `--color-chart-categorical-1`〜`8` | `#357DE8` `#82B536` `#BF63F3` `#F68909` `#1558BC` `#964AC0` `#42B2D7` `#BD5B00` | `#4688EC` `#94C748` `#C97CF4` `#FCA700` `#1558BC` `#964AC0` `#42B2D7` `#E06C00` |
| `--color-chart-success` / `-bold` | `#82B536` / `#5B7F24` | `#82B536` / `#B3DF72` |
| `--color-chart-warning` / `-bold` | `#F68909` / `#BD5B00` | `#F68909` / `#FBC828` |
| `--color-chart-danger` / `-bold` | `#E2483D` / `#872821` | `#E2483D` / `#FFB8B2` |

## 根拠と出典

- [Atlassian Design System — Data visualization color](https://atlassian.design/foundations/color/data-visualization-color)：1色から始める、分類の色の順、部品の色、文字を載せない
- [WCAG 2.2 — 1.4.1 Use of Color、1.4.11 Non-text Contrast](https://www.w3.org/TR/WCAG22/)：色だけに頼らない、印の明るさの差

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-02 | グラフの色と、流れ図の線の色を加えた（Atlassian の chart の値） |
| 2026-12-03 | ブランドの色を Teal（`#0B7A8F`）にしたのに合わせ、ブランド・選択中・リンクの値を書き直した（[Color](/design/foundations/color/) の「ブランドの色は Teal」） |
