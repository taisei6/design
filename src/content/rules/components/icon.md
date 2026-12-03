---
title: Icon
nav: Icon
lead: 操作、もの、場所、よくある動作を、小さな記号で表す。
order: 203
group: Images and icons
updated: 2026-12-03
---

## よい使い方

アイコン（icon）は、うまく使えば操作の手がかりになる。ただし、どの文化でも同じ意味に読める記号はとても少ない。だから、意味の定まった記号を選び、数を絞り、言葉を添える。

### 意味の定まった記号を使う

歯車で設定を表すように、多くのアプリで同じ意味に使われている記号を選ぶ。見慣れない記号や新しく作った記号は、別の意味に取り違えられやすい。——Convention

### アイコンの使い道を守る

アイコンには2つの種類がある。1つの機能や考えだけを表す単一目的（single purpose）と、文脈で意味が変わる多目的（multi-purpose）。単一目的のアイコンは、その目的の外で使わない。それぞれのアイコンがふつうどこで使われるかは、アイコンの一覧（Icon explorer）や Figma の説明で確かめる。——Convention

### 使いすぎない

メニューのすべての項目にアイコンを付けると、かえって見つけにくくなる。全部の項目に合うアイコンを選べずに迷うなら、アイコンそのものが要らないかを考え直す。——Convention

## 詳細

### 言葉を添える

アイコンだけで意味が伝わる人は少ない。機能やボタンの目的は、文字のラベルで示す。——Convention

### 代替テキストは、言葉があるかで決める

- 横に同じ意味の言葉があるとき：アイコンには代替テキストを付けない（空にする）。同じことを二度読ませない。——Convention
- 言葉がないとき：アイコンに、はっきりした代替テキストを付ける。——Convention
- 注意の状態や外部リンクのように、アイコンが言葉にない情報を足しているとき：その情報が支援技術にも届くようにする。——Convention

### 押せる範囲は 24×24 以上

ボタンやリンクの中にアイコンを置くとき、押せる範囲は 24×24px 以上にする（例外を除く）。——Standard

### 大きさは決まった段だけ

アイコンは文字と余白の仕組みに合わせて描かれている。拡大や縮小をせず、決まった大きさを使う。——Convention

| 大きさ | 使う場面 |
|---|---|
| 16（既定） | ほとんどの場所 |
| 12（小） | 小さな文字の横（署名の行など）、lozenge のような小さな部品の中、ボタンやメニューの山形（chevron）。読みにくいので控えめに |
| 16 より大きい | ふつうのアイコンにはない。色の付いた地に載せる icon tile（20、24、32、40、48）を使う |

### 余白はアイコンに持たせない

アイコンには周りの余白がない。余白は、アイコンを置く側（ボタンや並びの組み立て）で決める。広い場所では中央にそろえる。——Convention

アイコンに余白を持たせる設定（spacing）は、移行のための仮のもので、廃止予定。使っているところは、余白を周りの部品や枠に移す。——Convention

12px の小さなアイコンは、全体を縮めた一式としてそろっている。前の「utility icons」は廃止予定で、小さなアイコンに置き換わった。——Convention

### 色はトークンで付ける

アイコンの色は、アイコン用、文字用、リンク用の色のトークンか、周りの文字の色（currentColor）を使う。——Convention

### 16px より大きく見せたいときは Icon tile

アイコンタイル（Icon tile）は、アイコンを色の付いた四角い地に載せる部品。大きさや角の丸みは [Tile](/design/components/tile/) から受け継ぐ。見出しや文のまとまりの横で、アイコンを目立たせたいときに使う。——Convention

- 部位は2つ：前のアイコン（アイコンの一覧から自由に選べる）と、地（既定は `--color-background-neutral`、濃い版はアクセント色の決まった組から選ぶ）。——Convention
- 大きさは5段：xsmall（20px）、small（24px）、medium（32px、既定）、large（40px）、xlarge（48px）。20px より小さいものはないので、ふつうのアイコンを使う。——Convention
- 色は既定の版と濃い（bold）版から選ぶ。独自の色に変えない。——Convention
- 濃い版は控えめに、ひとつだけで立つ要素に使う。一覧や表のような詰まった場所には使わない。——Convention
- 大きさは、横に並ぶ中身の高さに合わせる。それより小さいタイルを選ばない。——Convention
- 1行の本文のような小さな要素の横には置かない。そこではふつうのアイコンを使う。タイルは大きな中身のまとまりの目印にとっておく。——Convention
- ページやバグなど Atlassian 固有の種類を表すタイルは、Object tile（[Object](/design/components/object/) の下の部品）を使う。アイコン以外を載せるなら [Tile](/design/components/tile/)。——Convention

### 動くアイコン（Animated icon）

触れたときに一度だけ動くアイコンがある（Atlassian では先行公開の段階）。——Convention

- 動くのは、動かせと指示されたときだけ。1回だけ動く。動きを減らす設定の人には動かない。——Convention
- 大きさはいつも 16px。代替テキストと色の決まりは、ふつうのアイコンと同じ。色が変わっても動きは同じ。——Convention
- 動かすきっかけは、ボタンとアイコンを包む Animated icon trigger で決める。包むのは、ボタン1つやリンク1つの、いちばん小さい範囲にする。道具の帯全体を包むと、どれか1つに触れただけで全部が動く。——Convention
- 操作の中身を先に見せるアイコンは、ポインタを重ねたとき（hover）に動かす。離すと止まる。操作が済んだことを確かめるアイコンは、押したとき（click）に動かし、最後まで動かす。——Convention
- キーボードで入ったフォーカスは、ポインタを重ねたのと同じに扱う。きっかけの部品は役割や名前を足さないので、アイコンやボタンにふつうどおり名前を付ける。——Convention
- 通信の開始のように、ポインタ以外のきっかけでも動かせる。——Convention

### 関係する部品

- アイコンの描き方は、土台の [Iconography](/design/foundations/iconography/)。
- 新しいアイコンを足すときは、Atlassian の手順（Iconography の「アイコンを足す」）に従う。
- 色の付いた地に載せるなら Icon tile。アイコンだけのボタンは [Button](/design/components/button/) の Icon button。——Convention

## 媒体ごとの違い

### Web・Wiki

決まりのとおり。16 を基本に、小さな部品の中だけ 12 にする。——Draft

### スライド

Atlassian の大きさの段は、画面の 14px 前後の文字に合わせたもの。スライドでは文字が大きいので、アイコンも並ぶ文字の高さに合わせて大きくする。言葉を添える、使いすぎないの決まりはそのまま守る。——Draft

### 印刷する文書

並ぶ文字の高さに合わせる。印刷ではアイコンの色だけで意味を伝えない。——Draft

## 値

| 項目 | 値 | 補足 |
|---|---|---|
| 既定の大きさ | 16px | トークンはない |
| 小さい大きさ | 12px | トークンはない |
| 押せる範囲の最小 | 24×24px | WCAG 2.5.8 |
| 意味のある色 | `--color-icon-information` ほか | tokens.css の「アイコン」の役割 |

## 根拠と出典

- [Atlassian Design System — Icon（Usage）](https://atlassian.design/components/icon/usage)：記号の選び方、種類、使いすぎ、ラベル、大きさ、余白
- [Atlassian Design System — Icon（Examples）](https://atlassian.design/components/icon/examples)：12px の使い道、色のトークン、余白の設定（spacing）の廃止
- [Atlassian Design System — Icon tile（Usage）](https://atlassian.design/components/icon/icon-tile/usage)、[Icon tile（Examples）](https://atlassian.design/components/icon/icon-tile/examples)：部位、大きさの段、色、濃い版の使いどころ
- [Atlassian Design System — Animated icon](https://atlassian.design/components/icon/animated-icon/examples)、[Animated icon trigger](https://atlassian.design/components/icon/animated-icon-trigger/usage)：動くアイコンの決まり
- [Atlassian Design System — Icon explorer](https://atlassian.design/components/icon/icon-explorer)：アイコンの一覧と使い道の説明（一覧そのものは写していない）
- [Atlassian Design System — Iconography](https://atlassian.design/foundations/iconography)：アイコンの描き方
- [WCAG 2.2 — 2.5.8 Target Size (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)：押せる範囲 24×24px

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-02 | 初版。Atlassian の Icon をトレースした |
| 2026-12-03 | Atlassian と照合し、余白の設定の廃止、小さなアイコンへの置き換え、Icon tile、Animated icon と Animated icon trigger、関係する部品を足した |
