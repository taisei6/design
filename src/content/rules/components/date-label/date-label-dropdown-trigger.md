---
title: Date label dropdown trigger
nav: Date label dropdown trigger
lead: 押すと日付を選ぶメニューが開く、押せる日付のラベル。
order: 302.1
group: Labels/Date label
updated: 2026-12-03
---

## よい使い方

押せる日付のラベル（Date label dropdown trigger）は、日付を見せ、押すと日付を選ぶメニューを開く部品。押せない [Date label](/design/components/date-label/) と違い、押す仕掛けを持つ。日付を選び直す作業の流れに向く。

### 押して開くのは、日付を選び直すためだけ

押して開くメニューは、日付を切り替えるためだけに使う。日付についての詳しい情報など、ほかのことを伝えるためには使わない。——Convention

### 大きさは、まわりの要素に合わせる

大きさは、まわりの要素に合わせて選ぶ。ほかのボタンと並べるときは、ゆったりした版（spacious、高さ 32px）にする。標準の版をボタンの横に並べない。——Convention

### フォームの日付の入力には使わない

この部品は、lozenge や tag のようなほかのラベルと並べて、画面の中で日付を見せるためのもの。フォームの入力欄ではない。フォームで日付を入れさせるときは [Date time picker](/design/components/datetime-picker/) を使う。——Convention

## 詳細

### 部位

| 部位 | 内容 |
|---|---|
| ラベル | 日付の文字 |
| アイコン（任意） | 種類に合わせたアイコン。種類ごとに決まっていて、有効にすると自動で付く |
| 下向きの山形（chevron） | 押すとメニューが開くことを示す。右端に置く |

### 種類は3つ

種類は [Date label](/design/components/date-label/) と同じ。中立（カレンダー）、注意（時計）、危険（注意の印）。——Convention

### 状態

| 状態 | 内容 |
|---|---|
| 重ねたとき・押したとき | 薄い地が付く |
| 選ばれた姿（selected） | メニューが開いている間。押したときの地を付ける。支援技術には、開いていることを `aria-expanded` で伝える |
| 読み込み中（loading） | 日付の選び直しを保存している間など。山形がスピナーに替わり、押しても反応しない。支援技術には `aria-busy` で伝える |
| フォーカス | キーボードで入ったとき、2px のフォーカスの枠を出す |

メニューが開いていることは、見た目（選ばれた姿）と支援技術（`aria-expanded`）の両方で伝える。——Convention

### アイコンを外せる

前のアイコンは外せる。ただし、注意と危険の種類では外さない（下のアクセシビリティ）。——Convention

### アクセシビリティ

種類ごとに決まったアイコンがある。アイコンがないと、色だけで状態を見分けることになり、見分けられない人がいる。注意や危険の種類（期限を過ぎた日付など）では、決まったアイコンを外したり、意味の合わないアイコンに替えたりしない。——Standard

### 関係する部品

- 状態の情報は [Lozenge](/design/components/lozenge/)。押せる lozenge は [Lozenge dropdown trigger](/design/components/lozenge/lozenge-dropdown-trigger/)。——Convention
- 件数や数は [Badge](/design/components/badge/)。——Convention
- 分類や属性を示すラベルは [Tag](/design/components/tag/)。——Convention

## 媒体ごとの違い

### Web・Wiki

いまの媒体では使わない。アプリを作るときに従う。——Draft

### スライド

使わない。

### 印刷する文書

使わない。

## 値

形と色は [Date label](/design/components/date-label/) と同じ。押せる版で足される値は次のとおり。

| 項目 | 値 | 補足 |
|---|---|---|
| 最大の幅 | 200px | Date label（180px）より広い。超えると末尾が「…」で切れる |
| 重ねたとき | `--color-background-neutral-subtle-hovered` | |
| 押したとき・選ばれた姿 | `--color-background-neutral-subtle-pressed` | |
| フォーカスの枠 | 2px `--color-border-focused` | |
| ゆったりした版 | 高さ 32px、角の丸み 6px（`--radius-6`）、上下の余白 4px、左右の余白 12px、文字 14/20 | 中立の縁は `--color-border`、文字は `--color-text-subtle` |
| 標準の版 | 角の丸み 4px（`--radius-4`）、上下の余白 2px、左右の余白 4px、文字 12/16 | |

## 根拠と出典

- [Atlassian Design System — Date label dropdown trigger（Usage）](https://atlassian.design/components/date-label/date-label-dropdown-trigger/usage)：役割、部位、日付を選ぶためだけ、大きさの合わせ方、フォームに使わない、アイコンとアクセシビリティ、関係する部品
- [Atlassian Design System — Date label dropdown trigger（Examples）](https://atlassian.design/components/date-label/date-label-dropdown-trigger/examples)：山形、ゆったりした版、選ばれた姿、読み込み中、アイコンを外す
- [@atlaskit/date-label 1.3.0](https://unpkg.com/@atlaskit/date-label@1.3.0/dist/es2019/ui/date-label-dropdown-trigger/index.js)：最大の幅、地、フォーカスの枠、余白（`ui/date-label-dropdown-trigger`）
- [WCAG 2.2 — 1.4.1 Use of Color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html)：色だけで伝えない

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Date label dropdown trigger をトレースした（Date label のページには、この部品の決まりの節はなかった） |
