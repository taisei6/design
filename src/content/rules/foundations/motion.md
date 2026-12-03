---
group: Motion
title: Motion
nav: Overview
lead: 何が変わったか、なぜ変わったか、次に何をするかを伝えるための動き。飾りには使わない。
order: 8
updated: 2026-12-03
---

Atlassian の動きの仕組みは、まだ試験公開（Early Access）の段階にある。一部の部品にだけ入っていて、機能の切り替え（feature flag）の後ろに置かれている。トークンはこれから増え、値は変わることがある。

動きの決まりは、このページ（考え方、3つの要素、トークンの仕組み、よい使い方）と、[Applying motion](/design/foundations/motion/applying-motion/)（部品への当て方と、動きの組み立て方）の2つに分けて書く。

## よい使い方

動きは、意図して使うと「何が変わったか、なぜ変わったか、次に何をするか」を伝える。意図なく使うと、待ち時間と気の散る原因になる。だから、動きを足す前に必要かを問い、足すなら短く、1つに絞る。

### 部品は分かりやすさのため、表情は節目のため

動きの使い方は、置く場所で分ける。ふだんの部品の動きは、分かりやすさのために使う。ブランドを見せる体験（はじめての案内など）では、もっと表情のある動きを使ってよい。——Convention

### 消したら何かが失われるときだけ動かす

動きは説明のためのもので、飾りではない。新しく出た要素に目を向けさせる、操作の結果を返す、はじめての案内や読み込み中などの大事な場面を印象づける。この3つのどれかに使う。足す前に「この動きを消したら、見る人は情報や文脈を失うか」を問う。失わないなら、足さない。——Convention

### 部品の働きに合わせる

ふだんの部品の動きは速く控えめにし、状態が変わったことを支えるだけにする。注意を取り合わないようにするためだ。結果を返す動き（うまくいった、失敗した）は、伝わるように少しだけ表情を付ける。——Convention

### 待たせない

次の操作を止める動きを使わない。意味を加えずに待たせる動きは消す。動きを入れたまま一連の流れを通しで操作し、作業の邪魔になる動きは短くするか消す。——Convention

### よく見る動きほど短く、控えめにする

1日に何十回も起きる動き（マウスを重ねる、ボタンを押す、一覧の項目）は 150ms 未満にし、ほとんど目立たなくする。1回の利用で1度しか見ない動き（はじめての案内、節目のお祝い）なら、表情を付けてよい。——Convention

### 小さいものは速く、大きいものはゆっくり

小さな要素（マウスを重ねたときの変化など）は速く控えめにする。大きな要素（横から出る面、ダイアログなど）は、少し長い時間と表情を許す。大きな要素は、時間が短すぎると釣り合わない。——Convention

### 主役の動きは1つ

いくつもの要素を同時に別々に動かさない。注意が割れ、画面がせわしなく、作業も遅く感じる。1つの動きを主役にし、ほかは添えるだけにする。——Convention

### 出るより消えるほうを速くする

消える動きは、出る動きより短く、速く、控えめにする。閉じた要素が作業の邪魔をしないようにするためだ。動きは操作と同時に始め、遅れを感じさせない。画面を遅く感じさせるだけで理解を助けない動きは、短くするか消す。——Convention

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

時間は、動きの始まりから終わりまでの長さだ。——Convention

| 種類 | 時間 | 使う場面 |
|---|---|---|
| 操作の反応（interaction） | 50〜150ms | マウスを重ねる、押す。すぐ反応したと感じさせる（例：一覧の項目にマウスを重ねる、50ms） |
| 移り変わり（transition） | 150〜400ms | 要素が出る、消える、動く（ダイアログ、横から出る面など）。どこへ動いたかを目で追えるようにする（例：選択肢の一覧が出る、150ms。ダイアログが出る、250ms） |

大きな要素ほど、釣り合うように長い時間にする。時間の選び方は [Applying motion](/design/foundations/motion/applying-motion/) に書く。——Convention

### 加速の曲線

加速の曲線は、動きの速まり方と遅まり方を決め、移り変わりの感じを決める。——Convention

| 名前 | 動き方 | 合う場面 |
|---|---|---|
| ease-out bold | すばやく来て、減速して止まる | 横から出る面（Panel）、知らせ（Flag）が出るとき |
| ease-in-out bold | 静かに始まり、やわらかく止まる | ダイアログの拡大、位置の移動 |
| ease-in practical | ゆっくり始まり、加速して去る | 消えるとき。要素がすぐ道を空ける |
| ease-out practical | さりげない、ふだん使いの出方 | 小さな浮き出し（popup）、マウスを重ねたときの地の変化 |

### 変わる性質

性質は、時間とともに変わる見た目の要素だ。時間と曲線と合わせて、画面の上での動き方を決める。——Convention

| 性質 | 変わるもの |
|---|---|
| 拡大・縮小（scale） | 大きさが大きくなる、小さくなる |
| 薄れ（fade） | 不透明度 |
| すべり（slide） | 横（X）か縦（Y）の位置 |
| 色（color） | 地や線の色 |

部品ごとの性質の選び方と組み合わせ方は、[Applying motion](/design/foundations/motion/applying-motion/) に書く。

### 意味のトークンを先に使う

意味のトークン（semantic token）は、場面、動きの種類、速さをまとめて名前にしたものだ。たとえば `motion.popup.enter` は、時間、曲線、性質の3つをまとめて持つ。生の時間や曲線ではなく、意図でトークンを選べる。だから、まず意味のトークンを使い、合うものがないときだけ、基本のトークン（時間と曲線）で組み立てる。——Convention

意味のトークンは、いま一部の部品の分だけがある。Atlassian は、これからすべての部品に広げるとしている。一覧と組み立て方は [Applying motion](/design/foundations/motion/applying-motion/) に書く。

### 4つの見方で、動きが要るかを決める

トークンを選ぶ前に、次の4つの見方で動きを確かめる。動きが要るか、どのくらいがよいか、何に気をつけるかが決まる。——Convention

| 見方 | 確かめること | このページの決まり |
|---|---|---|
| 1つの要素 | 部品の働きと大きさに合っているか | 部品の働きに合わせる、小さいものは速く大きいものはゆっくり |
| 体験の全体 | 流れの中で文脈を保ち、作業を止めないか | 消したら何かが失われるときだけ、待たせない、よく見る動きほど短く、主役は1つ、消えるほうを速く |
| アクセシビリティ | 動きを減らす設定を守り、動きなしで使えるか | 動きを減らす設定を守る |
| 表情 | 節目で、意図を持って表情を出しているか | 表情のある動きは節目だけ |

### 表情のある動きは節目だけ

動きは、温かく、自信があり、目的のあるものにする。チームで働く勢いを映しても、気を散らさないようにする。はじめての案内や、作業を終えたときのお祝いなど、大事な場面にだけ表情のある動きを使う。ふだんの画面の動きは手短にし、個性は派手さではなく、控えめさと丁寧さで出す。——Convention

## 媒体ごとの違い

### Web・Wiki

動きはほとんど使わない。使うのは、リンクやボタンにマウスを重ねたときの色の変化くらいにし、`xxshort` か `short` の時間と ease-out practical の曲線にする。`@media (prefers-reduced-motion: reduce)` のときは、動きを切る。——Draft

### スライド

画面の切り替えや、要素を順に出す動きは、説明の順番を示す必要があるときだけ使う。「消したら何かが失われるか」で判断する。1枚の中で同時に動かすのは1つにする。——Draft

### 印刷する文書

使わない。

## 値

時間と加速の曲線は tokens.css にある。明るいときとダークで同じ値。変わり方の型（keyframe）は [Applying motion](/design/foundations/motion/applying-motion/) に書く。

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

## 根拠と出典

- [Atlassian Design System — Motion](https://atlassian.design/foundations/motion)：試験公開、4つの原則、時間・曲線・性質、意味のトークンの仕組み、4つの見方とよい使い方、動きを減らす設定、表情
- [Atlassian Design System — Applying motion](https://atlassian.design/foundations/motion/applying-motion)：時間の使う場面（値の表）
- [@atlaskit/tokens 20.15.0](https://www.npmjs.com/package/@atlaskit/tokens)（Apache-2.0）：時間と曲線の値（`dist/esm/artifacts/themes/atlassian-motion.js`）
- [WCAG 2.2 — 2.3.1 Three Flashes or Below Threshold、2.3.3 Animation from Interactions](https://www.w3.org/TR/WCAG22/)：点滅を避ける、操作で起きる動きを切れるようにする

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-02 | 初版。Atlassian の Motion と Applying motion をトレースした |
| 2026-12-03 | Atlassian と照合し、部品と節目の使い分け、部品の働きに合わせること、4つの見方、意味のトークンを先に使うことを足した。当て方と組み立て方（意味のトークンの一覧、出る・消えるの組み合わせ、性質の組み合わせ、変わり方の型）を [Applying motion](/design/foundations/motion/applying-motion/) に移した |
