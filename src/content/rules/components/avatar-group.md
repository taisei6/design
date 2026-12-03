---
title: Avatar group
nav: Avatar group
lead: いくつものアバターを、重ねるか格子に並べて、ひとまとまりで見せる。
order: 202
group: Images and icons
updated: 2026-12-03
---

## よい使い方

アバターの群（avatar group）は、関わる人や実体の集まりを小さな場所で見せる部品。並べ方は2つ。数が多いときは一部を「+N」にまとめる。

### 並べ方は「重ねる」と「格子」の2つ

重ねる（stack）は横一列に少し重ねて並べる。格子（grid）は行と列に並べる。——Convention

### 重ねるときは5つまで、中か小のアバターで

重ねる並べ方には、5つまでを見せる。それより多いときは、残りを「+N」の1つにまとめる（N は見せていない数）。大きいアバターでは重ねない。中（medium）か小（small）だけにする。——Convention

### 格子は3行まで

格子では11まで見せ、12を超えるときは残りを「+N」にまとめる。行は3行までにする。——Convention

## 詳細

### ふるまい

| 並べ方 | 「+N」に触れたとき | 1つのアバターに触れたとき |
|---|---|---|
| 重ねる | 隠れている人の名前がドロップダウンメニューで出る | ツールチップなどで状態が変わる |
| 格子 | すべてのアバターが一覧で出る | ツールチップなどで状態が変わる |

見せる数の上限は変えられる（`maxCount`）。——Convention

### 使える大きさ

大きさは [Avatar](/design/components/avatar/) と同じ。ただし xsmall は小さすぎて要素を正しく描けないので、群では使えない。16px と 20px はどちらも使えず、small、medium、large、xlarge、xxlarge のどれかにする。——Convention

### 縁の色は変えられる

アバターの縁の色は変えられる。CSS の `border-color` に使える色なら何でもよい。——Convention

### アクセシビリティ

- 一つひとつのアバターに代替テキストを付ける。人、プロジェクト、スペース、グループ、リポジトリのどれでも同じ。——Convention
- 群全体に、何の一覧かを表す名前を付ける。たとえば名前が「チームのメンバー」で5人なら、「チームのメンバーの一覧、5項目」と読み上げられる。——Convention
- 1つのページに群が2つ以上あるときは、それぞれに別の名前を付ける。——Convention

### 関係する部品

- [Avatar](/design/components/avatar/)：群の一つひとつ。
- [Avatar item](/design/components/avatar/avatar-item/)：一つひとつのアバターを包む部品。
- 在席（presence）：アバターの状態を示す印。
- [Avatar skeleton](/design/components/avatar/avatar-skeleton/)：読み込み中の姿。——Convention

## 媒体ごとの違い

### Web・Wiki

いまの媒体では使わない。アプリを作るときに従う。——Draft

### スライド

共著者などの写真を並べるときは、横一列か格子にし、多すぎるときは「+N」でまとめる考え方を使う。——Draft

### 印刷する文書

使わない。

## 値

群だけの値はない。大きさと角丸は [Avatar](/design/components/avatar/) の値を使う。

## 根拠と出典

- [Atlassian Design System — Avatar group（Usage）](https://atlassian.design/components/avatar-group/usage)：重ねると格子、上限の数、アクセシビリティ
- [Atlassian Design System — Avatar group（Examples）](https://atlassian.design/components/avatar-group/examples)：上限の変え方、縁の色、xsmall が使えないこと
- [Atlassian Design System — Avatar（Migration guide）](https://atlassian.design/components/avatar/migration-guide)：群で使えない大きさ

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-02 | 初版。Atlassian の Avatar group をトレースした |
| 2026-12-03 | Atlassian と照合し、使えない大きさ（16px と 20px）、縁の色、関係する部品を足した |
