---
title: Table tree
nav: Table tree
lead: 開いたり閉じたりできる行で、入れ子になった情報を見せる。
order: 1006
group: Text and data display
updated: 2026-12-02
---

## よい使い方

入れ子の表（table tree）は、行を開いて、その下の行を見せられる表。まとまりのある情報で、上の段をすばやく読み、必要なときだけ細かいところへ降りられるようにする。情報をまとめると、多くのデータでも読みやすく、頭の負担が減る。

### 大事な情報を一番上の段に置く

大事な情報は、一番上の段に置く。ほとんどの人が、入れ子の行を全部開かなくて済むようにする。——Convention

### 表は表のデータにだけ使う

表を見た目のために使わない。構造のある表のデータだけで作る。列と行の見出しは、簡単な言葉で書く。——Standard

### 字下げを深くしすぎない

マスの字下げを深くしすぎない。見渡しにくくなり、画面を拡大して読む人には見つけにくくなる。——Convention

### 省略せず、折り返す

中身がマスの幅を超えるときは、できれば字数を決めて収める。収まらなければ、複数行に折り返す。末尾を省略（truncate）しない。省略した文字は読めないため。——Standard

## 詳細

### 開く・閉じるボタンに、どの行かがわかる名前を付ける

行ごとの開く・閉じるボタン（chevron）には、その行がどれかがわかる名前を付ける。できるだけ、最初の列を、行を見分けられる目に見える列にする。最初の列が空だったり操作だけだったりするときは、どの列で行を見分けるかを指定する。——Standard

### 表にも名前を付ける

読み上げ用に、表の名前を付ける。開く・閉じるボタンと読み込み中の名前も、変えてよい。——Standard

### 行のどこを押しても開けるのは、行に操作がないときだけ

既定では、開く・閉じるボタンでだけ行が開く。行のどこを押しても開くようにしてよいのは、行の中にボタンやメニューなどの操作がないときだけ。——Convention

### 読み込み中と空のとき

入れ子のどの段も、読み込み中の状態で見せられる。データを後から読み込むときに使う。下の行がないときは、行の代わりに空の状態（empty state）などを置いてよい。——Convention

### ほかの部品との使い分け

| したいこと | 使う部品 |
|---|---|
| 入れ子のない、簡単な表 | ふつうの HTML の [Table](../table/) |
| ページ送り、並べ替え、行の入れ替え | [Dynamic table](../dynamic-table/) |

## 媒体ごとの違い

### Web・Wiki

いまの媒体では使わない。アプリを作るときに従う。

### スライド

使わない。

### 印刷する文書

使わない。

## 値

| 部分 | トークン | 値 | 補足 |
|---|---|---|---|
| マスの文字 | `font.body` | 400 14px / 20px | 色は `--color-text`。`--font-ui` に近い |
| マスの内側の余白 | `--space-2`、`--space-6` | 上下 8px、左右 24px | 左の余白が入れ子の字下げになる |
| 行の高さ | — | 40px 以上 | |
| 行の間の線 | `--color-border`、`--border-width` | 1px | |
| 列の見出しの文字 | `font.body.small` を太字に | 653 12px / 16px | 色は `--color-text-subtle` |
| 列の見出しの下の線 | `--color-border`、`--border-width-selected` | 2px | |

## 根拠と出典

- [Atlassian Design System — Table tree（Usage）](https://atlassian.design/components/table-tree/usage)：使う場面、アクセシビリティ、開き方、使い分け
- [Atlassian Design System — Table tree（Examples）](https://atlassian.design/components/table-tree/examples)：読み込み中、空のとき
- Atlassian の `@atlaskit/table-tree` 13.3.8（`components/*.compiled.css`）：文字、余白、線
- [WCAG 2.2 — 1.3.1 Info and Relationships](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html)：表の構造

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-02 | 初版。Atlassian の Table tree をトレースした |
