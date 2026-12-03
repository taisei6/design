---
title: AI elevation
nav: AI elevation
lead: AI の画面の重なり方。土台の面の高さに、AI が浮いて出るときの面を1つだけ足す。
order: 5
updated: 2026-12-03
---

このページは、土台の [Elevation](/design/foundations/elevation/) との差分だけを書く。段の数、面と影の組、ダークのふるまいは土台と同じだ。

## よい使い方

### 足すのは、AI の浮いた面1つだけ

Rovo は、土台の面の高さの決まりをそのまま使う。足すのは `elevation.rovo.surface.overlay` の1つだけだ。——Convention

### AI がほかのアプリの中に浮くときだけ使う

AI が、ほかのアプリの中に重なる面やモーダルとして出るときに使う。周りの画面と見分けるためだ。例は、AI で作る（create）、作り直す（remix）、入力の帯（omnibar）の画面。AI が単独のアプリとして動くときは、土台の面を使う。——Convention

### メニューとドロップダウンには使わない

AI のメニューやドロップダウンも、面と影は土台のものにする。AI の浮いた面は使わない。——Convention

### ほかの操作に混ざるときは、面ではなく印で示す

ツールバーやメニューの中で、AI の操作がほかの操作と並ぶことがある。このとき面は土台のままにする。AI の操作には Rovo のアイコンかロゴと言葉を付けて、AI で動くことをわかるようにする（[AI icon](/design/rovo-ui/icon/)）。——Convention

## 詳細

### 土台の overlay との違い

| 面の名前 | 明るいとき | ダーク | 使う場面 |
|---|---|---|---|
| `elevation.surface.overlay` | `#FFFFFF` | `#2B2C2F` | ふつうの浮いた面。AI のメニューもこちら |
| `elevation.rovo.surface.overlay` | `#F8F8F8` | `#242528` | ほかのアプリの中に浮く AI の面 |

値を比べると、AI の浮いた面は、明るいときもダークでも、ふつうの浮いた面より一段暗い。——Convention

### 押せる面の状態

土台と同じく、ホバーと押した状態は `hovered` と `pressed` の名前で示す。`elevation.rovo.surface.overlay.hovered` と `elevation.rovo.surface.overlay.pressed` がある。——Convention

### 影

Atlassian のページの図には、AI の浮いた面と組にする影として `elevation.rovo.shadow.overlay` の名前が出てくる。ただし、`@atlaskit/tokens` 20.15.0 にこの名前のトークンはない。本文にも値は書いていない。ここでは値を決めない。

## 媒体ごとの違い

### Web・Wiki

使わない。ほかのアプリの中に浮く AI の面がない。AI の製品画面を作るときに従う。——Draft

### スライド

使わない。土台と同じく、影も使わない。——Draft

### 印刷する文書

使わない。

## 値

tokens.css に入れてある（2026-12-03）。名前は `elevation.rovo.surface.overlay` → `--elevation-rovo-surface-overlay` のように読み替える（`@atlaskit/tokens` 20.15.0）。

| Atlassian の名前 | 明るいとき | ダーク |
|---|---|---|
| `elevation.rovo.surface.overlay` | `#F8F8F8` | `#242528` |
| `elevation.rovo.surface.overlay.hovered` | `#F0F1F2` | `#2B2C2F` |
| `elevation.rovo.surface.overlay.pressed` | `#DDDEE1` | `#303134` |

tokens.css の名前の付け方に合わせると、`--elevation-rovo-surface-overlay` などになる。

## 根拠と出典

- [Atlassian Design System — Rovo UI: Elevation](https://atlassian.design/rovo-ui/elevation)：AI の浮いた面、使う場面と使わない場面
- [Atlassian Design System — All tokens（Rovo の面）](https://atlassian.design/components/tokens/all-tokens#elevation-rovo)
- [@atlaskit/tokens 20.15.0](https://www.npmjs.com/package/@atlaskit/tokens)（Apache-2.0）：`dist/esm/artifacts/themes/atlassian-light.js` と `atlassian-dark.js` の `--ds-rovo-surface-overlay*` の値

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Rovo UI の Elevation をトレースした |
