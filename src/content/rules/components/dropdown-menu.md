---
title: Dropdown menu
nav: Dropdown menu
lead: ボタンを押すと開き、動作や選択肢の一覧を見せる部品。
order: 106
group: Forms and inputs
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

項目の言葉と補足の文は、既定で折り返す。省略は使いにくく、支援技術にも向かないので、省略より折り返しを選ぶ。——Convention

開くボタンの親の箱の幅いっぱいに、メニューを広げることもできる。——Convention

### 項目に添えられるもの

- 項目の言葉の下に、補足の文（description）を置ける。——Convention
- 言葉の前に要素を置ける。たいていアイコンである。言葉の後ろにも要素を置ける。——Convention
- チェックボックスとラジオボタンの項目は、開いたときから選んだ状態にしておける。——Convention

### 項目を押せなくするのは慎重に

押せない項目は、操作できなくなるだけでなく、支援技術を使う人から隠れる。慎重に使う。——Convention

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

### 新しい版（beta）との違い

Atlassian は、新しい版のドロップダウンメニューを beta として出している（機能フラグ `platform-dst-new-menu` の裏）。移る間は、いまの版を使い続けてよい。決まりの多くは同じで、違いは次のとおりである。——Convention

- **使う場面の書き方**：いつも見えている必要のない、関係する動作・リンク・選択肢をまとめるために使う、と書く。項目の数（5〜15個）の目安は書いていない。——Convention
- **部分**：開くボタン、メニュー、項目に、項目のまとまり（menu item group）が加わる。まとまりには、任意の題名と任意の区切り線を付けられる。——Convention
- **題名と区切り線の使い分け**：見渡しやすくなるなら短い題名を付ける（例：「リンクをコピー」「権限を管理」の上に「共有」）。題名は押せない。項目を見ればまとまりがわかるなら区切り線にする（例：「ページを消す」の前）。名前も強い区切りも要るなら両方を使う。題名は、画面読み上げにも伝わるようにする。——Convention
- **1つの項目に1つの動作**：メニューは menu の役割を持ち、矢印キーで項目を移る。項目の中に別のボタンを入れない。マウスを重ねたときだけ出る操作も入れない。画面読み上げが飛ばすことがあるためである。二番目の動作が要る項目は、メニューではなく一覧（List、Atlassian の社内向けの部品）にする。——Convention
- **足もとを置かない**：メニューの足もと（footer）は作らない。画面読み上げが中の操作を飛ばすことがある。ほかの操作や足もとが要るなら、`role="dialog"` と読み上げ用の名前を持ち、キーボードで操作できる[ポップアップ](/design/components/popup/)を使う。——Convention
- **危険な項目**：消すなどの取り返しのつかない動作には、危険の見た目（danger）を使う。危険の項目は選んだ状態にできない。チェックボックスとラジオボタンの項目には使えない。——Convention
- **言葉の頭をそろえる**：項目の前に置く要素は大きさをそろえ、まとまりをまたいで言葉の頭が同じ位置に並ぶようにする。大きさの違う要素を混ぜて、言葉をずらさない。——Convention
- **選んだ印は組み込みのものを使う**：選んだ項目には、組み込みのチェックの印が右に出る。後ろの要素でチェックの印を自分で足さない。後ろの要素は、チェックの印の手前に出る。——Convention
- **人を表す項目**：前の要素は、動作に合ったアイコンにする。人を表す項目では顔の画像（Avatar）にする。——Convention
- **キーボードの近道**：項目に近道のキー（shortcut）を出せる。キーは押す順に、使う人の OS に合わせて書く。キーの働き自体は、アプリの側で作る。——Convention
- **幅と折り返し**：メニューの幅の上限は 800px で、それより長い言葉は既定で折り返す。——Convention
- **押せない項目**：押せない状態は、使えない一部の選択肢にだけ控えめに使う。リンクの項目は押せない状態にできない（`href` と押せない状態を組にしない）。——Convention
- **間隔**：beta の見本には、ふつう（cozy）と詰めた（compact）の間隔の選択がない。——Convention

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
| `--color-background-selected` | `#E9F2FE` | 選んでいる項目の面 |
| `--color-text` | `#292A2E` | 項目の文字 |
| `--color-text-subtle` | `#505258` | |
| `--color-text-danger` | `#AE2E24` | |
| `--color-border-focused` | `#4688EC`・2px | キーボードで選んだ項目の枠 |

## 根拠と出典

- [Atlassian Design System — Dropdown menu（Usage）](https://atlassian.design/components/dropdown-menu/usage)：使う場面、部分、アクセシビリティ、並べ方、項目の言葉、幅
- [Atlassian Design System — Dropdown menu（Examples）](https://atlassian.design/components/dropdown-menu/examples)：高さ、間隔、入れ子、読み込み中、置く場所、横いっぱい、読み上げ用の名前
- Atlassian Design System — 項目の部品：[Dropdown item](https://atlassian.design/components/dropdown-menu/dropdown-item/examples)、[Dropdown item checkbox](https://atlassian.design/components/dropdown-menu/dropdown-item-checkbox/examples)、[Dropdown item radio](https://atlassian.design/components/dropdown-menu/dropdown-item-radio/examples)：補足の文、折り返し、押せない項目、前後の要素、選んだ状態
- [Atlassian Design System — Dropdown menu（Beta）](https://atlassian.design/components/dropdown-menu/beta/usage)と[その見本](https://atlassian.design/components/dropdown-menu/beta/examples)、[beta の Dropdown item](https://atlassian.design/components/dropdown-menu/beta/dropdown-item/examples)：新しい版との違い
- [Atlassian Design System — Elevation](https://atlassian.design/foundations/elevation)：重なる面（overlay）は影と組で使う
- `@atlaskit/dropdown-menu` と `@atlaskit/tokens` 20.15.0：値

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-02 | 初版。Atlassian の Dropdown menu をトレースした |
| 2026-12-03 | Atlassian と照合し、項目の折り返し・補足の文・前後の要素・押せない項目、読み込み中、横いっぱい、重なりの順、新しい版（beta）との違いを足した |
