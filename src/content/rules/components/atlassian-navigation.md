---
title: Atlassian navigation
nav: Atlassian navigation
lead: アプリの画面のいちばん上に置く、横に長いナビ。Atlassian では非推奨。
order: 1401
group: Deprecated
updated: 2026-12-03
---

Atlassian では非推奨。代わりは [Navigation system](/design/components/navigation-system/) の上のナビ（top nav items）。新しく作るときは使わない。——Convention

Atlassian はこの部品に使い方（Usage）のページを置いていない。ここには、見本（Examples）と部品の値から読み取れることだけを書く。

## よい使い方

上のナビ（Atlassian navigation）は、アプリの画面のいちばん上に横に置くナビである。アプリの切り替え、アプリのロゴ、主な行き先、作成ボタン、検索、通知、アカウントをまとめる。いまは Navigation system の上のナビがこの役目を継いでいる。

### 2つの側に分けて置く

ナビの帯は、主な側（primary）と、その反対の副の側（secondary）の2つに分かれる。それぞれの側の中に、決まった並びで部品を置く。——Convention

### 入りきらない項目はメニューにまとめる

画面が狭く、主な行き先が並びきらないときは、あふれた項目をドロップダウンのメニュー（[Dropdown menu](/design/components/dropdown-menu/)）にまとめる。——Convention

## 詳細

### 並び

| 側 | 置くもの（この順） |
|---|---|
| 主な側 | アプリの切り替え（app switcher）、アプリのロゴ、主な行き先のボタン（メニューを開くものを含む）、作成ボタン（Create） |
| 副の側 | 検索の欄、通知のボタン、ヘルプのボタン、設定のボタン、アカウントのボタン（またはログインのボタン） |

### 部品

- **主な行き先のボタン**：ナビのいちばん上の段の行き先を置く。ボタンにメニューを付けて、下の行き先を並べてもよい。——Convention
- **アプリのロゴ（app home）**：アプリのロゴのアイコン、アプリの名前、補いの文字（任意）を組にする。場所が足りないときは、名前を隠す。Atlassian のアプリでは、古い product home の代わりにこれを使う。——Convention
- **古いロゴ（product home）**：ロゴとアイコンを別々に受け取る。場所が足りないときは、ロゴからアイコンに替わる。独自のロゴの画像も使える。独自のロゴの最大の幅は、既定で 260px。——Convention
- **作成ボタン**：主な行き先のボタンのすべての後ろに置く、行動を促すボタン。——Convention
- **通知のボタン**：新しい知らせがあることを示す印を付けられる。——Convention
- **アカウントのボタン**：アイコンかアバターを入れる。ログインしていないときは、ログインのボタンを置く。——Convention
- **行き先への移り方**：ナビのボタンは、アプリの経路の仕組み（router）のリンクとして描ける。——Convention

### 読み込み中

- ナビの一部を後から読み込むときは、骨組みのボタン（skeleton button）を置く。中身のない軽いボタンで、読み込んだ後のボタンの代わりに見せる。——Convention
- ナビ全体が遅れるときは、ナビ全体の骨組み（skeleton loader）を出す。待つ時間を短く感じさせる。——Convention

## 媒体ごとの違い

### Web・Wiki

使わない。Atlassian で非推奨のため。このルールブックと Wiki の上のナビは [Navigation system](/design/components/navigation-system/) に従う。——Draft

### スライド

使わない。

### 印刷する文書

使わない。

## 値

部品の値（`@atlaskit/atlassian-navigation` 6.4.17）。tokens.css には置かない（非推奨の部品だけの値）。

| 役割 | 値 | 補足 |
|---|---|---|
| ナビの高さ | 56px | 後継の上のナビも 56px |
| ロゴがアイコンに替わる画面の幅 | 1,280px | 古いロゴ（product home）の境目 |
| 作成ボタンの形が変わる画面の幅 | 1,130px | |
| 独自のロゴの最大の幅 | 260px | 変えられる |

## 根拠と出典

- [Atlassian Design System — Atlassian navigation（Examples）](https://atlassian.design/components/atlassian-navigation/examples)：非推奨と後継、2つの側と並び、部品、幅が狭いとき、読み込み中
- `@atlaskit/atlassian-navigation` 6.4.17（unpkg の `dist/es2019/common/constants.js`）：ナビの高さ、幅の境目

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Atlassian navigation（非推奨）をトレースした |
