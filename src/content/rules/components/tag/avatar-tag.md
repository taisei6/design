---
title: Avatar tag
nav: Avatar tag
lead: 人、AI のエージェント、チーム、プロジェクト、スペースに付ける、アバター付きの札。
order: 304.1
group: Labels/Tag
updated: 2026-12-03
---

## よい使い方

アバター付きの札（Avatar tag）は、人、AI のエージェント、チーム、プロジェクト、スペースに付ける札。一目で見分けやすくし、その先へ移れるようにする。それ以外のものには [Tag](/design/components/tag/) を使う。押せない札、リンク、外せる札のどれにもできる。

### 種類を正しく選ぶ

Avatar tag は、人、エージェント、チーム、プロジェクト、スペースのためだけのもの。人とそれ以外は形で分かれ、人の札は丸い。文書の分類のような一般のものには使わない。種類を正しく選び、決まった見た目になるようにする。——Convention

### 数を控える

Avatar tag は目のうるささを増やす。ほかのラベルといっしょに並ぶと特にそうなる。数を控える。——Convention

### 利用者が書く文の中には置かない

Avatar tag は、ものに印を付けるためのもの。エディタの長い文やプロンプトのような、利用者が書く文の中で、言葉の代わりに使わない。——Convention

## 詳細

### 種類は3つ

| 種類 | 表すもの | アバターと札の形 |
|---|---|---|
| 人（user、既定） | 一人ひとりの利用者 | 丸いアバター、両端の丸い札 |
| エージェント（agent） | Rovo のような AI のエージェント | 六角形のアバター。人やチームと見分けられる |
| そのほか（other） | チーム、プロジェクト、スペース | 四角いアバター、角の丸い四角の札（ふつうの tag に近い形） |

アバターの形の決まりは [Avatar](/design/components/avatar/) と同じ。——Convention

### 部位

| 部位 | 内容 |
|---|---|
| 名前 | 人、エージェント、チーム、スペース、プロジェクトの名前 |
| アバター | 実体を表す画像。種類で形が変わる |
| 閉じるボタン（任意） | 押すと札を外せる |
| 確認済みの印（任意） | 確認されたチームを示す |

確認済みの印（verified）は、確認されたチーム（そのほかの種類）だけに付ける。ほかの Avatar tag には付けない。——Convention

### 押し方の種類

| 種類 | 内容 |
|---|---|
| 外せる（既定） | 閉じるボタンで外せる。外させたくないときは、外せない設定にする |
| リンク | 押すと、その人やチームの詳しい情報へ移る |

押せない札にもできる。——Convention

### 並べ方

Avatar tag は [Tag group](/design/components/tag-group/) の中に並べ、並びとそろえを群に任せる。——Convention

### 言葉の書き方

名前が最大の幅を超えたら、末尾を「…」で切る。ポインタを重ねるとツールチップ（[Tooltip](/design/components/tooltip/)）で全文が出るようにする。——Convention

### 関係する部品

- 説明のためのメタデータや情報は [Tag](/design/components/tag/)。——Convention
- 状態や大事な属性は [Lozenge](/design/components/lozenge/)。——Convention
- 件数や点数は [Badge](/design/components/badge/)。——Convention

## 媒体ごとの違い

### Web・Wiki

いまの媒体では使わない。人やチームを札で示す場面ができたら、この決まりに従う。——Draft

### スライド

使わない。

### 印刷する文書

使わない。

## 値

| 項目 | 値 | 補足 |
|---|---|---|
| 高さ | 20px | |
| 縁 | 1px `--color-border-accent-gray-subtle` | Atlassian の `color.border.accent.gray.subtle` |
| 地 | 透明 | |
| 文字 | `--color-text`、小さな本文（12 / 16） | |
| 角の丸み（人） | `--radius-full` | 両端の丸い札 |
| 角の丸み（エージェント、そのほか） | 4px（`--radius-4`） | |
| 最大の幅 | 180px（11.25rem） | |
| 確認済みの印の色 | `--color-icon-accent-blue` | |
| 重ねたとき | `--color-background-neutral-subtle-hovered` | 押せるときだけ |
| 押したとき | `--color-background-neutral-subtle-pressed` | 押せるときだけ |
| フォーカスの枠 | 2px `--color-border-focused` | |

## 根拠と出典

- [Atlassian Design System — Avatar tag（Usage）](https://atlassian.design/components/tag/avatar-tag/usage)：役割、種類、部位、確認済みの印、種類を正しく選ぶ、数を控える、文の中に置かない、言葉、関係する部品
- [Atlassian Design System — Avatar tag（Examples）](https://atlassian.design/components/tag/avatar-tag/examples)：人・チーム・エージェントの形、リンク、既定で外せること、確認済みの印、最大の幅
- [@atlaskit/tag 17.1.5](https://unpkg.com/@atlaskit/tag@17.1.5/dist/es2019/tag-new/avatar-tag.js)：形、縁、地、文字、最大の幅、確認済みの印の色、重ねたとき・押したときの地（`tag-new/avatar-tag.js`）

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Avatar tag をトレースした。Tag のページにあった決まりを移した |
