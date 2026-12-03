---
title: Elevation
nav: Elevation
lead: 画面の土台になる、重なった面。面の色と影の組で、浮きと沈みを表す。
order: 12
updated: 2026-12-02
---

## よい使い方

### 段は4つと、はみ出しの影だけ

面の高さは、低い順に sunken、default、raised、overlay の4段にする。ほかに、スクロールで隠れた中身を示す overflow の影が1つある。文字、アイコン、線、背景は、この面の上に置く。——Convention

### raised と overlay は、面と影を必ず組にする

`elevation.surface.raised` には `elevation.shadow.raised` を、`elevation.surface.overlay` には `elevation.shadow.overlay` を合わせる。ちがう段の面と影を混ぜない。ダークでは高い面ほど明るくなるので、組がずれると段が読めなくなる。——Convention

### まとめるだけなら、余白か線を使う

raised は見た目がにぎやかになる。中身をまとめるだけなら、余白か線（[Border](../border/)）で足りる。強調に使うときは、画面の中の1か所に絞る。——Convention

### 浮いた面を増やさない

overlay も、多いと画面がうるさくなる。浮くボタンを横に並べない。いくつも要るときは、1つの浮くツールバーにまとめる。——Convention

### ダークでも明るさの差を確かめる

明るいときに読めた組み合わせが、ダークでも読めるとは限らない。特に overlay の上の部品は、ダークで確かめる。——Convention

## 詳細

### 4つの段

| 段 | 面の名前 | 使う場面 | 影 |
|---|---|---|---|
| sunken | `elevation.surface.sunken` | いちばん低い窪み。ほかの中身が乗る地。かんばんの列など | なし |
| default | `elevation.surface` | 基準の平らな面。ページの本文の地 | なし |
| raised | `elevation.surface.raised` | 少し浮いた面。動かせるカード。特別な場合に、階層や強調を示すカード | `elevation.shadow.raised` |
| overlay | `elevation.surface.overlay` | いちばん高い面。ほかの UI の上に乗るもの。モーダル、ダイアログ、ドロップダウンメニュー、浮くツールバー、浮く単独のボタン | `elevation.shadow.overlay` |

sunken は default の上でだけ使う。raised や overlay の上には置かない。そこで場所を分けたいときは、余白か線にする。——Convention

平らなカードは、default の面に線（`color.border`）を足して作る。——Convention

overlay の上に、さらに overlay を重ねてよい。——Convention

### はみ出しの影（overflow）

overflow は、中身が見えている範囲の外へスクロールしたことを示す影。縦にも横にも使う。box-shadow が使えないときは、`elevation.shadow.overflow.spread` と `elevation.shadow.overflow.perimeter` の2つを組み合わせて同じ見た目を作る。——Convention

### sunken と background.neutral の使い分け

2つは明るいときには似て見えるが、ダークでふるまいが違う。——Convention

| 名前 | 色の作り | 明るいとき | ダーク | 使う場面 |
|---|---|---|---|---|
| `--elevation-surface-sunken` | 不透明 | 暗くなる | 暗くなる | default の上で、中身をまとめる地 |
| `color.background.neutral` | 半透明 | 暗くなる | 明るくなる | 下の面の段に合わせて変わってほしい背景 |

### ダークでは、面の色でも段を示す

ダークでは影が見えにくい。そこで、正面の遠くから光が当たっていると考え、高い面ほど明るくする。それでも raised と overlay は、ダークでも影と組にする。——Convention

### 押せる面の状態

ホバーと押した状態は、面の色の変化で示す。段ごとに `hovered` と `pressed` の名前を使う。——Convention

| 段 | ふだん | ホバー | 押した状態 | 影 |
|---|---|---|---|---|
| default | `elevation.surface` | `elevation.surface.hovered` | `elevation.surface.pressed` | なし |
| raised | `elevation.surface.raised` | `elevation.surface.raised.hovered` | `elevation.surface.raised.pressed` | `elevation.shadow.raised` |
| overlay | `elevation.surface.overlay` | `elevation.surface.overlay.hovered` | `elevation.surface.overlay.pressed` | `elevation.shadow.overlay` |

色の代わりに、段を移して示してもよい。ホバーで overlay に上げ、押したら raised にする。これは default と raised の面だけに使い、overlay には使わない。動きが多くなるので控えめにする。とても小さな UI では段の変化が見えにくいので使わない。色の変化と段の移動は、どちらか1つにする。——Convention

### ドラッグ中

ドラッグしている UI は overlay にする。置いたら元の段に戻す。——Convention

### スクロールで切れた所

中身が入りきらないときは、切れた所に線か overflow の影を付けて、隠れた中身があることを示す。ふつうは線にする（モーダルの固定した頭と足、上やサイドのナビ）。overflow の影は、線を見落としやすい所だけに使う。とても小さな UI や、セルを線で分けた表がそれにあたる。どちらの場合も、中身が隠れる所には、その場所の段に合った面の色を敷く。——Convention

### 面の色を背景色に替えるとき

面の色は無彩色（neutral）でできている。ほかの色が要るときだけ、面の名前を不透明な背景色の名前に替えてよい。そのときは、ホバーや押した状態も背景色の決まり（[Color](../color/)）に合わせる。——Convention

### 重なりの順（z-index）

見た目が同じ段でも、重なる順は z-index で分ける。z-index の大きいものが、いつも手前に来る。——Convention

| z-index | 例 | 段 |
|---|---|---|
| 100 | なし | なし |
| 200 | Atlassian のナビ | default |
| 300 | インラインダイアログ（inline dialog） | overlay |
| 400 | ポップアップ（popup） | overlay |
| 500 | 下を覆う幕（blanket） | なし |
| 510 | モーダル（modal） | overlay |
| 600 | フラグ（flag） | overlay |
| 700 | スポットライト（spotlight） | overlay |
| 800 | ツールチップ（tooltip） | なし |

## 媒体ごとの違い

### Web・Wiki

ページの地は default（`--elevation-surface`）、まとまりの地と見本の舞台は sunken（`--elevation-surface-sunken`）にする（[Color](../color/) の「まとまりを囲む地」）。メニューやツールチップのように浮く部品を作るときは、上の overlay の決まりに従う。raised と overlay の面と影は、tokens.css の `--elevation-surface-raised`、`--elevation-surface-overlay`、`--elevation-shadow-raised`、`--elevation-shadow-overlay` などを使う。——Draft

### スライド

影は使わない。動かしたり重ねたりする UI がないので、面は default と sunken だけにする。——Draft

### 印刷する文書

影は使わない。面は default と sunken だけにする。——Draft

## 値

tokens.css にあるもの。

| 名前 | 明るいとき | ダーク |
|---|---|---|
| `--elevation-surface` | `#EEEEEE` | `#1F1F21` |
| `--elevation-surface-hovered` | `#E7E7E7` | `#242528` |
| `--elevation-surface-sunken` | `#E7E7E7` | `#18191A` |
| `--elevation-surface-pressed` | `#DDDEE1` | `#2B2C2F` |
| `--elevation-surface-raised` | `#FFFFFF` | `#242528` |
| `--elevation-surface-raised-hovered` | `#F0F1F2` | `#2B2C2F` |
| `--elevation-surface-raised-pressed` | `#DDDEE1` | `#303134` |
| `--elevation-surface-overlay` | `#FFFFFF` | `#2B2C2F` |
| `--elevation-surface-overlay-hovered` | `#F0F1F2` | `#303134` |
| `--elevation-surface-overlay-pressed` | `#DDDEE1` | `#3D3F43` |
| `--elevation-shadow-raised` | `0px 1px 1px #1E1F2140, 0px 0px 1px #1E1F214F` | `0px 0px 0px 1px #00000000, 0px 1px 1px #01040480, 0px 0px 1px #01040480` |
| `--elevation-shadow-overlay` | `0px 8px 12px #1E1F2126, 0px 0px 1px #1E1F214F` | `0px 0px 0px 1px #BDBDBD1F, 0px 8px 12px #0104045C, 0px 0px 1px 1px #01040480` |
| `--elevation-shadow-overflow` | `0px 0px 8px #1E1F2129, 0px 0px 1px #1E1F211F` | `0px 0px 12px #0104048F, 0px 0px 1px #01040480` |
| `--elevation-shadow-overflow-spread` | `#1E1F2129` | `#0104048F` |
| `--elevation-shadow-overflow-perimeter` | `#1E1F211F` | `#01040480` |

## 根拠と出典

- [Atlassian Design System — Elevation](https://atlassian.design/foundations/elevation)：4つの段と overflow、面と影の組、ダークの面、状態、スクロール、z-index
- [@atlaskit/tokens 20.15.0](https://www.npmjs.com/package/@atlaskit/tokens)（Apache-2.0）：`dist/esm/artifacts/themes/atlassian-light.js` と `atlassian-dark.js` の面と影の値

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-02 | 初版。Atlassian の Elevation をトレースした |
| 2026-12-03 | 明るいときの地（default）を `#EEEEEE` の灰に、hovered と sunken を `#E7E7E7` にした（[Color](/design/foundations/color/) の「Web の地は明るい灰」）。raised と overlay は白のまま |
