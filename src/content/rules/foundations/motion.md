---
title: Motion
nav: Motion
lead: 何が変わったか、なぜ変わったか、次に何をするかを伝えるための動き。飾りには使わない。
order: 8
updated: 2026-12-02
---

Atlassian の動きの仕組みは、まだ試験公開（Early Access）の段階にある。一部の部品にだけ入っていて、トークンはこれから増える。値は変わることがある。

## よい使い方

動きは、意図して使うと「何が変わったか、なぜ変わったか、次に何をするか」を伝える。意図なく使うと、待ち時間と気の散る原因になる。だから、動きを足す前に必要かを問い、足すなら短く、1つに絞る。

### 消したら何かが失われるときだけ動かす

動きは説明のためのもので、飾りではない。新しく出た要素に目を向けさせる、操作の結果を返す、はじめての案内などの大事な場面を印象づける。この3つのどれかに使う。足す前に「この動きを消したら、見る人は情報や文脈を失うか」を問う。失わないなら、足さない。——Convention

### 待たせない

次の操作を止める動きを使わない。意味を加えずに待たせる動きは消す。動きを入れたまま一連の流れを通しで操作し、作業の邪魔になる動きは短くするか消す。——Convention

### よく見る動きほど短く、控えめにする

1日に何十回も起きる動き（マウスを重ねる、ボタンを押す、一覧の項目）は 150ms 未満にし、ほとんど目立たなくする。1回の利用で1度しか見ない動き（はじめての案内、節目のお祝い）なら、表情を付けてよい。——Convention

### 小さいものは速く、大きいものはゆっくり

小さな要素（マウスを重ねたときの変化など）は速く控えめにする。大きな要素（横から出る面、ダイアログなど）は、少し長い時間と表情を許す。大きな要素は、時間が短すぎると釣り合わない。——Convention

### 主役の動きは1つ

いくつもの要素を同時に別々に動かさない。注意が割れ、画面がせわしなく、作業も遅く感じる。1つの動きを主役にし、ほかは添えるだけにする。——Convention

### 出るより消えるほうを速くする

消える動きは、出る動きより短く、速く、控えめにする。閉じた要素が作業の邪魔をしないようにするためだ。動きは操作と同時に始め、遅れを感じさせない。——Convention

### 動きを減らす設定を守る

端末で「動きを減らす」を選んだ人には、動きを切り、すぐに切り替える。点滅、速い揺れ、画面の広い範囲を横切る動きは、設定にかかわらず使わない。すべての動きを切っても、全部の操作ができることを確かめる。——Standard

## 詳細

### 4つの原則

| 原則 | 意味 |
|---|---|
| 人らしい（Human） | 機械的でなく、さりげなく、リズムがあり、自然に感じる動き |
| わかりやすい（Clarity） | 飾りではなく、理解を助ける層。一貫して使い、注意を導く |
| 誰でも使える（Accessible） | 理解を助け、心地よさを損なわない。動きを減らす設定を守る |
| 速い（Performant） | 速さと勢いを感じさせ、作業を遅らせない |

——Convention

### 動きは3つの要素でできている

どの動きも、時間（duration）、加速の曲線（easing）、変わる性質（property）の3つで決まる。——Convention

### 時間

| 種類 | 時間 | 使う場面 |
|---|---|---|
| 操作の反応（interaction） | 50〜150ms | マウスを重ねる、押す。すぐ反応したと感じさせる |
| 移り変わり（transition） | 150〜400ms | 要素が出る、消える、動く。どこへ動いたかを目で追えるようにする |

時間は、どれくらい頻繁に起きるかと、要素の見た目の重さに合わせて選ぶ。——Convention

### 加速の曲線

| 名前 | 動き方 | 合う場面 |
|---|---|---|
| ease-out bold | すばやく来て、減速して止まる | 横から出る面、知らせ（flag）が出るとき |
| ease-in-out bold | 静かに始まり、やわらかく止まる | ダイアログの拡大、位置の移動 |
| ease-in practical | ゆっくり始まり、加速して去る | 消えるとき |
| ease-out practical | さりげない、ふだん使いの出方 | 小さな浮き出し（popup）、マウスを重ねたときの地の変化 |

出る要素は減速して入る（ease-out）。消える要素は加速して去る（ease-in）。その場で大きさや位置が変わる要素は ease-in-out にする。操作の反応のように短い動きでは、ease-out practical を使う。bold の曲線ほど劇的でなく、自然に減速する。——Convention

### 変わる性質

| 性質 | 意味 | 例 |
|---|---|---|
| 色（color） | 状態が変わった、選んだ | マウスを重ねたときの地、選択中の印 |
| 薄れ（fade） | 場所を動かさずに出る、消える | 吹き出し（tooltip）、読み込み中の仮の形から中身への入れ替え |
| すべり（slide） | 方向を持って出る、消える | 知らせが横から入る、選択肢の一覧が開く |
| 拡大・縮小（scale） | 強調して出る、縮んで消える | ダイアログ（95% → 100%） |

操作の反応には、いちばん単純な性質を使う。ふつうは色だ。単純なほど速く感じる。——Convention

### 性質は1つか2つまで

1つの動きで変える性質は、1つか2つにする。方向のある出入りは、薄れとすべりを組にすると、どこから来たかがわかる。3つ以上を同時に動かすと、ごちゃごちゃする。——Convention

### 位置を変えず、形の変換と透明度を動かす

動かすのは `transform` と `opacity` にする。`width`、`height`、`top` は動かさない。毎回の描き直しで配置の計算が起き、古い端末で動きがかくつく。——Convention

### 出る場所と消える場所

要素は、それが属する場所から出し、そこへ消す。選択肢の一覧は、開くボタンから開く。閉じた面は、来た方向へ消す。関係のない場所から出たり消えたりすると、どこから来たかがわからなくなる。——Convention

同じ役割の部品は、同じ出方と消え方にする。役割が同じなのに動きが違うと、使う人は部品ごとに覚え直すことになる。——Convention

### 出るときと消えるときの組み合わせ

出る動きは注意を引くので、ease-out bold と、目で追える長さにする。消える動きは目立たせず、ease-in practical にし、出るときより 50〜100ms 短くする。——Convention

| 部品 | 出る | 消える | 違いの理由 |
|---|---|---|---|
| 選択肢の一覧（Dropdown） | short（150ms）、ease-out bold | xshort（100ms）、ease-in practical | 出るときは選択肢を見せ、消えるときは選んだ後に従う |
| 知らせ（Flag） | long（250ms）、ease-out bold | medium（200ms）、ease-in practical | すぐ出て、残らずに消える |
| ダイアログ（Modal） | long（250ms）、ease-in-out bold | medium（200ms）、ease-in practical | 出るときは文脈を作り、消えるときは使う人が閉じたもの |

### 動きより先に、大事な反応を返す

キーボードのフォーカスの移動と、画面読み上げへの知らせは、動きの始まりで行う。動きが終わってからにすると、支援技術を使う人が取り残される。エラー、確認、フォーカスの枠も、遅らせずに出す。ゆっくり出すと、操作が効いたのかわからなくなる。——Convention

### 表情のある動きは節目だけ

はじめての案内や、作業を終えたときのお祝いなど、大事な場面にだけ表情のある動きを使う。ふだんの画面の動きは手短にし、個性は派手さではなく、控えめさと丁寧さで出す。——Convention

### 意味のトークンから選ぶ

動きは、生の時間や曲線からではなく、意味のトークン（`motion.popup.enter` など）から選ぶ。1つの意味のトークンは、時間・曲線・性質をまとめて持つ。部品が何をしているかを見て、いちばん近い意味のトークンを当てる。合うものがないときだけ、下の「値」の時間と曲線を組み合わせる。——Convention

| 種類 | 意味のトークン | 部品 |
|---|---|---|
| 操作の反応 | `motion.avatar.hovered`、`motion.avatar.pressed` | 顔写真（Avatar） |
| 操作の反応 | `motion.tab` | タブ（Tabs） |
| 移り変わり | `motion.popup.enter.*`、`motion.popup.exit.*`（top、bottom、left、right） | 浮き出し、選択肢の一覧、文中の小さな知らせ |
| 移り変わり | `motion.modal.enter`、`motion.modal.exit`、`motion.blanket.enter`、`motion.blanket.exit` | ダイアログと、その後ろの覆い |
| 移り変わり | `motion.flag.enter`、`motion.flag.exit`、`motion.flag.reposition` | 知らせ |
| 移り変わり | `motion.avatar.enter`、`motion.avatar.exit` | 顔写真の並び（Avatar group） |
| 移り変わり | `motion.tab.indicator.enter.*`、`motion.tab.indicator.exit.*`（left、right） | タブの下線 |
| 移り変わり | `motion.spotlight.enter`、`motion.spotlight.exit` | 案内の吹き出し（Spotlight） |

## 媒体ごとの違い

### Web・Wiki

動きはほとんど使わない。使うのは、リンクやボタンにマウスを重ねたときの色の変化くらいにし、`xxshort` か `short` の時間と ease-out practical の曲線にする。`@media (prefers-reduced-motion: reduce)` のときは、動きを切る。——Draft

### スライド

画面の切り替えや、要素を順に出す動きは、説明の順番を示す必要があるときだけ使う。「消したら何かが失われるか」で判断する。1枚の中で同時に動かすのは1つにする。——Draft

### 印刷する文書

使わない。

## 値

時間と加速の曲線は tokens.css にある。明るいときとダークで同じ値。変わり方の型（keyframe）は tokens.css にまだないので、Atlassian の名前と値を書く。

### 時間

| 名前 | 値 | 使う場面 | Atlassian の名前 |
|---|---|---|---|
| `--motion-duration-instant` | 0ms | すぐに返す反応（フォーカスの枠など） | `motion.duration.instant` |
| `--motion-duration-xxshort` | 50ms | 何度も起きる反応（一覧の項目にマウスを重ねる） | `motion.duration.xxshort` |
| `--motion-duration-xshort` | 100ms | さりげない押した状態、すばやい消え方 | `motion.duration.xshort` |
| `--motion-duration-short` | 150ms | 目立つ反応、小さな要素の出方 | `motion.duration.short` |
| `--motion-duration-medium` | 200ms | 中くらいの消え方（ダイアログ、知らせ） | `motion.duration.medium` |
| `--motion-duration-long` | 250ms | 中くらいの出方（ダイアログ、知らせ） | `motion.duration.long` |
| `--motion-duration-xlong` | 400ms | 大きな移り変わり（ページ全体） | `motion.duration.xlong` |
| `--motion-duration-xxlong` | 600ms | 大きな移り変わり（はじめての案内の手順、画面全体の覆い） | `motion.duration.xxlong` |

### 加速の曲線

| 名前 | 値 | Atlassian の名前 |
|---|---|---|
| `--motion-easing-out-bold` | `cubic-bezier(0, 0.4, 0, 1)` | `motion.easing.out.bold` |
| `--motion-easing-inout-bold` | `cubic-bezier(0.4, 0, 0, 1)` | `motion.easing.inout.bold` |
| `--motion-easing-in-practical` | `cubic-bezier(0.6, 0, 0.8, 0.6)` | `motion.easing.in.practical` |
| `--motion-easing-out-practical` | `cubic-bezier(0.4, 1, 0.6, 1)` | `motion.easing.out.practical` |

### 変わり方の型（keyframe）

| Atlassian の名前 | 値 | 使う場面 |
|---|---|---|
| `motion.keyframe.fade.in` | 不透明度 0 → 100% | 要素が出る（吹き出し） |
| `motion.keyframe.fade.out` | 不透明度 100 → 0% | 要素が消える |
| `motion.keyframe.scale.in.small` | 大きさ 95 → 100% | ダイアログ、案内の吹き出しが出る |
| `motion.keyframe.scale.out.small` | 大きさ 100 → 95% | 同じものが消える |

## 根拠と出典

- [Atlassian Design System — Motion](https://atlassian.design/foundations/motion)：4つの原則、時間・曲線・性質、意味のトークン、よい使い方、動きを減らす設定
- [Atlassian Design System — Applying motion](https://atlassian.design/foundations/motion/applying-motion)：意味のトークンの一覧、時間と曲線の選び方、出ると消えるの組み合わせ、性質の組み合わせ、`transform` と `opacity`
- [@atlaskit/tokens 20.15.0](https://www.npmjs.com/package/@atlaskit/tokens)（Apache-2.0）：時間と曲線の値（`dist/esm/artifacts/themes/atlassian-motion.js`）
- [WCAG 2.2 — 2.3.1 Three Flashes or Below Threshold、2.3.3 Animation from Interactions](https://www.w3.org/TR/WCAG22/)：点滅を避ける、操作で起きる動きを切れるようにする

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-02 | 初版。Atlassian の Motion と Applying motion をトレースした |
