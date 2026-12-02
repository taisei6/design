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

縦の格子（行）、文字の段、余白の段は、これから決める。

## 値

値は [slides.css](/design/slides.css) にある。

| 名前 | 値 |
|---|---|
| `--slide-unit` | 8px |
| `--slide-margin-x` | 112px |
| `--slide-column` | 112px |
| `--slide-gutter` | 32px |
| `--slide-margin-top` / `-bottom` | 104px |

## 根拠と出典

- [Atlassian Design System — Spacing](https://atlassian.design/foundations/spacing)：8px を基本の段にした余白の尺度
- スライドを作ったときのユーザーの判断（格子に全要素をそろえる、下端をそろえる）

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-02 | スライドの格子を決めた。単位 8px、12列（余白 112、列 112、間 32） |
