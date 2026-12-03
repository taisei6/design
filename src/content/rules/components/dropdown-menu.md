---
title: Dropdown menu
nav: Overview
lead: ボタンを押すと開き、動作や選択肢の一覧を見せる部品。
order: 106
group: Forms and inputs/Dropdown menu
updated: 2026-12-03
---

## よい使い方

ドロップダウンメニュー（Dropdown menu）は、ふだんは閉じていて、押すと一覧が開く。場所を取らない代わりに、中身が見えない。だから、項目の数と並べ方、項目の言葉で、開いた瞬間に目当てが見つかるようにする。

### 項目が5〜15個のときに使う

選ぶと何かが始まる、動作の一覧や移動の一覧に使う。項目は5〜15個を目安にする。——Convention

### 選ぶ部品はほかにもある

一覧から探して1つ以上を選ばせるなら選択欄（Select）を使う。関係のある項目から入力を集めるならチェックボックス（Checkbox）、短い一覧から1つだけ選ばせるならラジオボタン（Radio）を使う。——Convention

## 詳細

### 部分

| 部分 | 役割 |
|---|---|
| 開くボタン | アイコンか文字のボタン。文字のときは文字のボタン（trigger）にする |
| メニュー | リンクと動作の項目を入れる箱。ラジオボタンやチェックボックスの項目も入れられる |

ほかの使い方に、アイコンだけのボタンで開く「その他」のメニューと、顔の画像（Avatar）で開く本人のメニューがある。——Convention

### よく選ぶものを上に置く

項目は筋の通った順に並べる。よく選ばれる項目がわかっていれば、いちばん上に置く。使われ方を見て、要らない項目がないかを見直し続ける。——Convention

### 長い一覧はまとまりに分ける

項目が多いときは、関係のある項目をまとまりにする。ラジオボタンやチェックボックスの項目も、関係のあるものをまとめる。まとまりには、選べない短い題名を付ける。Atlassian は英語の題名を大文字だけで書く。——Convention

まとまりが2つ以上あるときは、必ずそれぞれに題名を付ける。メニューの組み立てが、読み上げでも伝わる。——Convention

### 入れ子は2段まで

メニューの中にメニューを入れられる。ただし段が深いと、わかりにくく、操作しにくい。できるだけ2段までにする。——Convention

### 項目の言葉

- 項目の言葉で選ぶので、正確で中身のわかる言葉にする。——Convention
- 短く、何のための項目かがはっきりわかるように書く。英語なら文の形の大文字（最初の語と固有名詞だけ大文字）にする。——Convention
- 動作の項目は動詞で書く（例：「移動」「作業時間を記録」）。——Convention
- 移動の項目は、たいてい名詞で書く（例：「プロフィール」「キーボードの操作」）。——Convention
- 英語では冠詞を省く（例：「Add a flag」ではなく「Add flag」）。——Convention
- 1項目は1行に収める。——Convention

### 幅と省略

メニューは、いちばん長い項目の幅まで広がる。ただし上限の幅がある。上限を超えた項目は省略されるので、省略が起きない長さにする。——Convention

項目の言葉と補足の文は、既定で折り返す。省略より折り返しを選ぶ。決まりは [Dropdown item](/design/components/dropdown-menu/dropdown-item/) に書く。——Convention

開くボタンの親の箱の幅いっぱいに、メニューを広げることもできる。——Convention

### 項目の部品は下のページに書く

メニューの中の項目は、3つの部品で作る。補足の文、前後の要素、押せない項目の扱いは [Dropdown item](/design/components/dropdown-menu/dropdown-item/) に、開いたときから選んだ状態にしておく決まりは [Dropdown item checkbox](/design/components/dropdown-menu/dropdown-item-checkbox/) と [Dropdown item radio](/design/components/dropdown-menu/dropdown-item-radio/) に書く。

| 部品 | 使うとき |
|---|---|
| [Dropdown item](/design/components/dropdown-menu/dropdown-item/) | 選ぶと動作が始まる、ふつうの項目 |
| [Dropdown item checkbox](/design/components/dropdown-menu/dropdown-item-checkbox/) | 一覧からいくつでも選ばせる項目 |
| [Dropdown item radio](/design/components/dropdown-menu/dropdown-item-radio/) | 一覧から1つだけを選ばせる項目 |

### 高さ

既定では、決まった高さを超えるとメニューの中がスクロールする。背の高い型では、画面の高さを超えるまでスクロールしない。項目の間隔は、ふつう（cozy）と詰めた（compact）の2つから選ぶ。——Convention

### 読み込み中

項目を読み込んでいる間は、項目の代わりにくるくる回る印（Spinner）を出す。——Convention

### フォーカスの扱い

開いたメニューの中にフォーカスを閉じ込める。キーボードで開いたときは、最初の項目に自動でフォーカスを移す。ダイアログの中で使うときは、メニューを開くボタンのすぐ後ろに描き、フォーカスが外へ逃げないようにする。——Convention

### 開くボタンを押せなくしない

開くボタンを押せない状態（disabled）にはしない。理由はボタン（Button）の決まりと同じである。——Convention

### 同じ見た目のボタンが並ぶとき

同じ文字の開くボタンが複数あるときは、それぞれに違う読み上げ用の名前を付ける。その名前の最初の数語は、目に見える文字と合わせる。声で操作する人は、見えている文字を言って操作するためである。——Convention

### 置く場所

既定では、開くボタンの隣に開く。画面に収まらないときは、反対側に開く。ポップアップ（Popup）などほかの重なる部品とぶつかるときは、重なりの順（z-index）を合わせる。——Convention

### 新しい版（beta）

Atlassian は、新しい版のドロップダウンメニューを beta として出している。移る間は、いまの版を使い続けてよい。新しい版は、1つの項目に1つの動作だけを持たせ、足もとを置かず、危険の見た目や近道のキーを足している。違いは [Dropdown menu (Beta)](/design/components/dropdown-menu/beta/) に書く。——Convention

## 媒体ごとの違い

### Web・Wiki

いまの媒体では使わない。アプリを作るときに従う。——Draft

### スライド

使わない。

### 印刷する文書

使わない。

## 値

開いたメニューは、ほかの UI の上に重なる面と影を組で使う。——Convention

| 役割 | 明るいとき | 補足 |
|---|---|---|
| `--elevation-surface-overlay` | `#FFFFFF` | メニューの面（マウスを重ねると `#F0F1F2`、押すと `#DDDEE1`） |
| `--elevation-shadow-overlay` | `0 8px 12px #1E1F2126, 0 0 1px #1E1F214F` | メニューの影 |
| `--color-background-selected` | `#0515240F` | 選んでいる項目の面 |
| `--color-text` | `#292A2E` | 項目の文字 |
| `--color-text-subtle` | `#505258` | |
| `--color-text-danger` | `#AE2E24` | |
| `--color-border-focused` | `#292A2E`・2px | キーボードで選んだ項目の枠 |

## 根拠と出典

- [Atlassian Design System — Dropdown menu（Usage）](https://atlassian.design/components/dropdown-menu/usage)：使う場面、部分、アクセシビリティ、並べ方、項目の言葉、幅
- [Atlassian Design System — Dropdown menu（Examples）](https://atlassian.design/components/dropdown-menu/examples)：高さ、間隔、入れ子、読み込み中、置く場所、横いっぱい、読み上げ用の名前
- 項目の部品と新しい版（beta）の出典は、下のページ（[Dropdown item](/design/components/dropdown-menu/dropdown-item/)、[Dropdown item checkbox](/design/components/dropdown-menu/dropdown-item-checkbox/)、[Dropdown item radio](/design/components/dropdown-menu/dropdown-item-radio/)、[Dropdown menu (Beta)](/design/components/dropdown-menu/beta/)）に書く
- [Atlassian Design System — Elevation](https://atlassian.design/foundations/elevation)：重なる面（overlay）は影と組で使う
- `@atlaskit/dropdown-menu` と `@atlaskit/tokens` 20.15.0：値

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-02 | 初版。Atlassian の Dropdown menu をトレースした |
| 2026-12-03 | Atlassian と照合し、項目の折り返し・補足の文・前後の要素・押せない項目、読み込み中、横いっぱい、重なりの順、新しい版（beta）との違いを足した |
| 2026-12-03 | 下のページ（Dropdown item、Dropdown item checkbox、Dropdown item radio、Dropdown menu (Beta)）を別のページに分け、ここには要約とリンクを残した |
| 2026-12-03 | Web の地を灰（`#EEEEEE`）にしたのに合わせ、値の表の明るいときの値を tokens.css の新しい値にした（[Color](/design/foundations/color/) の「Web の地は明るい灰」） |
| 2026-12-03 | 文字の濃さを 2 段にしたのに合わせ、`--color-text-subtle` の明るいときの値を `#505258` にした（[Color](/design/foundations/color/) の「文字の濃さは 2 段」） |
