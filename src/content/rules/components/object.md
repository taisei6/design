---
title: Object
nav: Object
lead: 内容の種類を、決まった色の付いたアイコンで表す。
order: 206
group: Images and icons
updated: 2026-12-03
---

## よい使い方

オブジェクト（object）は、内容の種類（Confluence のページ、Jira の作業項目、Bitbucket のプルリクエストなど）を表すアイコン。ふつうのアイコンと違い、種類ごとに色が決まっている。色で種類を早く見分けられるので、アプリをまたいでも迷いにくい。

### 大きさは 12 と 16 だけ

オブジェクトを拡大しない。16 より大きく見せたいときは、地の付いた object tile を使う。——Convention

### 決まった色を変えない

種類ごとに色が割り当てられている。色のトークンを入れ替えたり、自分で塗ったりしない。——Convention

## 詳細

### 大きさ

| 名前 | 大きさ |
|---|---|
| small | 12 |
| medium（既定） | 16 |
| object tile | 20、24、32、40、48 |

### アクセシビリティ

- 題名や付随情報（作成者、作成日、小見出しなど）と一緒に使う。——Convention
- 意味のあるオブジェクトには、説明のラベルを付ける。付けなければ、種類の名前（「タスク」など）が読まれる。——Convention
- 横の文字で説明されているオブジェクトは飾りとして扱い、ラベルを空にする。——Convention

### 大きく見せるときは Object tile

オブジェクトタイル（Object tile）は、オブジェクトを四角い地に載せた部品。大きさや角の丸みは [Tile](/design/components/tile/) から受け継ぐ。文のまとまりの横などで、オブジェクトを目立たせたいときに使う。ふつうのアイコンを地に載せるなら、Icon tile（[Icon](/design/components/icon/) の下の部品）を使う。——Convention

- 部位は2つ：前のオブジェクトと、地。既定の地は中立（`--color-background-neutral`）。濃い版（bold）は、アイコンの色が変わり、種類ごとに決まった地の色が付く。濃い版の地は変えられない。既定では濃い版にしない。——Convention
- 大きさは5段：xsmall（20px）、small（24px）、medium（32px、既定）、large（40px）、xlarge（48px）。——Convention
- 20px より小さくしない。表やスマートリンクのような小さな場所では、地のないオブジェクトを使う。——Convention
- 決まった色を変えない。——Convention
- アクセシビリティの決まりはオブジェクトと同じ。題名や付随情報と一緒に使い、ラベルの付け方も同じ。——Convention

### 新しい種類を足すとき

新しいオブジェクトは、Atlassian の中の申し込みの手順で足す（Atlassian の社員だけ）。——Convention

### 関係する部品

- 16px より大きいときは、上の Object tile。
- 内容の種類でないふつうの記号は [Icon](/design/components/icon/)、それを地に載せるなら Icon tile。——Convention

## 媒体ごとの違い

### Web・Wiki

使わない。Atlassian の内容の種類は、私たちの媒体にない。自分たちの内容の種類（論文、実験記録など）を記号で示す仕組みを作るときは、色を固定し、大きさを 12 と 16 に限る考え方を使う。——Draft

### スライド

使わない。

### 印刷する文書

使わない。

## 値

| 項目 | 値 | 補足 |
|---|---|---|
| 小 | 12px | トークンはない |
| 中（既定） | 16px | トークンはない |

## 根拠と出典

- [Atlassian Design System — Object（Usage）](https://atlassian.design/components/object/usage)：役割、大きさ、色を変えない、アクセシビリティ
- [Atlassian Design System — Object（Examples）](https://atlassian.design/components/object/examples)：ラベルの付け方
- [Atlassian Design System — Object tile（Usage）](https://atlassian.design/components/object/object-tile/usage)、[Examples](https://atlassian.design/components/object/object-tile/examples)：地に載せた版の部位、大きさ、濃い版
- [Atlassian Design System — Object explorer](https://atlassian.design/components/object/object-explorer)：オブジェクトの一覧（一覧そのものは写していない）

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-02 | 初版。Atlassian の Object をトレースした |
| 2026-12-03 | Atlassian と照合し、Object tile の決まり、新しい種類の足し方、関係する部品を足した |
