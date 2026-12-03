---
title: Progress indicator
nav: Progress indicator
lead: いくつかの段階のうち、いまどこにいるかを点の並びで示す。
order: 901
group: Status indicators
updated: 2026-12-02
---

## よい使い方

段階の点（progress indicator）は、作業の段階を1つずつ進むときに、いまどこまで来たかを示す部品。ふつうは、横に送る表示（carousel）などと組にして使う。

### 段階は7つまで

作業は短くまとめる。段階は多くても7つまでにして、使う人を圧倒しない。——Convention

### 何の段階かを名前で伝える

読み上げ用に、この点の並びが何を表すかを名前で示す（例：「アカウントの設定」）。読み上げでは、名前のあとに何番目かが続く。——Convention

## 詳細

### 部分は2つ

| 部分 | 役割 |
|---|---|
| いまの段階（current progress） | いまいる段階を示す点 |
| 段階（steps） | すべての段階を示す点の並び |

### 見た目は4種類

| 種類 | 使う場面 |
|---|---|
| ふつう（default） | ほとんどの場面 |
| 主（primary） | 主の色で示したいとき |
| 助け（help） | 新しい機能を紹介するダイアログなど、助けを示す場面 |
| 反転（inverted） | 濃い地の上で、はっきり見せたいとき |

### 大きさは2段、間は3段

点の大きさは、控えめに見せるか目立たせるかで選ぶ。点の間は、使える広さで選ぶ。——Convention

| 間 | ふつうの点（8px） | 大きい点（12px） |
|---|---|---|
| 広い（comfortable、既定） | 8px | 12px |
| ふつう（cozy） | 6px | 8px |
| 狭い（compact） | 4px | 6px |

### 押せるようにするときは、矢印キーでも動けるようにする

点を押して段階に移れるようにするときは、点にフォーカスが来たら、左右の矢印キーで段階を移れるようにする。点が切り替える中身（tab panel）と、読み上げの上でも結び付ける。——Convention

### ほかの部品との使い分け

| したいこと | 使う部品 |
|---|---|
| 何画面にもまたがる作業の段階を、名前付きで見せる | [Progress tracker](../progress-tracker/) |
| 何ページもある中身を行き来する | ページ送り（pagination） |

## 媒体ごとの違い

### Web・Wiki

いまの媒体では使わない。アプリを作るときに従う。

### スライド

使わない。

### 印刷する文書

使わない。

## 値

| 部分 | トークン | 値（明るい / ダーク） | 補足 |
|---|---|---|---|
| いまの点（ふつう） | `--color-icon` | `#292A2E` / `#CECFD2` | Atlassian の `color.icon` |
| いまの点（主） | `--color-icon-brand` | `#EF5600` / `#669DF1` | Atlassian の `color.icon.brand` |
| いまの点（助け） | `--color-icon-discovery` | `#AF59E1` / `#BF63F3` | |
| いまの点（反転） | `--color-icon-inverse` | `#FFFFFF` / `#1F1F21` | Atlassian の `color.icon.inverse` |
| ほかの点の地 | `--elevation-surface` | `#EEEEEE` / `#1F1F21` | 反転のときは透明 |
| ほかの点の縁 | `--color-border-bold` | `#7D818A` / `#7E8188` | 1px。反転のときは `--color-border-inverse`（`#FFFFFF` / `#18191A`） |
| 点の形 | `--radius-full` | 丸 | |

## 根拠と出典

- [Atlassian Design System — Progress indicator（Usage）](https://atlassian.design/components/progress-indicator/usage)：使う場面、部分、名前、矢印キー、段階の数
- [Atlassian Design System — Progress indicator（Examples）](https://atlassian.design/components/progress-indicator/examples)：見た目の種類、大きさ、間
- Atlassian の `@atlaskit/progress-indicator` 13.4.6（`progress-dots.js`、`presentational-indicator.js`）：点の大きさ、間、色
- `@atlaskit/tokens` 20.15.0（`atlassian-light.js`、`atlassian-dark.js`）：色の値

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-02 | 初版。Atlassian の Progress indicator をトレースした |
| 2026-12-03 | Web の地を灰（`#EEEEEE`）にしたのに合わせ、値の表の明るいときの値を tokens.css の新しい値にした（[Color](/design/foundations/color/) の「Web の地は明るい灰」） |
