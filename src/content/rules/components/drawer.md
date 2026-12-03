---
title: Drawer
nav: Drawer
lead: 画面の横からすべり出る板。いまのページにいたまま、わきの作業をする。
order: 801
group: Overlays and layering
updated: 2026-12-03
---

Atlassian はこの部品をやめる予定にしている。代わりにモーダルダイアログ（Modal dialog）を使うよう勧めている。新しいナビゲーションの骨格（Navigation system）とは組み合わせない。——Convention

## よい使い方

ドロワー（drawer）は、画面の横から出てくるモーダルダイアログである。開いている間、後ろのページは操作できない。

### 控えめに使う

ドロワーはふつうのモーダルダイアログと同じく、作業をさえぎる。使う場面を絞る。——Convention

### わきの作業を、いまのページから離れずに終えたいときに使う

モーダルダイアログでなくドロワーを選ぶのは、いまのページにいたまま、わきの作業を片付けたいときだけ。——Convention

### 後ろの画面を見ながらする作業には使わない

開いている間、後ろの中身は押すことも選ぶこともできない。後ろの画面を見ないとできない作業は、ドロワーに入れない。——Convention

## 詳細

### 幅

| 名前 | 幅 | 使い方 |
|---|---|---|
| narrow（既定） | 360px | |
| medium | 480px | ほとんどの場面はこれか wide |
| wide | 600px | |
| extended | 画面の 95% | 注意して使う |
| full | 画面の 100% | 注意して使う |

extended と full は、新しいページとの見分けがつきにくい。読む人が作業の中のどこにいるかを見失いやすい。大きな利点がないなら、新しいページか、モーダルでない板にする。——Convention

### 部分を組み合わせて作れる

ドロワーは、中身（DrawerContent）、横の帯（DrawerSidebar）、閉じるボタン（DrawerCloseButton）の部分に分かれている。要るものを組み合わせて、形を変えてよい。——Convention

### 閉じ方

次の3つのどれでも閉じる。——Convention

- ドロワーの「閉じる」か「戻る」を押す
- キーボードの Esc を押す
- 後ろの暗い幕（[Blanket](/design/components/blanket/)）のどこかを押す

### アクセシビリティ

- **名前**：ドロワーには必ず題名か名前を付ける。目に見える見出しがあれば、それを名前として結び付ける（いちばんよい）。見出しがないときは、名前だけを付ける。——Convention
- **フォーカス**：開いたら、ドロワーの中の最初の項目にフォーカスを移す。閉じたら、開くのに使った部品へフォーカスを戻す。——Convention

### ほかの部品との使い分け

- ほとんどの場面では、モーダルダイアログを使う。——Convention
- 大きな作業には、モーダルでない板を余白の値で組むことを考える。——Convention

## 媒体ごとの違い

いまの媒体（このルールブック、Wiki、スライド、印刷する文書）では使わない。アプリを作るときは、Atlassian に合わせてモーダルダイアログを使い、どうしてもドロワーにするときはこのページに従う。——Draft

## 値

| 名前 | 明るいとき | ダーク | 補足 |
|---|---|---|---|
| `--elevation-surface-overlay` | `#FFFFFF` | `#2B2C2F` | ドロワーの地。Atlassian の `elevation.surface.overlay` |
| `--color-blanket` | `#050C1F75` | `#10121499` | 後ろの暗い幕。Atlassian の `color.blanket` |
| `--color-text-subtle` | `#505258` | `#A9ABAF` | ドロワーの中の文字の既定 |
| 幅 | 360 ／ 480 ／ 600px ／ 95vw ／ 100vw | | narrow ／ medium ／ wide ／ extended ／ full |

## 根拠と出典

- [Atlassian Design System — Drawer（Usage）](https://atlassian.design/components/drawer/usage)：使う場面、隠れる画面、名前、フォーカス、閉じ方、やめる予定であること
- [Atlassian Design System — Drawer（Examples）](https://atlassian.design/components/drawer/examples)：幅の使い分け
- Atlassian の `@atlaskit/drawer` 14.3.13：幅の値、地と文字の色
- Atlassian の `@atlaskit/tokens` 20.15.0（`atlassian-light.js`、`atlassian-dark.js`）：`surface.overlay`、`blanket` の値

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-02 | 初版。Atlassian の Drawer をトレースした |
| 2026-12-03 | Atlassian と照合し、部分の組み合わせ（中身・横の帯・閉じるボタン）を足した。暗い幕を Blanket のページにつないだ |
| 2026-12-03 | Web の地を灰（`#EEEEEE`）にしたのに合わせ、値の表の明るいときの値を tokens.css の新しい値にした（[Color](/design/foundations/color/) の「Web の地は明るい灰」） |
| 2026-12-03 | 文字の濃さを 2 段にしたのに合わせ、`--color-text-subtle` の明るいときの値を `#505258` にした（[Color](/design/foundations/color/) の「文字の濃さは 2 段」） |
