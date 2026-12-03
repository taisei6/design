---
title: Breadcrumbs
nav: Breadcrumbs
lead: サイトの階層の中で、いまのページがどこにあるかを、上の段から順に示す。
order: 701
group: Navigation
updated: 2026-12-03
---

## よい使い方

パンくず（breadcrumbs）は、現在地を知るための補助の道具である。主なナビ（左ナビなど）の代わりにはしない。主なナビに足して使う。

### 外から直接来る人が多いページに置く

検索やリンクから、途中のページにいきなり着く人のために置く。階層の深い大きなサイトほど役に立つ。——Convention

### 上の段から順に、1段ずつ並べる

いちばん上の段（サイトの入口）から、いまのページへ向かって並べる。各項目はその段のページへのリンクにする。——Convention

### ページの左上、題名の上に置く

題名のすぐ上の左端に置く。ページの中で目立ちすぎないようにする。——Convention

### アプリでは、いちばん上の段を省いてよい

アプリの画面で左ナビが開いているときは、いちばん上の段は出さない。左ナビを閉じたときだけ出す。——Convention

アプリでは、ナビの状態に合わせて、パンくずを出す・隠す・自動でまとめる、を切り替えてよい。——Convention

## 詳細

### 部分

| 部分 | 役割 |
|---|---|
| 項目の名前 | 1つの段（区分やページ）の名前。ふつうはリンク |
| 区切り | 項目の間に置く印。ふつうは「/」。項目と同じ書体で書く |
| アイコンかアバター（任意） | 項目の名前の前か後ろに付ける |

### 長いときは、まん中を「…」にまとめる

項目が 8 を超えたら、最初と最後だけを残し、間を「…」にまとめる。「…」を押すと全部が出る。まとめたときに残す項目は、最初と最後の2つだけにするのがよい。広げたあとで幅が足りなければ、次の行に折り返す。——Convention

まとめ始める数と、「…」の前後に残す数は変えられる。いまどこにいるかを知るのに、階層をもっと見せる必要があるときだけ増やす。画面を散らかさないため、ふつうは最初と最後だけにする。——Convention

### 1つの項目が長すぎるときは切る

項目の名前に幅の上限を決めたときは、はみ出た部分を切り、マウスを重ねると全部の名前をツールチップ（tooltip）で見せる。——Convention

### 新しい形（Beta）

Atlassian は、見た目を改めた新しい形を Beta として出している（機能フラグの裏にある）。次の決まりが加わる。——Convention

- いまのページの項目は、ページの題名にない情報（Jira の作業項目のキーなど）を足すときに入れる。この項目には、マウスを重ねるとリンクを写すボタンが出る。だから正しい住所を持たせる。
- 項目の前に、アイコン、ロゴ、タイル（[Tile](/design/components/tile/)）を置いてよい。
- 横のパネルのように込み合う場所では、小さい版を使う。
- 幅に収まらないときは、まん中の項目をあふれたメニューにまとめる。「…」を押すと出る。
- 読み込みの間は、パンくずの骨組み（[Skeleton](/design/components/skeleton/)）を出し、読み込めたら本物に替える。

### 関係する部品

出来事、動作、次の一歩を示すときは、パンくずではなく [Button](/design/components/button/) を使う。——Convention

### アクセシビリティ

- 区切りは、まわりの文字と同じコントラストにする。——Convention
- 区切りの記号は、スクリーンリーダーに読ませない。——Convention
- 「…」にまとめた部分は、支援技術には1つの項目として伝える。既定の名前は「Show more breadcrumbs」。——Convention
- 主なナビとして使わないパンくず（検索結果の一覧の中など）は、ナビの区画（navigation landmark）にしない。支援技術の利用者にとって雑音になるため。——Convention
- 各項目の名前は、そのページや区分の題名と同じ言葉にする。——Convention
- いまのページの項目には「現在のページ」（`aria-current="page"`）の印を付ける。——Convention

### 見た目

項目の文字は `--color-text-subtlest`、いまのページは `--color-text`。マウスを重ねると下線が出る。区切りは「/」で、左右に 8px ずつ空ける。文字は 14px/20px（小さい版は 12px/16px）。——Convention

## 媒体ごとの違い

### このルールブック（Astro）

題名の帯（`src/components/Band.astro`）の、題名の上に置いている。——Draft

- 中身は「章の英語の名前 / まとまりの名前」（例：Components / Navigation）。いまのページの名前は入れず、すぐ下の題名で示す。
- 章とまとまりには自分のページがないので、項目はリンクにしていない。ただの文字（`<p>`）で、ナビの区画にもしていない。
- 区切りは「/」で、スクリーンリーダーには読ませない（`aria-hidden`）。左右の間は 8px。
- 文字は 14/20、色は `--color-text-subtlest`（2026-12-03 に Atlassian の値に合わせた）。

Atlassian と違う点：項目がリンクでない、いまのページが入らない。章やまとまりのページを作ったら、項目をリンクにし、Atlassian の形に合わせる。——Draft

### Wiki（Quartz）

Quartz のパンくずを使い、見た目を `quartz/styles/custom.scss` でルールブックにそろえている。——Draft

- 中身は「Home / フォルダ / … / いまのページ」。すべての項目がリンクで、全体がナビの区画（`<nav>`）になっている。Atlassian の形に近い。
- 区切りは Quartz の「❯」を隠し、CSS で「/」を出している。左右の間は 8px。
- 文字は 14/20、色は `--color-text-subtlest`。マウスを重ねると下線が出る（色は変えない）。Atlassian と同じ合図。
- いまのページの項目は押せない（`pointer-events: none`）。

Atlassian とほぼ同じ形になった。——Draft

### スライド

使わない。スライドの小見出し（例：POCORHYTHM / ISSUES）は「/」で区切るが、押せるリンクではないので、パンくずの決まりは当てない。——Draft

### 印刷する文書

使わない。

## 値

| 名前 | 値 | 補足 |
|---|---|---|
| `--color-text-subtlest` | `#505258` | 項目と区切り |
| `--color-text` | `#292A2E` | いまのページの項目 |
| 文字 | Atlassian `font.body`：400 14px/20px（小さい版 `font.body.small`：400 12px/16px。tokens.css の `--font-body-small`） | `font.body` は tokens.css にまだない。いまは `--font-caption`（13px）で代えている |
| 区切りの左右 | 8px（`--space-2`） | 区切りは「/」 |
| まとめる数 | 8 | これを超えたら「…」にまとめる |

## 根拠と出典

- [Atlassian Design System — Breadcrumbs（Usage）](https://atlassian.design/components/breadcrumbs/usage)：部分、置く場所、アクセシビリティ
- [Atlassian Design System — Breadcrumbs（Examples）](https://atlassian.design/components/breadcrumbs/examples)：8 を超えたらまとめる、まとめる数を変える、切り詰め
- [Atlassian Design System — Breadcrumbs（新しい形の Examples）](https://atlassian.design/components/breadcrumbs/breadcrumbs/examples)：いまのページの項目、項目の前の要素、小さい版、あふれたメニュー、骨組み
- Atlassian の `@atlaskit/breadcrumbs` 17.8.9：色、区切りの間、文字の大きさ

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-02 | 初版。Atlassian の Breadcrumbs をトレースした。ルールブックと Wiki の今の形との違いを書いた |
| 2026-12-03 | Wiki の節を、Atlassian に合わせた Wiki の今の値（_wiki 8838820）に書き直した |
| 2026-12-03 | Atlassian と照合し、ナビの状態に合わせた切り替え、アバター、まとめる数の変え方、新しい形（Beta）の決まり、Button との使い分けを足した |
| 2026-12-03 | このルールブックの節を、atlassian.design に合わせた今の寸法に書き直した |
| 2026-12-03 | Web の地を灰（`#EEEEEE`）にしたのに合わせ、値の表の明るいときの値を tokens.css の新しい値にした（[Color](/design/foundations/color/) の「Web の地は明るい灰」） |
