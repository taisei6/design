---
title: Animated icon trigger
nav: Animated icon trigger
lead: 中の動くアイコンに、いつ動くかを伝える包み。
order: 203.3
group: Images and icons/Icon
updated: 2026-12-03
---

Atlassian では先行公開（Early access）の段階。使い方は、正式公開の前に変わることがある。——Convention

## よい使い方

動くアイコンのきっかけ（Animated icon trigger）は、ボタンやリンクとその中の [Animated icon](/design/components/icon/animated-icon/) を包み、ポインタを重ねる、押すなどの操作を見張る。操作が起きると、中の動くアイコンをすべて動かす。ボタンとアイコンは互いを知らなくてよいので、いまの組み立てをそのまま包める。

### 包むのは、いちばん小さい範囲

ボタン1つやリンク1つと、そのアイコンだけを包む。道具の帯（toolbar）全体を包むと、どれか1つに触れただけで、帯の中のアイコンが全部動く。——Convention

### きっかけは、操作の意味に合わせる

| きっかけ | 使う場面 | 動き方 |
|---|---|---|
| 重ねたとき（hover、既定） | 操作が何をするかを先に見せるアイコン | ポインタが上にある間か、キーボードのフォーカスが中にある間に動く。離れると止まる |
| 押したとき（click） | 操作が済んだことを確かめるアイコン | 押すと動き、ポインタが離れても最後まで動く |

操作の中身を先に見せるなら重ねたとき、済んだことを確かめるなら押したときにする。——Convention

### ポインタ以外のきっかけは、外から指示する

通信の開始のように、ポインタ以外のことで動かしたいときは、外から「動け」と指示する（制御された使い方。`isActive`）。このときは包みの要素を出さない。すべてのアイコンが動き終わったら、知らせを受けて状態を戻す（`onReset`）。——Convention

## 詳細

### しくみ

包みは要素を1つ出し、中の要素から来る出来事を聞く。包みはレイアウトに影響しない。——Convention

長さの違うアイコンが中にあっても、どれも最後まで動く。最後の1つが動き終わると、きっかけは元に戻る。——Convention

### アクセシビリティ

- キーボードで入ったフォーカスは、ポインタを重ねたのと同じに扱う。ポインタを使わない人にも同じ動きが見える。動くのは、キーボードから来たフォーカスのときだけ。——Convention
- 包みは役割（role）も名前も足さない。アイコンやボタンに、ふつうどおり名前を付ける。——Convention
- 利用者が動きを減らす設定にしていれば、アイコンは動かない。包みは働くが、アイコンは止まったまま。——Convention

## 媒体ごとの違い

### Web・Wiki

いまの媒体では使わない。アプリを作るときに従う。——Draft

### スライド

使わない。

### 印刷する文書

使わない。

## 値

値はない。動くアイコンの値は [Animated icon](/design/components/icon/animated-icon/) にある。

## 根拠と出典

- [Atlassian Design System — Animated icon trigger（Usage）](https://atlassian.design/components/icon/animated-icon-trigger/usage)：役割、しくみ、包む範囲、きっかけの選び方、制御された使い方、アクセシビリティ
- [Atlassian Design System — Animated icon trigger（Examples）](https://atlassian.design/components/icon/animated-icon-trigger/examples)：重ねたとき（既定）、押したとき、制御された使い方

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Animated icon trigger をトレースした。Icon のページにあった決まりを移した |
