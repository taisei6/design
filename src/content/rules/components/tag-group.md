---
title: Tag group
nav: Tag group
lead: いくつものタグを、まとめて並べ、そろえる。
order: 305
group: Labels
updated: 2026-12-02
---

## よい使い方

タグの群（tag group）は、関係のある [Tag](/design/components/tag/) を並べる入れ物。並びとそろえは群が受け持つ。

### 群の中のタグは、同じ種類にそろえる

外せるタグと外せないタグを混ぜない。一部のタグだけをリンクにしない。混ざると、どれが押せるのか迷う。——Convention

### 控えめに使う

タグが増えるほど、目に入る雑音が増える。ほかのラベルと並ぶときは特に多い。必要な数だけにする。——Convention

## 詳細

### 並び方

左から右へ並べ、入りきらなければ次の行へ折り返す。——Convention

| そろえ | 内容 |
|---|---|
| 始まり（start、既定） | 群の始まりの側にそろえる。外したタグは左へ消える |
| 終わり（end） | 群の終わりの側にそろえる。外したタグは右へ消える |

### タグを外したあとのフォーカス

タグを外したら、フォーカスを次の操作できる要素へ移す。ふつうは隣のタグ。——Convention

1. 隣のタグがあれば、そこへ移す。
2. 外したタグが最後なら、群を開いたもの（trigger）の次の要素へ移す。
3. その後ろに何もなければ、trigger の前の要素へ移す。

フォーカスを決めずに要素を消すと、フォーカスはページの先頭に戻る。支援技術を使う人は、元の場所までページ全体をたどり直すことになる。——Convention

## 媒体ごとの違い

### Web・Wiki

ページのタグの一覧は、タグの群として並べる。外せるタグは使わない（読むだけの媒体なので）。——Draft

### スライド

タグを並べるときの間は、[Tag](/design/components/tag/) のスライドの値（16）に従う。——Draft

### 印刷する文書

Web・Wiki と同じ。——Draft

## 値

群だけの値はない。タグの値は [Tag](/design/components/tag/) のページにある。

## 根拠と出典

- [Atlassian Design System — Tag group（Usage）](https://atlassian.design/components/tag-group/usage)：同じ種類にそろえる、控えめに使う
- [Atlassian Design System — Tag group（Examples）](https://atlassian.design/components/tag-group/examples)：並び方、そろえ、外したあとのフォーカス

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-02 | 初版。Atlassian の Tag group をトレースした |
