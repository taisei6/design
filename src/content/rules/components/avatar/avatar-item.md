---
title: Avatar item
nav: Avatar item
lead: アバターの横に名前や状態などの文字を並べるときに、全体を包む。
order: 201.2
group: Images and icons/Avatar
updated: 2026-12-03
---

## よい使い方

アバター項目（Avatar item）は、[Avatar](/design/components/avatar/) と、その横の文字（名前、状態など）をひとまとめに包む部品。アバターと文字の並び方、余白、押したときの姿をそろえる。

### 文字と並べるときは Avatar item で包む

名前や状態などの文字をアバターの横に並べるときは、Avatar item で包む。自分でアバターと文字を並べ直さない。——Convention

### 役に立つ文字は省かない

文字が入りきらないとき、既定で末尾を「…」で省く。ただし省いた文字は読めなくなる。役に立つ文字は、なるべく省かない。省かない設定にもできる。——Convention

### 使えない状態は避ける

使えない状態（disabled）にすると、押せなくなる。ただ、使えない UI は、何が起きたか、どうすれば進めるかを伝えない。アクセシビリティの問題になるので、なるべく使わない。——Convention

## 詳細

### 文字は主と副の2段

| 文字 | 役割 | 例 |
|---|---|---|
| 主（primary text） | いちばん大事な文字 | 名前 |
| 副（secondary text） | 主を補う文字。主より控えめな色で小さく出る | メールアドレス |

主と副は、どちらか一方でも、組み合わせてもよい（名前とメールアドレスなど）。——Convention

### 地の色

地の色を変えられる。既定は透明。——Convention

### 押せる版

@atlaskit/avatar の実装では、リンクにも、押すと何かが起きるものにもできる。押せるときは、ポインタを重ねると薄い地が付き、押すと少し濃くなる。——Convention

## 媒体ごとの違い

親（[Avatar](/design/components/avatar/)）と同じ。

## 値

| 項目 | 値 | 補足 |
|---|---|---|
| 内側の余白 | 4px（`--space-1`） | Atlassian の `space.050` |
| アバターと文字の間 | 8px（`--space-2`） | Atlassian の `space.100` |
| 角の丸み | 4px（`--radius-4`） | Atlassian の `radius.small`（@atlaskit/tokens 20.15.0 で 4px。@atlaskit/avatar の予備の値は 3px） |
| 主の文字の色 | `--color-text` | |
| 副の文字の色 | `--color-text-subtlest` | |
| 重ねたとき | `--color-background-neutral-subtle-hovered` | |
| 押したとき | `--color-background-neutral-subtle-pressed` | |
| 使えない状態 | 不透明度 0.4（`--opacity-disabled`） | Atlassian の `opacity.disabled` |

## 根拠と出典

- [Atlassian Design System — Avatar item（Examples）](https://atlassian.design/components/avatar/avatar-item/examples)：地の色、使えない状態、主と副の文字、省き方
- [@atlaskit/avatar 31.0.5](https://unpkg.com/@atlaskit/avatar@31.0.5/dist/es2019/avatar-item.js)：余白、角の丸み、文字の色、重ねたときと押したときの地（`avatar-item.js`、`avatar-item.compiled.css`）
- Avatar item の Usage のページはない（2026-12-03 に確かめた時点で 404）。

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Avatar item をトレースした。Avatar のページにあった決まりを移した |
