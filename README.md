# TK Design Book

文書・図・Webページ・UIを作るときの、形と色のルール。

https://taisei6.github.io/design/

## このルールブックについて

デザインとは設計である。見た目だけでなく、構造（分類、要素の役割と関係）と、使うときの流れまでを含む。このルールブックは、その設計の決まりを1か所にまとめたもの。

- **まず形、次に色。** レイアウト、導線、余白、区切りの線を先に決め、色はその形を引き出すために役割ごとに割り当てる。
- **1つの要素に1つの役割。** 1つの色、1つの線、1つの分類に、いくつもの役割を持たせない。
- **根拠を示す。** ルールの末尾には、何に裏づけられているかを示す印（Research／Standard／Convention／Draft）を付ける。

## 章

章立ては Atlassian Design System（atlassian.design）の左ナビと同じにしている。Atlassian にない私たちの決まりは、最後の章「TK additions」にまとめた。

| 章 | 中身 |
|---|---|
| Get started | デザインシステムの始め方（Atlassian のトレース） |
| Foundations | 色、文字、余白、格子などの土台（Atlassian のトレース。各ページに私たちの媒体の値） |
| Components | 部品。Primitives、Libraries、Tooling、Deprecated も含む（Atlassian のトレース） |
| Rovo UI | AI の画面の決まり（Atlassian のトレース） |
| Tools | AMP Patterns（人とエージェントが一緒に働く型） |
| Release phases | 部品の成熟の段階 |
| TK additions | 読み方（How to use）、根拠の印、考え方、構造、型（スライドの組み方など）、図、チャットの返信、図鑑 |

## ページの読み方

各ページは、上から次の順に並ぶ。

1. よい使い方
2. 詳細
3. 媒体ごとの違い
4. 値
5. 根拠と出典
6. 変更履歴

## いまの状態

骨格と目次ができた段階。多くのページはこれから書く。色は Atlassian Design System の値と役割をそのまま使う。ダークモードの値は tokens.css にあるが、このサイトはまだ明るい表示だけ。

## ファイルの置き場所

- `src/content/rules/` … ルールの本文（章ごとのフォルダ）
- `public/tokens.css` … 色・文字・余白・線・角の値。ほかのサイトからも読み込める
- `src/components/`, `src/layouts/` … ページの部品と骨格

手元で動かすときは `npm install` のあと `npm run dev`（http://localhost:4321/design/）。`main` に push すると GitHub Pages に公開される。
