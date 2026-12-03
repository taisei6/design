---
title: Avatar skeleton
nav: Avatar skeleton
lead: アバターを読み込んでいる間に、同じ形と大きさで出す骨組み。
order: 201.3
group: Images and icons/Avatar
updated: 2026-12-03
---

## よい使い方

アバターの骨組み（Avatar skeleton）は、[Avatar](/design/components/avatar/) の読み込み中の姿。中身が出る前に、同じ場所に同じ形と大きさの面を出しておく。読み込み中の姿の考え方は [Skeleton](/design/components/skeleton/) と同じ。

### 形と大きさを、出てくるアバターに合わせる

形は円（既定）、四角、六角形の3つ。大きさは Avatar と同じ段（xxsmall〜xxlarge）から選ぶ。読み込んだ後に出るアバターと同じものにする。——Convention

### 色は既定で親の文字色を受け継ぐ

骨組みの色は、既定では親の要素の文字色を受け継ぐ。色を指定することもできる。——Convention

## 詳細

### 形

| 形 | 使う場面 |
|---|---|
| 円（circle、既定） | 人のアバター |
| 四角（square） | プロジェクトなどの実体のアバター |
| 六角形（hexagon） | AI のエージェントのアバター |

形の使い分けは [Avatar](/design/components/avatar/) の決まりに従う。——Convention

### 濃さは2段

| 濃さ | 内容 |
|---|---|
| 標準（normal、既定） | 既定の不透明度 |
| 強め（strong） | 標準より濃い不透明度 |

指定しなければ標準になる。——Convention

## 媒体ごとの違い

親（[Avatar](/design/components/avatar/)）と同じ。

## 値

| 項目 | 値 | 補足 |
|---|---|---|
| 色 | 親の文字色（`currentColor`） | 指定もできる |
| 標準の濃さ | 不透明度 0.15 | @atlaskit/avatar の値。トークンはない |
| 強めの濃さ | 不透明度 0.3 | @atlaskit/avatar の値。トークンはない |
| 円の角丸 | `--radius-full` | |
| 四角の角丸 | `--radius-tile`（25%） | Atlassian の `radius.tile` |
| 大きさ | 16、20、24、32、40、96、128px | Avatar と同じ段 |

## 根拠と出典

- [Atlassian Design System — Avatar skeleton（Examples）](https://atlassian.design/components/avatar/avatar-skeleton/examples)：形、大きさ、色、濃さ
- [@atlaskit/avatar 31.0.5](https://unpkg.com/@atlaskit/avatar@31.0.5/dist/es2019/skeleton.js)：不透明度、角の丸み、大きさ（`skeleton.js`、`skeleton.compiled.css`）
- Avatar skeleton の Usage のページはない（2026-12-03 に確かめた時点で 404）。

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Avatar skeleton をトレースした。Avatar のページにあった決まりを移した |
