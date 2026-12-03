---
title: Flag group
nav: Flag group
lead: 関係する通知をまとめ、出るときと消えるときの動きを受け持つ入れ物。
order: 603.2
group: Messaging/Flag
updated: 2026-12-03
---

## よい使い方

通知のまとまり（flag group）は、関係する[隅に出る通知](/design/components/flag/)をひとまとめにする入れ物。通知が出るときと消えるときの動きは、まとまりが受け持つ。通知を1つずつばらばらに出すと、重なり方や動きがそろわない。だから、通知はまとまりの中に出す。

### 通知はまとまりの中に出す

通知は、ふつう通知のまとまりの中に出す。まとまりは、関係する通知を束ね、出入りの動きを付ける。——Convention

### フォーカスを閉じ込める部品の中では、まとまりをその中に置く

まとまりは、既定ではページのいちばん外側（React の Portal）に出る。モーダルダイアログなど、フォーカスを閉じ込める部品が開いていると、支援技術を使う人は外側の通知にたどり着けない。そのときは、まとまりを開いている部品の中に置く（`shouldRenderToParent`）。——Convention

## 詳細

### 読み上げ用の名前と見出し

まとまりには、読み上げ用の名前が付く。既定は「Flag notifications」で、h2 の見出しとして置かれる。まとまりの役目がほかにあるなら、名前で具体的に伝える。——Convention

### 閉じたことをアプリに知らせる

通知の閉じるボタンが押されると、まとまりは、閉じた通知の id をアプリに渡す。アプリはその通知を一覧から外す。——Convention

### 動きの見直しは試験中

まとまりの出入りの動きは、Atlassian で見直しが進んでいる。新しい動きは、まだ一部の利用者に試している段階（Early Access）である。——Convention

## 媒体ごとの違い

親（[Flag](/design/components/flag/)）と同じ。

## 値

幅、位置、通知どうしの重なり方は、親（[Flag](/design/components/flag/)）の値と同じ。この部品だけの値は決めない。——Convention

## 根拠と出典

- [Atlassian Design System — Flag group（Examples）](https://atlassian.design/components/flag/flag-group/examples)：まとまりの役目、モーダルの中での置き方、動きの見直し
- [Atlassian Design System — Flag group（Code）](https://atlassian.design/components/flag/flag-group/code)：読み上げ用の名前と見出しの既定、閉じたときの知らせ、Portal に出す既定

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Flag group をトレースした。Flag のページにあった決まりを移した |
