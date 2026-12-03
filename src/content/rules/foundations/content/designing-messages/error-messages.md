---
group: Content/Designing messages
title: Error messages
nav: Error messages
lead: エラーの知らせは、起きた問題を伝え、次に何をすればよいかを示す。
order: 3.52
updated: 2026-12-03
---

エラーの知らせは、読む人が操作した後に出る。この点で、操作の前に出る注意の知らせ（[Warning messages](/design/foundations/content/designing-messages/warning-messages/)）と違う。何が起きたか、その結果どうなるか、先へ進むには何をすればよいかに目を向けさせる。なぜ起きたか、また起きるかを添えてもよい。

## よい使い方

### 1語1語を生かし、関係のない細部を書かない

たいていの人は、文を全部読まずに拾い読みする。だから、どの語にも役目を持たせ、関係のない細部は書かない。——Convention

### 原因、問題、取るべき行動を書く

本文には、エラーの理由と問題、どう動けばよいか、動かないとどうなるかを書く。——Convention

### 理由がわからないときは、作らない

エラーの理由がわからないときは、理由をこしらえない。うまくいかなかったことだけを伝え、できることを示す。——Convention

### 「すみません」と「お願いします」を避ける

謝ると、エラーが実際より重く見え、かえって悪くなる。「お願いします」と書くと、知らせの重みが薄れ、必ずすべき手順を、してもしなくてもよいものと受け取られる。重く、取り返しのつかない結果になるエラーでない限り、こうした丁寧な言葉は足さない。——Convention

## 詳細

### 題名

- 題名を付けるかは、使う部品で決まる。——Convention
- 題名だけ読んでも何が起きたかわかる、拾い読みしやすい題名にする。——Convention
- 題名で、何をすればよいかを説明しない。——Convention
- 英語では、冠詞を除いてできれば3〜4語にする。文字数の上限は使う部品で決まる。——Convention
- 文頭だけを大文字にし（sentence case）、合う約物を付ける。——Convention

### 本文

- 題名と同じことを繰り返さない。——Convention
- 1〜2文にする。——Convention
- 技術的な情報を書かない。別の場所を見に行かせない。避けられないときは、サポートの文書へのリンクにする。——Convention

### 行動のボタン（CTA）

- 選ばせるときは、「OK」のようなあいまいな語でなく、「保存」「削除」「作成」のような、何をするかを表す動詞にする。——Convention
- 閉じる・やめるという選択肢を置き、やめてもよいと安心させる。——Convention
- ボタンの言葉は1〜2語にする。——Convention

### 声と調子

エラーは、少なくとも苛立たしく、悪ければ取り返しのつかない、重い場面だ。仕事に関わるときは特にそうだ。読む人が支えられ、安心できるように、思いやりと気配りを持って伝える。急ぎの度合いを正しく伝えると、どう応じればよいかがわかる。次の原則を使う（[Voice and tone](/design/foundations/content/voice-and-tone/)）。——Convention

- **知らせて、信頼を得る**：アプリの中で何が起きているかを、正直に、はっきり伝える。読む人は初めてか、迷っているかもしれない。大胆さを抑え、何をすればよいかを具体的に示す。エラーを、教える機会にする。なぜそうなったか、次にどう避けるかを伝える。——Convention
- **道のりを励ます**：いつも同じように頼れる書き方にする。問題だけを書いて、解決や先へ進む道を示さない知らせにしない。なるべく次の一歩に重心を置き、否定的な語を避ける。主語は you でなく we にする。人と問題を結びつけると、責められていると感じさせるからだ。——Convention
- **期待に応えて、満たす**：速く、漏れのない答え、手引き、操作、手順を出す。要ることを伝えたら、邪魔をしない。——Convention

日本語では、主語を省くか「こちら」「アプリ」を主語にして、読む人を責める形にしない。——Draft

### 書き方の型

エラーの原因や解決が2つ以上あるときは、次の型を使う。——Convention

- **注意とエラーを分ける**：エラーは、すでに起きた問題を知らせる。注意は、これから問題になりうる状態を知らせる。言葉、見た目、手がかりで、読む人が道のりのどこにいるかを分ける。——Convention
- **予備の解決を出す**：1文目には、いちばんありそうな原因か、いちばん簡単な解決を書く。2文目には、エラーが続くときの予備の解決（サポートに問い合わせる、など）を書く。エラーを、信頼と安心を生む機会に変える。——Convention
- **情報を少しずつ見せる**：行き止まりのときは、短く優しい言葉から始める。同じエラーがまた起きるときだけ、事情や詳細を足す。——Convention

### 使う部品

[Flag](/design/components/flag/)、[Inline message](/design/components/inline-message/)、[Modal dialog](/design/components/modal-dialog/)、[Section message](/design/components/section-message/)。——Convention

### アクセシビリティ

- 知らせの中の絵や記号には、代替テキストを付ける。——Convention
- 専門用語を避け、易しい言葉で書く。——Convention
- リンクの文字は、できるだけ具体的にする。——Convention
- 大事な情報が目に入るよう、拾い読みしやすく書く。——Convention

## 媒体ごとの違い

### Web・Wiki

いまの媒体では、操作の後に出るエラーはない。危険の注記の箱（[Section message](/design/components/section-message/) の danger）で問題を知らせるときは、題名、本文、声と調子の決まりに従う。ほかの部品はアプリを作るときに従う。——Draft

### スライド

使わない。——Draft

### 印刷する文書

Web・Wiki と同じ。——Draft

## 値

このページで使う値はない。色は `--color-background-danger` などの危険の役割を使う（[Color](/design/foundations/color/)）。

## 根拠と出典

- [Atlassian Design System — Error messages](https://atlassian.design/foundations/content/designing-messages/error-messages)

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Error messages をトレースした |
