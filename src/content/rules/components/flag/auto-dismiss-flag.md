---
title: Auto dismiss flag
nav: Auto dismiss flag
lead: 8秒たつと自動で消える、一時的な知らせのための通知。
order: 603.1
group: Messaging/Flag
updated: 2026-12-03
---

## よい使い方

自動で消える通知（auto dismiss flag）は、[隅に出る通知](/design/components/flag/)のうち、しばらくすると自分で消えるもの。読む人が閉じなくても片付くので、一時的に知らせれば足りるときに便利だ。ただし、消えたあとは読めない。だから、見逃しても困らない知らせだけに使う。

### 一時的に出せば足りる知らせに使う

画面の左下に、ほかの中身の上に重ねて出る。そこに一時的にだけ出せばよい知らせに使う。——Convention

### 8秒で消える。これより短くしない

自動で消える通知は、8秒で消える。8秒は、読むための最短の時間としても強くすすめられている。これより短くしない。——Convention

### 大事な知らせは自動で消さない

読んで決めるのに時間がかかる人がいる。重大な注意やエラー、そのほか見逃してはいけない知らせには、自動で消える通知を使わない。——Convention

## 詳細

### 種類は情報と成功だけ

自動で消える通知も、ふつうの通知と同じ種類（見た目）を選べる。ただし、自動で消してよいのは情報（info）と成功（success）の通知だけ。注意（warning）とエラー（error）を自動で消すと、大事な知らせを見逃される。——Convention

| 種類 | 使う場面 |
|---|---|
| 情報（info） | 行動を求めずに、補う情報を知らせる。読み込み中を知らせるときにも使う |
| 成功（success） | 操作が済んだことを知らせる。結果を確かめさせて、そのまま作業を続けさせる |

### 行動を付けるときは、消えない通知も考える

通知の下に、押せる行動を付けられる。ふつう（normal）の通知ではリンク、それ以外の種類ではボタンの形になる。——Convention

ただし、8秒のうちに読んで、行動を押すと決められない人は多い。押せることが大事なら、自動で消える通知ではなく、ふつうの（消えない）通知にする。——Convention

## 媒体ごとの違い

親（[Flag](/design/components/flag/)）と同じ。

## 値

| 役割 | 値 | 補足 |
|---|---|---|
| 自動で消えるまで | 8秒 | `@atlaskit/flag` の既定。これより短くしない |

幅、位置、余白、色は、親（[Flag](/design/components/flag/)）の値と同じ。

## 根拠と出典

- [Atlassian Design System — Auto dismiss flag（Usage）](https://atlassian.design/components/flag/auto-dismiss-flag/usage)：一時的な知らせに使う、大事な知らせに使わない
- [Atlassian Design System — Auto dismiss flag（Examples）](https://atlassian.design/components/flag/auto-dismiss-flag/examples)：8秒で消える、情報と成功だけ、種類ごとの使い方、行動を付けるときの注意
- [Atlassian Design System — Flags provider（Examples）](https://atlassian.design/components/flag/flags-provider/examples)：8秒は最短の時間としても強くすすめる
- `@atlaskit/flag` 19.0.8（npm）：自動で消えるまでの秒数
- [WCAG 2.2 — 2.2.1 Timing Adjustable](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html)：読む時間を奪わない

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Auto dismiss flag をトレースした。Flag のページにあった決まりを移した |
