---
title: Split button
nav: Split button
lead: はっきりした既定の動作と、それに似た少しの動作を、1つのボタンにまとめた部品。
order: 101.4
group: Forms and inputs/Button
updated: 2026-12-03
---

## よい使い方

分割ボタン（Split button）は、左に主な動作のボタン、右に小さなメニューのボタンを持つ。右の小さなボタンは見落とされやすく、押すのに気も使う。だから、たいていの人は左のボタンだけで用が済むようにする。

### 既定の動作が1つはっきりしているときに使う

直接に関係する動作が並び、そのうち1つがはっきりした既定であるときに使う。たいていの人は主な動作のボタンを押すと考える。——Convention

既定がはっきりしないときは、すべての選択肢を同じ重みで見せる。ふつうの[ドロップダウンメニュー](/design/components/dropdown-menu/)か [Button group](/design/components/button/button-group/) を使う。——Convention

### 関係の薄い動作をまとめない

メニューには、主な動作と並ぶ、または似た動作だけを入れる。直接関係しない動作を、分割ボタンでまとめない。——Convention

### メニューの項目は少なく

メニューの項目は、6つより少なくする。注意と理解を助けるため。——Convention

二番目の動作をまったく見ない人もいる。メニューの項目を使わなくても先へ進めるようにする。——Convention

## 詳細

### 部分

| 部分 | 役割 |
|---|---|
| 主な動作のボタン | たいていの人が使う既定の動作。ラベルはボタンのラベルの書き方に従う。アイコンを付けてもよい |
| メニューを開くアイコンボタン | 主な動作のボタンに付き、線で区切る。関係する動作のメニューを開く。読み上げ用の名前が要る |
| 二番目の動作のメニュー | 主な動作と並ぶ、または似た動作の一覧 |

### メニューのボタンに名前を付ける

メニューを開くアイコンボタンには、後ろにある動作を表す名前（label）を付ける。「〈主な動作〉のほかの操作」のように書く。——Convention

### 押せなくしない

押せなくすることはできるだけ避ける。押せないボタンにヒント（[Tooltip](/design/components/tooltip/)）を付けない。決まりは[ボタン](/design/components/button/)と同じである。——Convention

### 右のボタンはメニューを開く

ふつう、右のボタンはドロップダウンメニューを開く。メニューを開かないときは、下向きの山形（chevron）のような、メニューを示すアイコンを使わない。そのボタンの働きに合った、はっきりしたアイコンにする。——Convention

メニュー以外の二番目の動作を作るときは、2つの動作が本当に直接関係し、片方がはっきりした既定かを強く考え直す。たいていは、分割ボタンにせず、別のボタンにするほうがよい。——Convention

### 主の形は1つの箱に1つ

主（primary）の分割ボタンは、ページでいちばん強い呼びかけに使う。1つの箱に1つまでにする（アプリの上部の帯とダイアログは数えない）。——Convention

大きさは、ふつうと詰めた形（compact）がある。——Convention

### ラベルの書き方

- ボタンもメニューの項目も、英語なら文の形の大文字（最初の語と固有名詞だけ大文字）にする。——Convention
- 既定の動作を、メニューの中にもう一度入れない。項目の数を少なく保てる。——Convention
- 主な動作も二番目の動作も、短くはっきりしたラベルにする。——Convention

### スマホでは使わない

スマホの画面では使わない。メニューのボタンの押せる範囲が小さく、押しそこないやすい。——Convention

### ほかの部品との使い分け

- 似ていない動作や、同じ重みの動作をまとめるなら、[Button group](/design/components/button/button-group/) かふつうのドロップダウンメニューを使う。——Convention
- 狭い場所でもっと多くの動作を見せるなら、[Icon button](/design/components/button/icon-button/) で「その他（…）」のメニューを作る。——Convention
- ナビの中では、ふつうのナビのドロップダウンにして簡単にする。——Convention

## 媒体ごとの違い

### Web・Wiki

いまの媒体では使わない。アプリを作るときに従う。——Draft

### スライド

使わない。

### 印刷する文書

使わない。

## 値

| 名前 | 値 | 補足 |
|---|---|---|
| 区切りの線 | 1px | Atlassian の `border.width`。tokens.css の `--border-width` |
| `--color-border` | `#0B120E24` | ふつうの形の区切りの線。高さはボタンの高さから上下の縁を引いた分（32px のとき 30px） |
| `--color-border-inverse` | `#FFFFFF`（不透明度 0.64） | 主の形の区切りの線 |
| `--color-border-disabled` | `#0515240F` | 押せないときの区切りの線 |

ボタンそのものの値は、[ボタン](/design/components/button/)と同じ役割を使う。

## 根拠と出典

- [Atlassian Design System — Split button（Usage）](https://atlassian.design/components/button/split-button/usage)：使う場面、部分、名前、項目の数、右のボタン、ラベル、スマホ、使い分け
- [Atlassian Design System — Split button（Examples）](https://atlassian.design/components/button/split-button/examples)：主の形、詰めた形
- `@atlaskit/button` 25.8.6 のソース（`split-button/divider`）：区切りの線の値

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Split button をトレースした |
