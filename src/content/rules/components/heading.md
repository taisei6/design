---
title: Heading
nav: Heading
lead: ページの題名と、中身の区切りを示す。
order: 1003
group: Text and data display
updated: 2026-12-03
---

見出しの大きさの段そのものは、[Typography](../../foundations/typography/) のページで決める。このページは、見出しの使い方と段の付け方を決める。

## よい使い方

見出し（heading）は、ページの題名と、中身を始める小見出しに使う。本文との大きさの差で階層を見せ、読む人が中身の構造をつかめるようにする。

### 見出しで、ページの骨組みを示す

見出しを並べると、ページの目次になるようにする。読む人と読み上げを使う人は、見出しをたどってページを移動する。——Convention

### 1つのページに `h1` は1つ

`h1` は1つのページに1つだけ置く。ページの目的を書き、ページの題名と同じか、ほぼ同じにする。——Convention

### 段を飛ばさない

`h2` の次に `h4` を置かない。下の区切りなら `h3`、同じ重さの区切りならもう1つの `h2` にする。数字が同じか小さい見出しは、新しい区切りを始める。数字が大きい見出しは、その中の小さな区切りを始める。——Convention

### 短く、はっきり書く

見出しは、そのページや区切りの中身を短くまとめる。長すぎる見出しは、どの画面の幅でも読みにくい。——Convention

### 大きさは文字の段から選ぶ

見出しの大きさ、太さ、本文との大きさの関係（段の差をはっきり付ける、本文より小さくしない、本文の2倍以内）は、[Typography](../../foundations/typography/) の「見出しの使い分け」に従う。新しい大きさを作らない。——Convention

## 詳細

### 部品の中の文字に見出しを使わない

ボタン、入力欄、小さなラベル、メニューの中の文字には、見出しを使わない。詳しくは [Typography](../../foundations/typography/) に従う。——Convention

### 色はふつうの文字の色

見出しの色は `--color-text` にする。濃い地の上では `--color-text-inverse` に変える。これ以外の色にしない。コントラストは 4.5:1 以上。——Standard

地の色に合わせて文字の色を反転させる。濃い地の上は `--color-text-inverse`、注意の黄色の濃い地の上は `--color-text-warning-inverse` にする。Atlassian の部品は、濃い地の箱（box）の中に置くと自動で反転する。——Convention

### 見出しの上下の余白は、見出しに持たせない

Atlassian の見出しの部品は、上下の余白を持たない。まわりとの間は、並べる側（stack）で決める。ルールブックでは、余白の役割（`--gap-heading-to-text`、`--gap-block`、`--gap-section`）で決める。——Convention

### 見た目の大きさと、段の数字は別

見た目の大きさと、HTML の `h1`〜`h6` の数字は、必ずしも一致させなくてよい。置く場所の階層に合わせて、段の数字を決める。——Convention

### 見た目の大きさから決まる既定の段

Atlassian の見出しの部品は、大きさから段の数字を自動で決める。XXL と XL は `h1`、L は `h2`、M は `h3`、S は `h4`、XS は `h5`、XXS は `h6` になる。置く場所の階層と合わないときは、段の数字を指定し直す。——Convention

### 区切りの段は、まわりから受け取れる

ほかの場所に差し込む区切り（どの段の下に入るか、書く側からわからないもの）は、段の数字を決め打ちしない。まわりの区切りから基準の段を受け取り、その下の段を使う。Atlassian では heading provider がこれを受け持つ。——Convention

## 媒体ごとの違い

### Web・Wiki

ルールブックは、題名の帯の題名を `h1`、区画を `h2`、まとまりを `h3` にする。大きさは `--font-h1`（40px）、`--font-h2`（24px）、`--font-h3`（20px）。`h2` の前には線を引く。——Convention

ルールブックの `h1`（40px）は本文の2.5倍で、Atlassian の「本文の2倍以内」から外れている。直すかどうかは、[Typography](../../foundations/typography/) のページで決める。——Draft

Wiki（Quartz）では、ページの題名が `h1` になる。本文の見出しは `##`（`h2`）から始め、段を飛ばさない。——Draft

### スライド

1枚の題名が、そのスライドの一番上の見出しに当たる。1枚に1つだけ置く。大きさは [Typography](../../foundations/typography/) の「スライド」の節の7段から選ぶ（特大 72、題名 56、表紙の題名 48、ラベル 20 など）。新しい段を作らない。——Convention

スライドの題名（56px）は本文（32px）の 1.75 倍で、「本文の2倍以内」に合っている。——Draft

小見出し（欧文の大文字、灰色）は、[Typography](../../foundations/typography/) の決まりに従う。見出しの段の数には数えない。——Draft

### 印刷する文書

Web と同じく、題名を1つにし、段を飛ばさない。——Draft

## 値

| 段 | トークン | 値 |
|---|---|---|
| `h1` | `--font-h1` | 700 40px / 1.3 |
| `h2` | `--font-h2` | 700 24px / 1.35 |
| `h3` | `--font-h3` | 700 20px / 1.4 |
| 色 | `--color-text` | `#292A2E` |
| 濃い地の上の色 | `--color-text-inverse` | `#FFFFFF` |

スライドの値は [Typography](../../foundations/typography/) のページと [slides.css](/design/slides.css) にある。

## 根拠と出典

- [Atlassian Design System — Heading（Usage）](https://atlassian.design/components/heading/usage)：使う場面、段の付け方、`h1` は1つ、段を飛ばさない、コントラスト
- [Atlassian Design System — Heading（Examples）](https://atlassian.design/components/heading/examples)：大きさと段の数字、色の反転、余白を持たない、heading provider
- [Atlassian Design System — Applying typography](https://atlassian.design/foundations/typography/applying-typography)：見出しを短く書く、部品の中で使わない
- [WCAG 2.2 — 1.3.1 Info and Relationships](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html)：見出しで構造を示す
- [WCAG 2.2 — 1.4.3 Contrast (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)：4.5:1

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-02 | 初版。Atlassian の Heading をトレースした |
| 2026-12-03 | Atlassian と照合し、地に合わせた色の反転（注意の地を含む）と、段をまわりから受け取る決まり（heading provider）を足した |
