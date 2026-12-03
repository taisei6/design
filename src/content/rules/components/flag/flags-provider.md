---
title: Flags provider
nav: Flags provider
lead: 通知のまとまりを作り、出ている通知の状態をまとめて管理する仕組み。
order: 603.3
group: Messaging/Flag
updated: 2026-12-03
---

## よい使い方

通知の管理役（flags provider）は、[通知のまとまり](/design/components/flag/flag-group/)を自分で作り、どの通知が出ているかを覚えておく仕組み。これがないと、通知を出したい場所ごとに、まとまりと通知の一覧を自分で持たなければならない。管理役でアプリ全体を包めば、アプリのどこからでも同じ方法で通知を出せる。

### まとまりを自分で管理しないなら、アプリ全体を包む

まとまり（flag group）を自分で管理せずに通知を出したいときは、アプリ全体を管理役で包む。包まれた中の部品は、どこからでも通知を出せる。——Convention

### 同じ通知を何度も出さないなら、id を付ける

通知には、見分けるための id を付けられる。付けなければ自動で振られる。同じ通知が何度も出るのを防ぎたいときは、通知ごとに違う id を付ける。——Convention

## 詳細

### 出す・閉じる

- 通知を出す関数（`showFlag`）を呼ぶと、通知が出る。この関数は、いま出した通知を閉じる関数を返す。——Convention
- 閉じる関数を持っていない場所から閉じたいときは、id を指定して閉じる関数（`hideFlag`）を使う。別の部品、処理の後始末、外からの出来事で閉じるときに役立つ。いま出ていない id を指定しても、何も起きない。——Convention

### 出すときに渡す中身

通知の中身は、[Flag](/design/components/flag/) の部品の構成と同じ。——Convention

| 中身 | 決まり |
|---|---|
| 題名（title） | 必須。通知のいちばん上の太字 |
| 本文（description） | 任意。題名の下の補足 |
| アイコン（icon） | 左上に出す。付けなければ、種類に合った既定のアイコンになる。色は種類に合った色が付く |
| 種類（appearance） | ふつう、情報、成功、注意、エラー。ふつう以外にすると閉じるボタンが消える |
| 行動（actions） | 下に並ぶ押せる行動。ふつうの通知ではリンク、それ以外ではボタンになる |
| 自動で消すか（isAutoDismiss） | 消すなら [Auto dismiss flag](/design/components/flag/auto-dismiss-flag/) として出す |
| 消えるまでの秒数 | 既定は8秒。アクセシビリティのため、8秒を最短とすることを強くすすめる |
| 見出しの段（headingLevel） | 題名の見出しの段。既定は h2 |
| 読み上げを遅らせる時間 | ほかの読み上げとぶつかるときに、通知の読み上げを遅らせる |

## 媒体ごとの違い

親（[Flag](/design/components/flag/)）と同じ。

## 値

見た目の値は、親（[Flag](/design/components/flag/)）と同じ。この部品だけの値は決めない。——Convention

## 根拠と出典

- [Atlassian Design System — Flags provider（Examples）](https://atlassian.design/components/flag/flags-provider/examples)：アプリ全体を包む、通知を出す・閉じる関数、id、出すときに渡す中身と既定の値

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Flags provider をトレースした |
