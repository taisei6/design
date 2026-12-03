---
title: How to use
nav: How to use
lead: ルールブックの読み方と、AI がどう使うか。媒体ごとに変わる値の一覧。
order: 3
updated: 2026-12-02
---

## よい使い方

### AI は作る前に関係する章を読む

AI（Claude Code、Codex）は、文書・図・スライド・Web ページを作るとき、このルールブックの関係する章を先に読む。手元では `~/Projects/design/src/content/rules/` の Markdown を読めばよい。行動原則の第三項がこの場所を指している。——Convention

| 作るもの | まず読む章 |
|---|---|
| 文章（Wiki、README、報告） | [Content](../../foundations/content/)、[Typography](../../foundations/typography/) |
| チャットの返信 | [Chat replies](../../foundations/content/chat-replies/) |
| 図・グラフ | [Figures](../../foundations/figures/)、[Color](../../foundations/color/) |
| スライド | [Grid](../../foundations/grid/)、[Typography](../../foundations/typography/)、[Spacing](../../foundations/spacing/) の「スライド」の節 |
| Web ページ・アプリの画面 | 土台の全章と、使う部品のページ |

### 値はトークンの名前で使う

色・余白・文字の値は、数字を直接書かず、`tokens.css`（スライドは `slides.css` も）の名前で使う。値を変えるときは、先にこの2つのファイルを直す。——Convention

### 印で守る強さを見る

決まりの末尾の印（Research、Standard、Convention、Draft）で、根拠の強さがわかる。Draft はまだ確かめていない決まりなので、迷ったらユーザーに確かめる。詳しくは [Evidence](../evidence/)。——Convention

## 媒体ごとの値

決まりは媒体によらず同じにする。媒体で変わる値だけを、この表にまとめる。——Convention

| 項目 | Wiki・HTML | PDF・印刷 | Notion | GitHub README | チャット |
|---|---|---|---|---|---|
| 本文の文字の大きさ | 16px | 10pt | 変えられない | 変えられない | 変えられない |
| 行送り | 1.8倍 | 1.8倍（18pt） | 変えられない | 変えられない | 変えられない |
| 1行の字数 | 目安30字、上限40字 | 40字（A4で約141mm） | 変えられない | 変えられない | 変えられない |
| 書体 | [Typography](../../foundations/typography/) の指定 | 基本ゴシックか基本明朝 | 本文は Default、読み物は Serif | 変えられない | 変えられない |
| 見出しと段落の余白 | [Spacing](../../foundations/spacing/) の値 | 余白の値を pt に換算 | 変えられない | 変えられない | 変えられない |
| そのまま効く決まり | すべて | すべて | 原稿の書き方、構造、色、図 | 原稿の書き方、構造、図 | 原稿の書き方、[Chat replies](../../foundations/content/chat-replies/) の構造 |

PDF・印刷の列は、まだ確かめていない値。——Draft

「原稿の書き方」は、和文と英数字のあいだの半角スペース、半角の数字と英字、強調のしかたを指す（[Content](../../foundations/content/)）。

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-02 | 初版。共通デザインガイドライン（`~/Projects/_ai-principles/design-guidelines.md`）の「0. 媒体ごとの値」を移し、AI の読み方を書いた |
