---
title: Dynamic table
nav: Dynamic table
lead: 並べ替え、ページ送り、行の入れ替えができる表で、多くのデータを見せる。
order: 1002
group: Text and data display
updated: 2026-12-03
---

## よい使い方

操作できる表（dynamic table）は、行と列でデータを見せ、並べ替え（sorting）、ページ送り（pagination）、行の入れ替え（drag and drop）、読み込み中の状態などを持つ部品。

### 多くのデータを、見渡し・並べ替え・比べるときに使う

情報が多く、読む人が見渡したり、並べ替えたり、比べたりするときに使う。これらの操作が要らないときは、ふつうの HTML の [Table](../table/) を使う。——Convention

### 表を画面の配置に使わない

表は、構造のあるデータのためだけに使う。見た目を並べるために使わない。見出しの行のない表も作らない。——Standard

### 列の見出しは、簡単な言葉で

列の見出しには、その列に何があるかを簡単な言葉で書く。読む人にも、読み上げで表をたどる人にもわかりやすくなる。——Convention

### 列の見出しに、リンクやボタンを置かない

列の見出しには、並べ替えのほかに、リンクやボタンなどの操作を置かない。——Convention

### 強く示した行だけで、意味を伝えない

行の地の色だけで、大事な意味、選択、フォーカスを伝えない。目の見えにくい人には伝わらない。新しく足した行を目立たせるのはよいが、選んだ行やフォーカスのある行を示すのには使わない。——Standard

## 詳細

### 部分は3つ

| 部分 | 役割 |
|---|---|
| 見出しのラベル（header label） | 列ごとに、何の情報かを示す |
| 行（row） | 別々のマスが1つのまとまりであることを示す |
| ページ送り（pagination） | 1ページに入る行数を超えたとき、表の下に出る |

### 表の名前を付ける

込み入った表には、目に見える表の名前（caption）を付ける。読む人がデータの文脈をつかめ、読み上げを使う人も表の全体をつかめる。名前を見せないときは、読み上げ用の名前（label）を付ける。両方は付けない。食い違うことがあるため。——Standard

### 行の編集

中身が1種類だけの簡単な表なら、編集ボタンは要らない。何種類も編集できる中身がある表では、「その他の操作」のメニューに編集を入れる。入力は、表の中の入力欄ではなく、ダイアログか専用のページで行う。——Convention

編集ボタンの名前は、行ごとに違う、どの行かがわかるものにする（例：「編集」ではなく「部品3を編集」）。——Standard

### 行を消すとき

操作がいくつかあるときは「その他の操作」のメニューに削除を入れ、そうでなければ閉じるアイコンで消せるようにする。消したあと、下の行は上に詰める。キーボードのフォーカスは、次の操作できる要素に移す。ダイアログで確かめてから消したときは、元のきっかけの次の要素に移す。フォーカスを移さないと、ページの先頭に戻ってしまい、支援技術を使う人は元の場所までたどり直すことになる。——Convention

### エラー

エラーが起きたら、その行か入力欄を、エラーのアイコンと一緒に強く示す。どうすれば直せるかも伝える。——Convention

### 読み込み中

読み込み中は、[Spinner](../spinner/) を出し、表の中身を不透明度 20%（`--opacity-loading`）にする。——Convention

### 空のとき

表に中身がないときは、空の状態（empty state）を出す。中身を作るのに使う人の操作が要るときは、その操作も空の状態に置く。——Convention

### 横にはみ出すとき

大きな表は、横にスクロールさせてもよい。ただし、スクロールできることが見てわからないと、使いにくい人が出る。横のスクロールに頼る前に、表を簡単にできないか考える。——Convention

### マスをつなげてよい

1つのマスを、いくつかの列にまたがらせてよい（colSpan）。——Convention

### 並べ替えは、マスごとの鍵で決まる

並べ替えの順は、マスごとに与えた鍵（key）の値で決まる。数と文字列では並ぶ順が違うので、列の中身に合った型の鍵を使う。——Convention

### 行の順を、ドラッグで入れ替えられる

行をドラッグして順位を付け直せるようにできる（drag and drop）。——Convention

### ページ送りは、1ページを超えたときに出る

1ページの行数を決めると、行がそれを超えたときに、表の下に [Pagination](../pagination/) が出る。——Convention

### 行そのものを操作できるようにしてよい

行に、クリックやキー操作で動く働きを持たせてよい。——Convention

### 関係する部品

- 空のとき → [Empty state](../empty-state/)
- ページ送り → [Pagination](../pagination/)
- 行の中身を詳しく見せる・入力する → [Modal dialog](../modal-dialog/)
- 表の中で操作する部品 → [Select](../select/)、[Dropdown menu](../dropdown-menu/)、[Avatar](../avatar/)

——Convention

## 媒体ごとの違い

### Web・Wiki

いまの媒体では使わない。ルールブックと Wiki の表は、並べ替えなどの操作が要らないので、ふつうの [Table](../table/) を使う。アプリを作るときに従う。——Draft

### スライド

使わない。

### 印刷する文書

使わない。

## 値

| 部分 | トークン | 値（明るい） | 補足 |
|---|---|---|---|
| 列の見出しの文字 | `font.body.small` を太字に | 653 12px / 16px | 色は `--color-text-subtle` |
| 列の見出しの下の線 | `--color-border`、`--border-width-selected` | 2px | |
| マスの内側の余白 | `--space-1`、`--space-2` | 上下 4px、左右 8px | |
| 表の名前の文字 | `font.heading.medium` | 653 20px / 24px | 上 24px、下 8px |
| マウスを重ねた行 | `--color-background-neutral-subtle-hovered` | `#0515240F` | |
| 選んだ行 | `--color-background-selected` | `#E7F9FF` | マウスを重ねると `--color-background-selected-hovered` |
| フォーカス | `--color-border-focused`、`--border-width-focused` | 2px の枠 | |
| 読み込み中の中身 | `--opacity-loading` | 0.2 | Atlassian の `opacity.loading` |

## 根拠と出典

- [Atlassian Design System — Dynamic table（Usage）](https://atlassian.design/components/dynamic-table/usage)：使う場面、部分、アクセシビリティ、編集、削除、エラー
- [Atlassian Design System — Dynamic table（Examples）](https://atlassian.design/components/dynamic-table/examples)：読み込み中、空、横のはみ出し、マスのつなぎ、強く示す行、削除のあとのフォーカス、並べ替え、行の入れ替え、ページ送り、操作できる行
- Atlassian の `@atlaskit/dynamic-table` 19.3.10（`styled/*.compiled.css`）：文字、線、余白、行の色
- [WCAG 2.2 — 1.3.1 Info and Relationships](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html)：表の構造
- [WCAG 2.2 — 1.4.1 Use of Color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html)：色だけで伝えない

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-02 | 初版。Atlassian の Dynamic table をトレースした |
| 2026-12-03 | Atlassian と照合し、並べ替えの鍵、行の入れ替え、ページ送りの出方、操作できる行、関係する部品、削除後のフォーカスの理由を足した |
| 2026-12-03 | ブランドの色を Teal（`#0B7A8F`）にしたのに合わせ、ブランド・選択中・リンクの値を書き直した（[Color](/design/foundations/color/) の「ブランドの色は Teal」） |
