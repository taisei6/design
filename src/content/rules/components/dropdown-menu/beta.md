---
title: Dropdown menu (Beta)
nav: Dropdown menu (Beta)
lead: 新しい版のドロップダウンメニュー。いつも見えている必要のない動作や選択肢をまとめる。
order: 106.4
group: Forms and inputs/Dropdown menu
updated: 2026-12-03
---

Atlassian は、新しい版のドロップダウンメニューを beta として出している（機能フラグ `platform-dst-new-menu` の裏）。使ってよい状態で、大きな変更があれば知らせるとしている。移る間は、いまの版（[Dropdown menu](/design/components/dropdown-menu/)）を使い続けてよい。決まりの多くはいまの版と同じである。このページには、新しい版の決まりを書く。——Convention

## よい使い方

ドロップダウンメニューは、ふだんは閉じていて、押すと一覧が開く。メニューの中は矢印キーで1項目ずつ移る。だから、1つの項目には1つの動作だけを持たせ、それ以上の操作が要るときは別の部品を使う。

### いつも見えている必要のないものをまとめる

関係する動作・リンク・選択肢のうち、いつも見えている必要のないものをまとめるために使う。いまの版と違い、項目の数（5〜15個）の目安は書いていない。——Convention

### 1つの項目に1つの動作

メニューは menu の役割を持ち、矢印キーで項目を移る。だから、どの項目も動作を1つだけ持つ。項目の中に別のボタンを入れない。マウスを重ねたときだけ出る操作も入れない。画面読み上げが飛ばすことがあり、キーボードで届かない動作が出るためである。——Convention

二番目の動作が要る項目は、メニューではなく一覧（List、Atlassian の社内向けの部品）にする。——Convention

### 足もとを置かない

メニューの足もと（footer）は作らない。画面読み上げが、足もとの中の操作を飛ばすことがある。ほかの操作や足もとが要るなら、`role="dialog"` と読み上げ用の名前を持ち、キーボードで操作できる[ポップアップ（Popup）](/design/components/popup/)を使う。——Convention

## 詳細

### 部分

| 部分 | 役割 |
|---|---|
| 開くボタン（trigger） | メニューを開くボタン |
| メニュー | 項目を入れる箱 |
| 項目（menu item） | 選べる動作・リンク・選択肢。ラジオボタンやチェックボックスの項目も入れられる |
| 項目のまとまり（menu item group） | 関係する項目のまとまり。任意の題名と任意の区切り線を付けられる |

ほかの使い方に、アイコンのボタンで開く「その他」のメニューと、顔の画像（Avatar）で開く本人のメニューがある。——Convention

### 題名と区切り線の使い分け

見渡しやすくなるなら、まとまりに短い題名を付ける（例：「リンクをコピー」「権限を管理」の上に「共有」）。題名は押せない。項目を見ればまとまりがわかるなら、区切り線にする（例：「ページを消す」の前）。名前も強い区切りも要るなら、両方を使う。——Convention

まとまりの目的を伝えるために名前が要るときは、その名前を画面読み上げにも伝える。まとまりが2つ以上あるときは、それぞれに題名を付ける。メニューの組み立てが伝わる。——Convention

### よく選ぶものを上に置く

項目は筋の通った順に並べる。よく選ばれる項目がわかっていれば、いちばん上に置く。使われ方を見て、要らない項目がないかを見直し続ける。——Convention

### 危険な項目

消すなどの取り返しのつかない動作には、危険の見た目（danger）を使う。危険の項目は選んだ状態にできない。チェックボックスとラジオボタンの項目には使えない。——Convention

### 言葉の頭をそろえる

項目の前に置く要素は大きさをそろえ、まとまりをまたいで言葉の頭が同じ位置に並ぶようにする。大きさの違う要素を混ぜて、言葉をずらさない。——Convention

### 選んだ印は組み込みのものを使う

選んだ項目には、組み込みのチェックの印が右に出る。後ろの要素でチェックの印を自分で足さない。後ろの要素は、チェックの印の手前に出る。——Convention

機能フラグ `platform-dst-tokens-finesse` を入れると、選んだ状態は新しい中立の色の扱いになる。——Convention

### 項目の前後の要素

前の要素は、動作に合ったアイコンにする。人を表す項目では顔の画像（Avatar）にする。言葉の後ろにも要素を置ける。——Convention

### 補足の文

項目の言葉の下に、補足の文（description）を置ける。チェックボックスとラジオボタンの項目でも置ける。——Convention

### 幅と折り返し

メニューの幅の上限は 800px で、それより長い言葉は既定で折り返す。項目の言葉と補足の文は、既定で折り返す。省略は使いにくく、支援技術にも向かないので、省略より折り返しを選ぶ。——Convention

### キーボードの近道

項目に近道のキー（shortcut）を出せる。チェックボックスとラジオボタンの項目でも出せる。キーは押す順に、使う人の OS に合わせて書く。キーの働き自体は、アプリの側で作る。——Convention

### 押せない項目

押せない項目は、操作できなくなるだけでなく、支援技術を使う人から隠れる。使えない一部の選択肢にだけ、控えめに使う。リンクの項目は押せない状態にできない（`href` と押せない状態を組にしない）。——Convention

### 開いたときから選んだ状態

チェックボックスとラジオボタンの項目は、開いたときから選んだ状態にしておける。——Convention

### 高さ

既定では、決まった高さを超えるとメニューの中がスクロールする。背の高い型（tall）では、画面の高さを超えるまでスクロールしない。いまの版と違い、ふつう（cozy）と詰めた（compact）の間隔の選択は見本にない。——Convention

### 入れ子は2段まで

メニューの中にメニューを入れられる。ただし段が深いと、わかりにくく、操作しにくい。できるだけ2段までにする。——Convention

### 読み込み中

項目を読み込んでいる間は、項目の代わりにくるくる回る印（[Spinner](/design/components/spinner/)）を出す。——Convention

### フォーカスの扱い

開いたメニューの中にフォーカスを閉じ込める。キーボードで開いたときは、最初の項目に自動でフォーカスを移す。ダイアログの中で使うときは、メニューを開くボタンのすぐ後ろに描き、フォーカスが外へ逃げないようにする。——Convention

### 開くボタン

開くボタンには、独自の部品、HTML の要素、文字のどれでも渡せる。開くボタンを押せない状態（disabled）にはしない。理由は[ボタン（Button）](/design/components/button/)の決まりと同じである。——Convention

同じ文字の開くボタンが複数あるときは、それぞれに違う読み上げ用の名前を付ける。その名前の最初の数語は、目に見える文字と合わせる。声で操作する人は、見えている文字を言って操作するためである。——Convention

### 置く場所

既定では、開くボタンの隣に開く。置く向きは変えられる。画面に収まらないときは、反対側に開く。ほかの重なる部品とぶつかるときは、重なりの順（z-index）を合わせる。開くボタンの親の箱の幅いっぱいに、メニューを広げることもできる。——Convention

### 項目の言葉

- 項目の言葉で選ぶので、正確で中身のわかる言葉にする。——Convention
- 短く、何のための項目かがはっきりわかるように書く。英語なら文の形の大文字（最初の語と固有名詞だけ大文字）にする。——Convention
- 動作の項目は動詞で書く（例：「移動」「作業時間を記録」）。——Convention
- 移動の項目は、たいてい名詞で書く（例：「プロフィール」「キーボードの操作」）。——Convention
- 英語では冠詞を省く（例：「Add a flag」ではなく「Add flag」）。——Convention
- 1項目は1行に収める。——Convention

### ほかの部品との使い分け

一覧から探して1つ以上を選ばせるなら選択欄（[Select](/design/components/select/)）を使う。関係のある項目から入力を集めるならチェックボックス（[Checkbox](/design/components/checkbox/)）、短い一覧から1つだけ選ばせるならラジオボタン（[Radio](/design/components/radio/)）を使う。——Convention

## 媒体ごとの違い

親（[Dropdown menu](/design/components/dropdown-menu/)）と同じ。

## 値

親（[Dropdown menu](/design/components/dropdown-menu/)）と同じ役割を使う。

| 名前 | 値 | 補足 |
|---|---|---|
| メニューの幅の上限 | 800px | Atlassian の beta の Dropdown item の見本 |
| `--color-text-danger` | `#AE2E24` | 危険の項目の文字 |

## 根拠と出典

- [Atlassian Design System — Dropdown menu（Beta、Usage）](https://atlassian.design/components/dropdown-menu/beta/usage)：使う場面、部分、アクセシビリティ、menu の役割、1つの項目に1つの動作、足もと、題名と区切り線、言葉の頭、選んだ印、言葉の書き方、使い分け
- [Atlassian Design System — Dropdown menu（Beta、Examples）](https://atlassian.design/components/dropdown-menu/beta/examples)：高さ、開くボタン、入れ子、読み込み中、置く場所、重なりの順、横いっぱい、読み上げ用の名前
- Atlassian Design System — beta の項目の部品：[Dropdown item](https://atlassian.design/components/dropdown-menu/beta/dropdown-item/examples)、[Dropdown item checkbox](https://atlassian.design/components/dropdown-menu/beta/dropdown-item-checkbox/examples)、[Dropdown item radio](https://atlassian.design/components/dropdown-menu/beta/dropdown-item-radio/examples)：補足の文、折り返し、幅の上限、近道のキー、押せない項目、危険の見た目、選んだ印、前後の要素

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Dropdown menu (Beta) をトレースした。Dropdown menu のページにあった決まり（新しい版との違い）を移した |
