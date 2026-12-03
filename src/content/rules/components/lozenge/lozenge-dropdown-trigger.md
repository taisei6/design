---
title: Lozenge dropdown trigger
nav: Lozenge dropdown trigger
lead: lozenge を押せるようにし、メニューを開いて属性を切り替えさせる。
order: 303.1
group: Labels/Lozenge
updated: 2026-12-03
---

## よい使い方

押せる lozenge（Lozenge dropdown trigger）は、[Lozenge](/design/components/lozenge/) に押す仕掛けを足した部品。いまの属性（作業の状態、優先度など）を見せ、押すとメニューが開き、関係するほかのラベルに替えられる。

lozenge を使うのは、目に留まってほしい大事な属性（作業の状態、システムの状態、優先度、権限、宣伝）のとき。分類やまとまり、絞り込みのための説明だけなら [Tag](/design/components/tag/) を使う。この使い分けは押せる版でも同じ。——Convention

### 押して開くのは、ラベルを替えるためだけ

押して開くのは、表示中のラベルをすばやく替えるためのメニューか小窓（[Dropdown menu](/design/components/dropdown-menu/) か [Popup](/design/components/popup/)）。読むだけの情報を出すためには使わない。——Convention

### 大きさは、まわりの要素に合わせる

大きさは、まわりの要素に合わせて選ぶ。ほかのボタンと並べるときは、ゆったりした版（spacious、高さ 32px）にする。標準の版をボタンの横に並べない。——Convention

## 詳細

### 部位

| 部位 | 内容 |
|---|---|
| アイコン（任意） | 意味のはっきりしたアイコンだけ。たとえば「順調」に右上向きの矢印 |
| ラベル | 属性を表す言葉。「順調」「危うい」「読むだけ」など |
| バッジ（任意） | ラベルを支える点数や指標 |
| 下向きの山形（chevron） | 押すとメニューが開くことを示す |

### 状態

| 状態 | 内容 |
|---|---|
| 選ばれた姿（selected） | メニューが開いている間。開いていることをはっきり伝える |
| 読み込み中（loading） | メニューから選んだ変更を保存している間など |

メニューが開いている間は選ばれた姿に、保存している間は読み込み中の姿にする。——Convention

### 色

色は [Lozenge](/design/components/lozenge/) と同じ。意味の色が6つ（成功、注意、危険、情報、新しいこと、中立）、意味のない色が10（赤、橙、黄、ライム、緑、青緑、青、紫、マゼンタ、灰）。色の使い分けも Lozenge に従う。——Convention

### 言葉の書き方

- 文頭だけ大文字にする（欧文）。すべて大文字や、語ごとの大文字にしない。固有名詞は大文字にし、略語はそのまま。——Convention
- 利用者が作った既存のラベルは、元の大文字・小文字を保つ。——Convention
- ほかは [Lozenge](/design/components/lozenge/) の言葉の決まりに従う。——Convention

### アクセシビリティ

- 色だけで大事な属性を伝えない。はっきりした言葉と、必要なら支えのアイコンを使う。重い状態なら「遅れている」「止まっている」のように書く。——Standard
- 長いラベルを使わない。最大の幅は 200px（指定もできる）で、超えると末尾が切れる。切れた言葉は、押せる部品と、開くメニューの項目で読めるようにする。——Convention

### 関係する部品

- 押せない lozenge は [Lozenge](/design/components/lozenge/)。——Convention
- 件数や点数は [Badge](/design/components/badge/)。——Convention
- 説明のためのメタデータや情報は [Tag](/design/components/tag/)。——Convention
- 押せる日付は [Date label dropdown trigger](/design/components/date-label/date-label-dropdown-trigger/)。——Convention

## 媒体ごとの違い

### Web・Wiki

いまの媒体では使わない。アプリを作るときに従う。——Draft

### スライド

使わない。

### 印刷する文書

使わない。

## 値

地・縁・文字の色と形は [Lozenge](/design/components/lozenge/) と同じ。押せる版で足される値は次のとおり。

| 項目 | 値 | 補足 |
|---|---|---|
| 最大の幅 | 200px | |
| 重ねたとき（例：成功） | `--color-background-success-subtler-hovered`（`#BDE97C`） | 意味の色ごとに `--color-background-〈色〉-subtler-hovered`、中立は `--color-background-neutral-hovered` |
| 押したとき・選ばれた姿（例：成功） | `--color-background-success-subtler-pressed`（`#B3DF72`） | 意味の色ごとに `--color-background-〈色〉-subtler-pressed`、中立は `--color-background-neutral-pressed` |
| 選ばれた姿の文字 | `--color-text-selected` | |
| ゆったりした版 | 高さ 32px、角の丸み 6px（`--radius-6`）、上下の余白 4px、左右の余白 12px | |

意味のない色の重ねたとき・押したときの地は `--color-background-accent-〈色〉-subtler-hovered`・`-pressed`（灰だけ `--color-background-accent-gray-subtlest-hovered`・`-pressed`）。どれも tokens.css にある。

## 根拠と出典

- [Atlassian Design System — Lozenge dropdown trigger（Usage）](https://atlassian.design/components/lozenge/lozenge-dropdown-trigger/usage)：役割、lozenge と tag の使い分け、部位、ラベルを替えるためだけ、大きさの合わせ方、言葉、アクセシビリティ、関係する部品
- [Atlassian Design System — Lozenge dropdown trigger（Examples）](https://atlassian.design/components/lozenge/lozenge-dropdown-trigger/examples)：山形、Dropdown menu・Popup との組み合わせ、選ばれた姿、読み込み中、アイコン、意味の色と意味のない色、バッジ、ゆったりした版、最大の幅
- [@atlaskit/lozenge 17.0.12](https://unpkg.com/@atlaskit/lozenge@17.0.12/dist/es2019/new/lozenge-base.js)：重ねたとき・押したとき・選ばれた姿の地、選ばれた姿の文字、ゆったりした版の値（`new/lozenge-base.js`）
- [@atlaskit/tokens 20.15.0](https://unpkg.com/@atlaskit/tokens@20.15.0/dist/esm/artifacts/themes/atlassian-light.js)：重ねたとき・押したときの地の値
- [WCAG 2.2 — 1.4.1 Use of Color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html)：色だけで伝えない

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Lozenge dropdown trigger をトレースした。Lozenge のページにあった決まりを移した |
| 2026-12-03 | 重ねたとき・押したときの地を tokens.css に足し、値の表を tokens.css の名前に直した |
