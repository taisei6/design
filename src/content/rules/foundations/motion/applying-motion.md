---
group: Motion
title: Applying motion
nav: Applying motion
lead: 動きを部品に当てるときと、自分で組み立てるときの決まり。まず意味のトークンを探し、なければ時間・曲線・性質で組む。
order: 8.1
updated: 2026-12-03
---

動きの考え方、3つの要素（時間、加速の曲線、変わる性質）、よい使い方は [Motion](/design/foundations/motion/) に書く。このページは、それを部品にどう当てるかを書く。

## よい使い方

同じような働きの部品が、それぞれ違う時間や曲線で動くと、画面全体の動きがばらばらになる。だから、まず意味のトークンを当て、組み立てるのは合うものがないときだけにする。

### 部品が何をしているかを見て、意味のトークンを当てる

まず部品が何をしているかを見て、いちばん近い意味のトークンの種類を探す。合うものがあれば、新しく作らずにそのトークンを使う。同じように動く部品の動きがそろい、部品ごとに時間や曲線を決める手間も減る。——Convention

### 組み立てるのは、合うトークンがないときだけ

自分で動きを組むときも、先に今ある意味のトークンで足りないかを確かめる。組むときは、時間、曲線、性質を使い、人らしく、わかりやすい動きにする。——Convention

### 出る場所と消える場所をそろえる

要素は、それが属する場所から出し、そこへ消す。選択肢の一覧は、開くボタンから開く。閉じた面は、来た方向へ消す。関係のない場所から出たり消えたりすると、どこから来たかがわからなくなる。——Convention

### 同じ役割の部品は、同じ出方と消え方にする

役割が同じなのに動きが違うと、使う人は部品ごとに覚え直すことになる。そろえると、頭の中に動きの型ができ、考える手間が減る。——Convention

### 動きより先に、大事な反応を返す

キーボードのフォーカスの移動と、画面読み上げへの知らせは、動きの始まりで行う。動きが終わってからにすると、目で見る反応と支援技術の反応の間にずれができ、支援技術を使う人が取り残される。エラー、確認、フォーカスの枠も、遅らせずに出す。ゆっくり出すと、操作が効いたのかわからなくなる。——Convention

### 性質は1つか2つまで

1つの動きで変える性質は、1つか2つにする。方向のある出入りは、薄れとすべりを組にすると、どこから来たかがわかる（知らせが横から入る、選択肢の一覧が開く）。3つ以上を同時に動かすと、ごちゃごちゃする。——Convention

### 位置を変えず、形の変換と透明度を動かす

動かすのは `transform` と `opacity` にする。描き直しを画面の部品（GPU）に任せられるので、性能の低い端末でもなめらかに動く。`width`、`height`、`top` は動かさない。毎回の描き直しで配置の計算が起き、古い端末で動きがかくつく。——Convention

## 詳細

### 意味のトークンの一覧

意味のトークンは、動き方を部品の場面に結びつけたもので、種類ごとにまとまっている。——Convention

| 種類 | 意味のトークン | 部品 |
|---|---|---|
| 操作の反応 | `motion.avatar.hovered`、`motion.avatar.pressed` | 顔写真（Avatar） |
| 操作の反応 | `motion.tab` | タブ（Tabs） |
| 移り変わり | `motion.flag.reposition` | 知らせ（Flag） |
| 移り変わり | `motion.avatar.enter`、`motion.avatar.exit` | 顔写真の並び（Avatar group） |
| 移り変わり | `motion.blanket.enter`、`motion.blanket.exit` | ダイアログ（Modal）の後ろの覆い |
| 移り変わり | `motion.flag.enter`、`motion.flag.exit` | 知らせ |
| 移り変わり | `motion.modal.enter`、`motion.modal.exit` | ダイアログ |
| 移り変わり | `motion.popup.enter.*`、`motion.popup.exit.*`（top、bottom、left、right） | 浮き出し（Popup）、選択肢の一覧（Dropdown）、文中の小さな知らせ（Inline message） |
| 移り変わり | `motion.tab.indicator.enter.*`、`motion.tab.indicator.exit.*`（left、right） | タブの下線 |
| 移り変わり | `motion.spotlight.enter`、`motion.spotlight.exit` | 案内の吹き出し（Spotlight） |

### 操作の反応を組み立てる

操作したときは、すぐに手応えのある結果が返ることが期待される。——Convention

時間は次の4つから選ぶ。

| 名前 | 値 | 使う場面 |
|---|---|---|
| `--motion-duration-instant` | 0ms | すぐに返す反応（フォーカスの枠など） |
| `--motion-duration-xxshort` | 50ms | 何度も起きる反応（一覧の項目にマウスを重ねる） |
| `--motion-duration-xshort` | 100ms | さりげない押した状態、すばやい消え方 |
| `--motion-duration-short` | 150ms | 目立たせたい反応（強調したマウスを重ねた状態、押した状態） |

曲線は ease-out practical（`--motion-easing-out-practical`）にする。操作の反応ほど短い時間では、曲線の差は小さいが、それでも効く。practical の曲線は、bold の曲線ほど劇的でなく、自然に減速する。——Convention

性質は、状態の変化を伝えられるいちばん単純なものにする。操作の反応では、単純なほど速く感じる。——Convention

- 色（color）：いちばんよく使う。マウスを重ねたときの地、選択中の状態、使用中の印。
- 薄れ（fade）：状態の変化を出したり隠したりする。マウスを重ねたときに出す（`motion.keyframe.fade.in`）、離したときに消す（`motion.keyframe.fade.out`）。

### 移り変わりを組み立てる

#### 出ると消えるは対称にしない

出る動きは、新しい中身へ目を向けさせ、文脈を作る。消える動きは、閉じたことを確かめ、次のことのために道を空ける。役割が違うので、同じ動きにしない。——Convention

#### 出る動きは注意を引き、消える動きは目立たせない

出る動きは、bold の曲線と、目で追える長さにする（例：知らせが出る、ease-out bold、250ms）。消える動きは、もっと短く、速く、控えめにする。practical の曲線にし、出るときより 50〜100ms 短くする（例：知らせが消える、ease-in practical、200ms）。——Convention

| 部品 | 出る | 消える | 違いの理由 |
|---|---|---|---|
| 選択肢の一覧（Dropdown） | short（150ms）、ease-out bold | xshort（100ms）、ease-in practical | 出るときは選択肢を見せ、消えるときは選んだ後に従う |
| 知らせ（Flag） | long（250ms）、ease-out bold | medium（200ms）、ease-in practical | すぐ出て、残らずに消える |
| ダイアログ（Modal） | long（250ms）、ease-in-out bold | medium（200ms）、ease-in practical | 出るときは文脈を作り、消えるときは使う人が閉じたもの |

Atlassian の表は「Exit」と「Entry」の見出しが入れ替わって見えるが、値と説明から、上の向きと読んだ。——Draft

#### 時間の選び方

時間は、どれくらい頻繁に起きるかと、要素の見た目の重さに合わせる。——Convention

| 名前 | 値 | 使う場面 |
|---|---|---|
| `--motion-duration-xshort` | 100ms | さりげない押した状態、すばやい消え方（浮き出しが消える） |
| `--motion-duration-short` | 150ms | 目立たせたい反応、小さな要素が出る（浮き出しが出る） |
| `--motion-duration-medium` | 200ms | 中くらいの消え方（ダイアログ、知らせが消える） |
| `--motion-duration-long` | 250ms | 中くらいの出方（ダイアログ、知らせが出る） |
| `--motion-duration-xlong` | 400ms | 大きな移り変わり（ページ全体の移り変わり） |
| `--motion-duration-xxlong` | 600ms | 大きな移り変わり（はじめての案内の手順、画面全体の覆い） |

#### 曲線の選び方

曲線は動きに感じを与える。要素の意図に合う曲線を選ぶ。——Convention

| 名前 | 使う場面 |
|---|---|
| `--motion-easing-out-bold` | 減速して入る。すばやく始まり、落ち着いて止まり、注意を引く |
| `--motion-easing-in-practical` | 加速して去る。すぐに使う人の道を空ける |
| `--motion-easing-inout-bold` | 位置の移動や拡大・縮小。意図のある勢いを保つ |

出る要素は減速して入る（ease-out）。消える要素は加速して去る（ease-in）。その場で大きさや位置が変わる要素は ease-in-out にする。——Convention

#### 性質の選び方

性質ごとに伝わる意味が違う。働きと文脈をいちばん支える性質を選ぶ。——Convention

| 性質 | 意味 | 例 |
|---|---|---|
| 薄れ（fade） | 場所を動かさずに出る、消える | 吹き出し（tooltip）が出る、閉じた知らせが消える、読み込み中の仮の形から中身への入れ替え |
| すべり（slide） | 方向を持って出る、消える | 知らせが横から入る、選択肢の一覧が開く |
| 拡大・縮小（scale） | 強調して出る、縮んで消える | ダイアログ、案内の吹き出しが出る（95% → 100%） |
| 色（color） | 状態が変わった、選んだ | 小札（lozenge）の状態が変わる |

### 道具

| 道具 | 使い方 |
|---|---|
| Figma | 簡単な流れと、基本の試作（画面の移り変わり）に使う。Atlassian の部品は、Figma ではまだ動きを持たない。Figma は動きの変数（motion variables）にもまだ対応していない |
| AI の試作の道具 | 部品の動きの見本、込み入った動き、何段もある操作、性能の確認、独自の動きを試すのに使う |

試験用の値（north-star tokens）は、作業の参考にしてよい。これは正式なトークンではなく、探っている途中の指針だ。——Convention

## 媒体ごとの違い

### Web・Wiki

[Motion](/design/foundations/motion/) の「Web・Wiki」に従う。マウスを重ねたときの色の変化だけなら、上の「操作の反応」の組み立てでよい。——Draft

### スライド

Figma の試作の移り変わりを使うときも、「出る場所と消える場所をそろえる」と「性質は1つか2つまで」を守る。——Draft

### 印刷する文書

使わない。

## 値

時間と加速の曲線の値は [Motion](/design/foundations/motion/) の「値」にある。変わり方の型（keyframe）は tokens.css にある。変数の値は `@keyframes` の名前で、`animation` に時間と曲線と組にして書く。明るいときとダークで同じ値。Atlassian の名前は、`--motion-keyframe-fade-in` → `motion.keyframe.fade.in` のように読み替える。

```css
animation: var(--motion-keyframe-fade-in) var(--motion-duration-short) var(--motion-easing-out-practical);
```

| 名前 | 変わり方（`@keyframes` の名前：中身） | 使う場面 |
|---|---|---|
| `--motion-keyframe-fade-in` | `FadeIn0to100`：`opacity` `0` → `1` | 要素が出る（吹き出し）。マウスを重ねたときに出す |
| `--motion-keyframe-fade-out` | `FadeOut100to0`：`opacity` `1` → `0` | 要素が消える（閉じた知らせ）。マウスを離したときに消す |
| `--motion-keyframe-grid-column-in` | `GridColumnIn80to100`：`grid-template-columns` `minmax(0, 0.8fr)` → `minmax(0, 1fr)` | — |
| `--motion-keyframe-grid-column-out` | `GridColumnOut100to0`：`grid-template-columns` `minmax(0, 1fr)` → `minmax(0, 0fr)` | — |
| `--motion-keyframe-scale-in-medium` | `ScaleIn80to100`：`transform` `scale(0.8)` → `scale(1)` | AI の要素が出る（[Rovo UI の Motion](/design/rovo-ui/motion/)） |
| `--motion-keyframe-scale-in-small` | `ScaleIn95to100`：`transform` `scale(0.95)` → `scale(1)` | ダイアログ、案内の吹き出しが出る |
| `--motion-keyframe-scale-out-medium` | `ScaleOut100to80`：`transform` `scale(1)` → `scale(0.8)` | 同じものが消える |
| `--motion-keyframe-scale-out-small` | `ScaleOut100to95`：`transform` `scale(1)` → `scale(0.95)` | 同じものが消える |
| `--motion-keyframe-slide-in-bottom-short` | `SlideInBottom8px`：`transform` `translateY(-8px)` → `translateY(0px)` | — |
| `--motion-keyframe-slide-in-left-half` | `SlideIn50PercentLeft`：`transform` `translateX(-50%)` → `translateX(0px)` | — |
| `--motion-keyframe-slide-in-left-short` | `SlideInLeft8px`：`transform` `translateX(8px)` → `translateX(0px)` | — |
| `--motion-keyframe-slide-in-right-short` | `SlideInRight8px`：`transform` `translateX(-8px)` → `translateX(0px)` | — |
| `--motion-keyframe-slide-in-top-short` | `SlideInTop8px`：`transform` `translateY(8px)` → `translateY(0px)` | — |
| `--motion-keyframe-slide-out-bottom-short` | `SlideOutBottom4px`：`transform` `translateY(0px)` → `translateY(-4px)` | — |
| `--motion-keyframe-slide-out-left-half` | `SlideOut15PercentLeft`：`transform` `translateX(0px)` → `translateX(-15%)` | — |
| `--motion-keyframe-slide-out-left-short` | `SlideOutLeft4px`：`transform` `translateX(0px)` → `translateX(4px)` | — |
| `--motion-keyframe-slide-out-right-short` | `SlideOutRight4px`：`transform` `translateX(0px)` → `translateX(-4px)` | — |
| `--motion-keyframe-slide-out-top-short` | `SlideOutTop4px`：`transform` `translateY(0px)` → `translateY(4px)` | — |

tokens.css には、どの名前からも指されていない `@keyframes` も 14 個ある（`SlideInBottom2px`、`SlideOutBottom2px`、`SlideOutLeft8px`、`SlideOutRight8px`、`SlideOut100PercentLeft`、`SlideIn100PercentLeft`、`SlideOut100PercentRight`、`SlideIn100PercentRight`、`SlideIn100PercentTop`、`SlideOut100PercentTop`、`SlideIn100PercentBottom`、`SlideOut100PercentBottom`、`ScaleXIn80to100`、`ScaleXOut100to0`）。Atlassian の `atlassian-motion.js` に定義だけがあるもので、同じにするため置いている。

## 根拠と出典

- [Atlassian Design System — Applying motion](https://atlassian.design/foundations/motion/applying-motion)：意味のトークンの一覧、組み立て方（操作の反応、移り変わり）、時間と曲線の選び方、出ると消えるの組み合わせ、性質の組み合わせ、`transform` と `opacity`、道具
- [@atlaskit/tokens 20.15.0](https://www.npmjs.com/package/@atlaskit/tokens)（Apache-2.0）：変わり方の型の名前（`dist/esm/artifacts/themes/atlassian-motion.js` の `--ds-keyframe-*` と `@keyframes`）

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Applying motion をトレースした。[Motion](/design/foundations/motion/) にあった当て方と組み立て方をここへ移し、操作の反応の組み立て、移り変わりの時間と曲線の選び方、道具を足した |
| 2026-12-03 | 変わり方の型（keyframe）18個と `@keyframes` 32個を tokens.css に足し、「値」の表を tokens.css の名前に合わせて広げた |
