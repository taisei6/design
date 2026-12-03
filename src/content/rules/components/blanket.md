---
title: Blanket
nav: Blanket
lead: 重なる部品の後ろで、下の画面を覆う幕。Atlassian では非推奨。
order: 1402
group: Deprecated
updated: 2026-12-03
---

Atlassian では非推奨。代わりは [Modal dialog](/design/components/modal-dialog/)、[Drawer](/design/components/drawer/)、[Popup](/design/components/popup/)。新しく作るときは使わない。——Convention

## よい使い方

覆い（blanket）は、モーダルのような重なる部品の後ろに敷き、下の画面を覆う幕である。いまは使わない。下の理由で、後継の部品がそれぞれ自分の幕や動きを持っている。

### 新しく作るときは使わない

覆いは、ブラウザーのいちばん上の層（top layer）に入らない。ツールチップ、ポップアップ、フラグ、ダイアログはいちばん上の層に入るので、覆いの上に出てしまう。——Convention

覆いが止めるのはマウスなどのポインターだけ。キーボードの利用者は、覆いの下の画面へフォーカスを移せてしまう。——Convention

### 場面ごとに後継を選ぶ

| したいこと | 代わりに使うもの |
|---|---|
| モーダルの後ろに幕を敷く | [Modal dialog](/design/components/modal-dialog/)。自分の幕を持つ |
| 横から出る区画の後ろに幕を敷く | [Drawer](/design/components/drawer/)。自分の幕を持つ |
| 外を押したらメニューや区画を閉じる | [Popup](/design/components/popup/)。外を押すと閉じ、その押した操作は下の要素にも届く |
| モーダルを読み込む間、ページを止める | モーダルを先に開き、その中に [Spinner](/design/components/spinner/) を出す |
| スポットライトの後ろのページを暗くする | 暗くしない。[Spotlight](/design/components/spotlight/) は、わざとページを止めない作りになっている |

Modal dialog と Drawer は、キーボードのフォーカスを層の中に閉じこめ、Esc で閉じる。覆いにはこの動きがない。——Convention

## 詳細

### 形と動き

- 覆いは、ページの残りを透けた灰色で覆う。モーダルやポップアップと一緒に使う。——Convention
- 覆いには、自分で出し入れする機能がない。親の部品（モーダルなど）が出し入れを決める。——Convention
- 覆いを押したことを受け取れる。モーダルやポップアップの外を押したときに閉じる、などに使う。——Convention
- 押した操作を下の画面へ通す形（click through）にできる。このときは、覆いを押したことは受け取れない。——Convention
- 覆いの中に置いた子の要素は、色をかけずに見せる。——Convention

### アクセシビリティ

- 覆いの出し入れは、それを使う重なる部品が決める。その部品には、押して閉じるだけでなく、キーボードで閉じる手段も用意する。——Convention
- 覆いの下の部品を操作できるようにするなら、色をかけない。色をかけると、下の文字のコントラストが下がる。——Convention

## 媒体ごとの違い

### Web・Wiki

使わない。Atlassian で非推奨のため。幕が要るときは Modal dialog か Drawer の決まりに従う。——Draft

### スライド

使わない。

### 印刷する文書

使わない。

## 値

| 役割 | 値 | 補足 |
|---|---|---|
| 幕の色 | `--color-blanket` `#050C1F75` | Atlassian の `color.blanket`。後継の Modal dialog と Drawer の幕も同じ色 |

## 根拠と出典

- [Atlassian Design System — Blanket（Usage）](https://atlassian.design/components/blanket/usage)：非推奨の理由、場面ごとの後継、アクセシビリティ
- [Atlassian Design System — Blanket（Examples）](https://atlassian.design/components/blanket/examples)：既定の形、押した操作を通す形、子の要素

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Blanket（非推奨）をトレースした |
