---
title: スライダー
nav: Range
lead: 線の上のつまみを動かして、おおよその値を選ばせる部品。
order: 110
group: Forms and inputs
updated: 2026-12-02
---

## よい使い方

スライダー（Range）は、最小と最大の間で値を選ばせる。つまみを動かすので、細かい値をぴったり選ぶのには向かない。だから、だいたいの値でよい数のときだけ使う。

### ぴったりの値が要るなら使わない

特定の値を選ぶことが大事なら、スライダーにしない。つまみの操作は、打ち込むことや一覧から選ぶことほど正確ではない。——Convention

### 数でない値には使わない

曜日（月曜〜金曜）のような、数でない値には使わない。——Convention

### 範囲が大きすぎても小さすぎても使わない

100 を超えるような、とても大きな範囲には使わない。1〜3 のような、とても小さな範囲にも使わない。範囲が小さいと、つまみが飛び飛びに動く。——Convention

## 詳細

### 部分

| 部分 | 役割 |
|---|---|
| 線（track） | 選べる範囲を示す横の線 |
| つまみ（handle） | 線の上を動かして値を変える丸 |

### 小さい値を左に

左から右へ読む画面では、いちばん小さい値を左に置く。右から左へ読む画面では右に置く。既定の範囲は 0〜100 で、1 ずつ動く。最小・最大・刻みは変えられる。——Convention

### ラベルと補足

ラベルは入力欄のすぐ上に、左寄せで置く。短く書く。使い方がわかりにくいときは、補足の文で説明する。——Convention

### 押せなくしない

ほかの操作を先に済ませる必要があるときだけ、押せない状態（disabled）にする。押せない UI は、何が問題でどうすればよいかを伝えないので、できるだけ避ける。——Convention

## 媒体ごとの違い

### Web・Wiki

いまの媒体では使わない。アプリを作るときに従う。——Draft

### スライド

使わない。

### 印刷する文書

使わない。

## 値

スライダーだけの値は、まだ写していない。アプリを作るときに `@atlaskit/range` から写す。——Draft

## 根拠と出典

- [Atlassian Design System — Range（Usage）](https://atlassian.design/components/range/usage)：使う場面、部分、アクセシビリティ、範囲の大きさ、ラベル
- [Atlassian Design System — Range（Examples）](https://atlassian.design/components/range/examples)：押せない状態
- [Atlassian Design System — Form（Examples）](https://atlassian.design/components/form/examples)：既定の範囲 0〜100、刻み 1

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-02 | 初版。Atlassian の Range をトレースした |
