---
group: Content/Designing messages
title: Warning messages
nav: Warning messages
lead: 注意の知らせは、データが消えたりエラーになったりしうる変化を、前もって伝える。
order: 3.54
updated: 2026-12-03
---

注意の知らせは、読む人が操作する前に出る。この点で、操作の後に出るエラーの知らせ（[Error messages](/design/foundations/content/designing-messages/error-messages/)）と違う。大きな変化やデータが消えるおそれを示し、起こりうる問題に目を向けさせる。読む人の操作が要ることも、要らないこともある。

## よい使い方

### 1語1語を生かし、関係のない細部を書かない

たいていの人は、文を全部読まずに拾い読みする。だから、どの語にも役目を持たせ、関係のない細部は書かない。——Convention

### 知らせるが、怖がらせない

操作の前に出るなら、その操作をするとどうなるかをはっきり伝える。急ぎの度合いを正しく伝え、どう応じればよいかがわかるようにする。——Convention

### 問題になりうる場面では、遊び心を入れない

たとえば、メンバーを足すと料金が上がるときは、足す前に知らせ、すべてを知ったうえで考え直す機会を出す。こうした場面に遊び心は入れない。——Convention

| よい例 | 避ける例 |
|---|---|
| 料金が上がる場合がある | さあ、払う時間だ！ |

日本語の例は、Atlassian の英語の例を読み替えたもの。——Draft

### 読む人を責めない

アプリの問題を、読む人のせいにしない。英語では you're でなく we're を主語にする。——Convention

| よい例 | 避ける例 |
|---|---|
| 接続がうまくいかない状態が続いている | あなたの接続が切れた |

日本語の例は、Atlassian の英語の例を読み替えたもの。——Draft

## 詳細

### 題名

- 題名を付けるかは、使う部品で決まる。——Convention
- 題名だけ読んでも何が起きているかわかる、拾い読みしやすい題名にする。——Convention
- 題名で、何をすればよいかを説明しない。——Convention
- 英語では、冠詞を除いてできれば3〜4語にする。文字数の上限は使う部品で決まる。——Convention
- 文頭だけを大文字にし（sentence case）、合う約物を付ける。——Convention

### 本文

- 注意の理由と起こりうる問題、どう動けばよいか、動かないとどうなるかを書く。——Convention
- 理由がわからないときは、作らない。うまくいかなかったことだけを伝え、できることを示す。——Convention
- 題名と同じことを繰り返さない。——Convention
- 1〜2文にする。——Convention
- 詳しい情報を、別の場所に見に行かせない。避けられないときは、サポートの文書へのリンクにする。——Convention

### 行動のボタン（CTA）

- 選ばせるときは、「完了」のようなあいまいな語でなく、「保存」「削除」「作成」のような、何をするかを表す動詞にする。——Convention
- 閉じる・やめるという選択肢を置き、やめてもよいと安心させる。——Convention
- ボタンの言葉は1〜2語にする。——Convention

### 声と調子

読んだ人が、知らされ、支えられ、安心できるようにする。次の原則を使う（[Voice and tone](/design/foundations/content/voice-and-tone/)）。——Convention

- **知らせて、信頼を得る**：知らせるが、怖がらせない。操作の前に出るなら、その操作でどうなるかをはっきり伝える。——Convention
- **道のりを励ます**：どの道を選べばよいかを、はっきり、短く勧める。できれば、ほかの道も示す。——Convention
- **期待に応えて、満たす**：人らしく、自然で、わかりやすい言葉にする。読む人に詳しい知識があると決めつけずに、状況を説明する。——Convention

### 書き方の型

どんな注意にするかは、危険の大きさ、結果、どれだけ差し迫っているかで変わる。知らせが出る文脈を考えて選ぶ。——Convention

- **気づかせる**：すぐに動かなくてよい状態や、起こりうる問題に気づかせる。状態や問題、その影響と大事さを書き、知らせを閉じるボタンを置く。——Convention
- **差し迫った問題を示す**：問題を防ぐために、すぐ動く必要があるとき。何をすべきか、どんな状態でなぜ大事かを書き、選択肢ごとにボタンを置く。いつまでに変えればよいかの期限を示す。慌てさせて、急いで変えさせない。——Convention
- **危険な操作を確かめる**：続けるかを尋ね、続けないほうがよい理由があれば書く。続けるボタンとやめるボタンを置く。その操作が簡単に取り消せるかも伝える。題名は「危険な操作」のような名詞だけでなく、「危険な操作を確かめる」のように、何をするかがわかる形にする。——Convention

| よい例 | 避ける例 |
|---|---|
| 支払いの情報が必要だ | アカウントを閉じる |

日本語の例は、Atlassian の「気づかせる」の英語の例を読み替えたもの。——Draft

### 使う部品

[Banner](/design/components/banner/)、[Flag](/design/components/flag/)、[Inline message](/design/components/inline-message/)、[Modal dialog](/design/components/modal-dialog/)、[Section message](/design/components/section-message/)。——Convention

### アクセシビリティ

- 知らせの中の絵や記号には、代替テキストを付ける。——Convention
- 専門用語を避け、易しい言葉で書く。——Convention
- リンクの文字は、できるだけ具体的にする。——Convention
- 大事な情報が目に入るよう、拾い読みしやすく書く。——Convention

## 媒体ごとの違い

### Web・Wiki

注意の注記の箱（[Section message](/design/components/section-message/) の warning）で書くときに従う。ほかの部品は、いまの媒体では使わない。アプリを作るときに従う。——Draft

### スライド

注意の注記の箱を囲みとして使うときに従う。——Draft

### 印刷する文書

Web・Wiki と同じ。——Draft

## 値

このページで使う値はない。色は `--color-background-warning` などの注意の役割を使う（[Color](/design/foundations/color/)）。

## 根拠と出典

- [Atlassian Design System — Warning messages](https://atlassian.design/foundations/content/designing-messages/warning-messages)

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Warning messages をトレースした |
