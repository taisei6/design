---
title: レイアウト
nav: Layout
lead: 枠・ナビ・本文の列・目次の寸法と、画面幅ごとの変わり方。
order: 1
updated: 2026-12-02
---

このページの Web の部分はこれから書く。移す元：今の共通デザインガイドライン「0. 媒体ごとの値」。いま書いてあるのは、スライドの格子だけ。

## 媒体ごとの違い

### スライド

#### 単位は 8px

スライドの位置と大きさは、すべて 8 の倍数にする。Web の尺度（4px）のちょうど2倍なので、Web の余白の段を2倍すればスライドでも使える。——Convention

#### 12列の格子

1920×1080 の画面に、左右の余白 112、列 112、列の間 32 で12列を引く。n 列ぶんの幅は 144n − 32（3列 400、4列 544、6列 832、8列 1120、12列 1696）。——Convention

<svg viewBox="0 0 1920 1080" width="100%" role="img" aria-label="1920×1080 の画面に引いた12列の格子" style="margin-top:var(--gap-text-to-figure);border:1px solid var(--color-border)"><rect x="0" y="0" width="1920" height="1080" style="fill:var(--elevation-surface)"/><g style="fill:var(--color-background-information)"><rect x="112" y="104" width="112" height="872"/><rect x="256" y="104" width="112" height="872"/><rect x="400" y="104" width="112" height="872"/><rect x="544" y="104" width="112" height="872"/><rect x="688" y="104" width="112" height="872"/><rect x="832" y="104" width="112" height="872"/><rect x="976" y="104" width="112" height="872"/><rect x="1120" y="104" width="112" height="872"/><rect x="1264" y="104" width="112" height="872"/><rect x="1408" y="104" width="112" height="872"/><rect x="1552" y="104" width="112" height="872"/><rect x="1696" y="104" width="112" height="872"/></g><g style="fill:var(--color-text-subtle);font:400 40px var(--family-sans)"><text x="112" y="72">余白 112</text><text x="256" y="1040">列 112・間 32</text><text x="1808" y="72" text-anchor="end">1920 × 1080</text></g></svg>

#### 端を列の境目にそろえる

文字の塊、写真、箱の左端と右端は、どれも列の境目に合わせる。版面の上下は y104〜976。——Convention

#### 縦は見出し帯と6行

見出し帯は y104〜208（小見出しの行 32 ＋ 題名の行 72）。間を 32 空けて、本文を y240〜976 に置く。本文は6行で、行 96、行の間 32。n 行ぶんの高さは 128n − 32 で、2行ぶん（224）は本文の3等分、3行ぶん（352）は2等分にもなる。——Convention

#### 上端と下端を行の境目にそろえる

写真、箱、図の上端と下端は、行の境目に合わせる。本文の下端は、どのスライドでも 976 にそろえる。ページ番号は、右端を 1808 にそろえて y1008〜1040 に置く。——Convention

#### 写真の縦横比は保つ

写真を区画に入れるときは、元の縦横比を保ち、切るのは 5% 以内にする。たとえば 16:9 の写真は 9列×6行（1264×736）なら 3.4%、3:2 の写真は 4列×3行（544×352）なら 2.9% 切るだけで入る。——Convention

## 値

値は [slides.css](/design/slides.css) にある。

| 名前 | 値 |
|---|---|
| `--slide-unit` | 8px |
| `--slide-margin-x` | 112px |
| `--slide-column` | 112px |
| `--slide-gutter` | 32px |
| `--slide-margin-top` / `-bottom` | 104px |
| `--slide-body-top` | 240px（本文の上端） |
| `--slide-row` | 96px（6行） |
| `--slide-row-gap` | 32px |

## 根拠と出典

- [Atlassian Design System — Spacing](https://atlassian.design/foundations/spacing)：8px を基本の段にした余白の尺度
- スライドを作ったときのユーザーの判断（格子に全要素をそろえる、下端をそろえる）

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-02 | スライドの格子を決めた。単位 8px、12列（余白 112、列 112、間 32） |
| 2026-12-02 | スライドの縦の格子を決めた。見出し帯 y104〜208、本文 y240〜976 を6行 |
