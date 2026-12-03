---
title: Avatar
nav: Avatar
lead: 人や、プロジェクトなどの実体を、小さな画像で表す。
order: 201
group: Images and icons
updated: 2026-12-03
---

## よい使い方

アバター（avatar）は、人や実体を一目で見分けるための小さな画像。形と大きさと印に意味があるので、場面に合うものを選ぶ。

### 形で、表すものの種類を分ける

人は円、AI のエージェントは六角形、プロジェクトやリポジトリなどほかの実体は四角にする。——Convention

| 形 | 表すもの |
|---|---|
| 円（circle） | 人 |
| 六角形（hexagon） | AI のエージェント |
| 四角（square） | プロジェクト、リポジトリ、スペースなどの実体 |

### 画像がないときは既定の画像を出す

画像はふつう本人が上げる。上がっていないときや読み込めないときは、既定の画像に置き換える。——Convention

### 押せないアバターにツールチップを付けない

押せない、または使えない状態のアバターにツールチップ（tooltip）を付けても、キーボードやスクリーンリーダーの利用者には届かない。ツールチップを付けるのは押せるときだけにし、中身はアバターの名前と同じにする。——Convention

## 詳細

### 部位は3つ

| 部位 | 位置 | 役割 |
|---|---|---|
| 本体（body） | 全体 | 人や実体の画像。円、四角、六角形のどれか |
| 状態（status） | 右上 | 文脈の情報を小さなアイコンで示す |
| 在席（presence） | 左下 | 人がいま連絡できるかを示す |

状態は在席より優先される。両方は同時に出さない。——Convention

| 印 | 種類 |
|---|---|
| 状態 | 承認（approved）、却下（declined）、鍵付き（locked）、注意（warning） |
| 在席 | 在席（online）、取り込み中（busy）、集中（focus）、不在（offline） |

### 大きさは場面で選ぶ

| 名前 | 大きさ | 使う場面 |
|---|---|---|
| xxsmall | 16 | 画面の中の付随情報（作業項目の担当者など）、ドロップダウンメニュー |
| small | 24 | 高さ 40px の入力欄のような狭い場所。四角はメニューの中 |
| medium | 32 | 円は更新の流れやコメント。四角は表でのプロジェクト一覧 |
| large | 40 | 円はページの題名の人（アカウント設定など）。四角はプロジェクトやスペースの題名 |
| xlarge | 96 | ページの中で大きく見せたいとき |
| xxlarge | 128 | さらに大きく見せたいとき（人の名簿など） |

xsmall はいまは 16px の古い名前として残っている。新しく使うときは xxsmall にする。——Convention

xsmall の名前は段階を踏んで変わる。いまの版では 16px は xxsmall、20px は仮の名前 `UNSAFE_xsmall` を使う。次の版で xsmall が 20px の正式な名前になり、その後 `UNSAFE_xsmall` はなくなる。ほかの部品（見出し、アイコン、スピナーなど）の xsmall は別物なので、いっしょに直さない。——Convention

### 使えない状態は避ける

使えないアバターは不透明度 40% で描く。ただし、使えない UI は何が起きたかを伝えず、キーボードでもたどれない。なるべく作らない。——Convention

### 文字と並べるときは Avatar item で包む

名前や状態などの文字をアバターの横に並べるときは、アバター項目（Avatar item）で包む。文字は主（primary text）と副（secondary text）の2段にでき、両方を組み合わせてよい（名前とメールアドレスなど）。入りきらない文字は、既定で末尾を省く。ただし役に立つ文字は、なるべく省かない。——Convention

### 読み込み中は Avatar skeleton を出す

アバターの読み込み中は、同じ形（円、四角、六角形）と大きさの骨組み（Avatar skeleton）を出す。色は既定で親の文字色を受け継ぐ。指定もでき、濃さは標準（normal）と強め（strong）の2段。くわしくは [Skeleton](/design/components/skeleton/)。——Convention

### 画像の代わりに中身を作れる

画像の代わりに、文字やアイコンを入れた独自のアバターを作れる（Avatar content）。そのときも大きさなどアバターの決まりはそのまま効く。——Convention

### アクセシビリティ

- 名前を代替テキストとして渡す。——Convention
- 飾りの画像（同じ情報が文字で横にある）なら、名前を空にして支援技術に読ませない。——Convention
- 名前、状態、在席のどれも持たないアバターは、意味がないので支援技術から隠れる。——Convention
- スマホでは、アバターを押すと詳しい情報が出る。——Convention

## 媒体ごとの違い

### Web・Wiki

いまの媒体では使わない。人や実体を画像で並べる場面ができたら、この決まりに従う。——Draft

### スライド

人を写真で示すときは、円で切り抜く。人は円、という決まりを当てはめる。——Draft

### 印刷する文書

使わない。

## 値

| 項目 | 値 | 補足 |
|---|---|---|
| 円の角丸 | `--radius-full` | |
| 四角の角丸（16〜24） | 2px（`--radius-2`） | Atlassian の `radius.xsmall` |
| 四角の角丸（32、40） | 3px | @atlaskit/avatar の値。トークンの段にない |
| 四角の角丸（96） | 6px（`radius.medium`） | `--radius-6` と同じ値 |
| 四角の角丸（128） | 12px（`radius.xlarge`） | `--radius-12` と同じ値 |
| 使えない状態 | 不透明度 0.4（`--opacity-disabled`） | Atlassian の `opacity.disabled` |

## 根拠と出典

- [Atlassian Design System — Avatar（Usage）](https://atlassian.design/components/avatar/usage)：形の使い分け、部位、アクセシビリティ
- [Atlassian Design System — Avatar（Examples）](https://atlassian.design/components/avatar/examples)：状態と在席の種類、大きさと場面、使えない状態、ツールチップ
- [Atlassian Design System — Avatar（Migration guide）](https://atlassian.design/components/avatar/migration-guide)：xsmall から xxsmall への移り変わり
- [Atlassian Design System — Avatar item](https://atlassian.design/components/avatar/avatar-item/examples)、[Avatar content](https://atlassian.design/components/avatar/avatar-content/examples)、[Avatar skeleton](https://atlassian.design/components/avatar/avatar-skeleton/examples)：文字との並べ方、独自の中身、読み込み中
- [@atlaskit/avatar 31.0.5](https://unpkg.com/@atlaskit/avatar@31.0.5/dist/es2019/avatar-sizes.js)：大きさと四角の角丸の値（`avatar-sizes.js`、`avatar-radius.js`）

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-02 | 初版。Atlassian の Avatar をトレースした |
| 2026-12-03 | Atlassian と照合し、xsmall の名前の移り変わり、Avatar item・Avatar skeleton・Avatar content の決まりを足した |
