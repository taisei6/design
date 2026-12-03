---
group: Color
title: Color palette
nav: Color palette
lead: 一緒に使える素の色の一覧。役割の名前（トークン）を使えない所で値が要るときと、ダークの色を選ぶときに見る。
order: 6.2
updated: 2026-12-03
---

## よい使い方

パレット（palette）は、互いになじむように選ばれた素の色の集まりである。役割の色（[Color](/design/foundations/color/)）は、どれもこの中の色を指している。

### ふだんはパレットから選ばない

色は役割の名前（`--color-text-subtle` など）で選ぶ。パレットの値を直接使うのは、役割の名前を使えない所だけにする。役割の名前で選べば、ダークへの切り替えも自動で済む。——Convention

### ダークの無彩色は、同じ番号で置き換える

無彩色には、明るいとき用の段階と、それに対応するダーク用の段階がある。明るいときの Neutral100 は、ダークでは DarkNeutral100 にあたる。番号をそろえれば、明るいテーマをダークに移せる。——Convention

### ダークの彩度のある色は、対称で選ぶ

彩度のある色の段は、100〜1000 の10段を半分に分けると、互いに鏡のように対応する。明るいときに 700 の色（ボタンなど）はダークで 400 に、明るいときに 100 の色（知らせの地など）はダークで 1000 にする。——Convention

対称はよい出発点で、ほとんどの場面に合う。合わない場面では、対応を変えてよい。役割の名前を使っていれば、この置き換えは自分でしなくてよい。——Convention

## 詳細

### 色の種類

パレットは、彩度のある色9色（ライム、赤、橙、黄、緑、ティール、青、紫、マゼンタ）と、明るいとき用の無彩色、ダーク用の無彩色でできている。無彩色には、不透明な色（solid）と、透ける色（alpha）がある。透ける色の名前は末尾に `A` が付く。赤と緑には、透ける段（`200A40`、`900A70`）もある。——Convention

段は 100〜1000 の10段に、250 と 850 を足した12段（赤と緑は透ける段を入れて14）。——Convention

### 名前を捧げた色

Red300 は Alexandria、Magenta300 は Rosie という人の記憶を残すために名前が捧げられている。——Convention

### 値の書き方

Atlassian のページは、どの色にも Hex と RGB の値を載せている。ここでは Hex だけを載せる。RGB は Hex から計算できる。8桁の Hex は、最後の2桁が不透明度である。——Draft

## 媒体ごとの違い

### Web・Wiki

役割の名前を使う。パレットの値を直接書かない。tokens.css には、役割が使う段だけを素の値（`--blue-700`、`--neutral-300a` など）として置いている。——Draft

### スライド

slides.css と tokens.css の役割の名前を使う。Figma で役割の名前が使えず、値を直接入れるときだけ、この表の値を使う。——Draft

### 印刷する文書

明るいときの値だけを使う。——Convention

## 値

値は @atlaskit/tokens 20.15.0 の `palette.js` から取った。Atlassian のページの一覧と、名前も数も同じである。

### 彩度のある色

| 段 | ライム（Lime） | 赤（Red） | 橙（Orange） |
|---|---|---|---|
| 100 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#EFFFD6"></span>`#EFFFD6` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#FFECEB"></span>`#FFECEB` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#FFF5DB"></span>`#FFF5DB` |
| 200 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#D3F1A7"></span>`#D3F1A7` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#FFD5D2"></span>`#FFD5D2` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#FCE4A6"></span>`#FCE4A6` |
| 200A40 | — | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#FFD5D266"></span>`#FFD5D266` | — |
| 250 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#BDE97C"></span>`#BDE97C` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#FFB8B2"></span>`#FFB8B2` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#FBD779"></span>`#FBD779` |
| 300 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#B3DF72"></span>`#B3DF72` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#FD9891"></span>`#FD9891` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#FBC828"></span>`#FBC828` |
| 400 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#94C748"></span>`#94C748` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#F87168"></span>`#F87168` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#FCA700"></span>`#FCA700` |
| 500 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#82B536"></span>`#82B536` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#F15B50"></span>`#F15B50` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#F68909"></span>`#F68909` |
| 600 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#6A9A23"></span>`#6A9A23` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#E2483D"></span>`#E2483D` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#E06C00"></span>`#E06C00` |
| 700 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#5B7F24"></span>`#5B7F24` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#C9372C"></span>`#C9372C` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#BD5B00"></span>`#BD5B00` |
| 800 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#4C6B1F"></span>`#4C6B1F` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#AE2E24"></span>`#AE2E24` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#9E4C00"></span>`#9E4C00` |
| 850 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#3F5224"></span>`#3F5224` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#872821"></span>`#872821` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#7A3B00"></span>`#7A3B00` |
| 900 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#37471F"></span>`#37471F` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#5D1F1A"></span>`#5D1F1A` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#693200"></span>`#693200` |
| 900A70 | — | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#5D1F1AB2"></span>`#5D1F1AB2` | — |
| 1000 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#28311B"></span>`#28311B` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#42221F"></span>`#42221F` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#3A2C1F"></span>`#3A2C1F` |

| 段 | 黄（Yellow） | 緑（Green） | ティール（Teal） |
|---|---|---|---|
| 100 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#FEF7C8"></span>`#FEF7C8` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#DCFFF1"></span>`#DCFFF1` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#E7F9FF"></span>`#E7F9FF` |
| 200 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#F5E989"></span>`#F5E989` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#BAF3DB"></span>`#BAF3DB` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#C6EDFB"></span>`#C6EDFB` |
| 200A40 | — | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#BAF3DB66"></span>`#BAF3DB66` | — |
| 250 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#EFDD4E"></span>`#EFDD4E` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#97EDC9"></span>`#97EDC9` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#B1E4F7"></span>`#B1E4F7` |
| 300 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#EED12B"></span>`#EED12B` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#7EE2B8"></span>`#7EE2B8` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#9DD9EE"></span>`#9DD9EE` |
| 400 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#DDB30E"></span>`#DDB30E` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#4BCE97"></span>`#4BCE97` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#6CC3E0"></span>`#6CC3E0` |
| 500 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#CF9F02"></span>`#CF9F02` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#2ABB7F"></span>`#2ABB7F` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#42B2D7"></span>`#42B2D7` |
| 600 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#B38600"></span>`#B38600` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#22A06B"></span>`#22A06B` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#2898BD"></span>`#2898BD` |
| 700 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#946F00"></span>`#946F00` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#1F845A"></span>`#1F845A` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#227D9B"></span>`#227D9B` |
| 800 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#7F5F01"></span>`#7F5F01` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#216E4E"></span>`#216E4E` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#206A83"></span>`#206A83` |
| 850 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#614A05"></span>`#614A05` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#19573D"></span>`#19573D` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#1A5265"></span>`#1A5265` |
| 900 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#533F04"></span>`#533F04` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#164B35"></span>`#164B35` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#164555"></span>`#164555` |
| 900A70 | — | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#164B35B2"></span>`#164B35B2` | — |
| 1000 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#332E1B"></span>`#332E1B` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#1C3329"></span>`#1C3329` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#1E3137"></span>`#1E3137` |

| 段 | 青（Blue） | 紫（Purple） | マゼンタ（Magenta） |
|---|---|---|---|
| 100 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#E9F2FE"></span>`#E9F2FE` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#F8EEFE"></span>`#F8EEFE` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#FFECF8"></span>`#FFECF8` |
| 200 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#CFE1FD"></span>`#CFE1FD` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#EED7FC"></span>`#EED7FC` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#FDD0EC"></span>`#FDD0EC` |
| 250 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#ADCBFB"></span>`#ADCBFB` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#E3BDFA"></span>`#E3BDFA` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#FCB6E1"></span>`#FCB6E1` |
| 300 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#8FB8F6"></span>`#8FB8F6` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#D8A0F7"></span>`#D8A0F7` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#F797D2"></span>`#F797D2` |
| 400 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#669DF1"></span>`#669DF1` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#C97CF4"></span>`#C97CF4` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#E774BB"></span>`#E774BB` |
| 500 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#4688EC"></span>`#4688EC` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#BF63F3"></span>`#BF63F3` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#DA62AC"></span>`#DA62AC` |
| 600 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#357DE8"></span>`#357DE8` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#AF59E1"></span>`#AF59E1` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#CD519D"></span>`#CD519D` |
| 700 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#1868DB"></span>`#1868DB` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#964AC0"></span>`#964AC0` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#AE4787"></span>`#AE4787` |
| 800 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#1558BC"></span>`#1558BC` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#803FA5"></span>`#803FA5` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#943D73"></span>`#943D73` |
| 850 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#144794"></span>`#144794` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#673286"></span>`#673286` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#77325B"></span>`#77325B` |
| 900 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#123263"></span>`#123263` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#48245D"></span>`#48245D` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#50253F"></span>`#50253F` |
| 1000 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#1C2B42"></span>`#1C2B42` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#35243F"></span>`#35243F` | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#3D2232"></span>`#3D2232` |

### 明るいときの無彩色

不透明な色。

| 名前 | 値 |
|---|---|
| Neutral0 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#FFFFFF"></span>`#FFFFFF` |
| Neutral100 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#F8F8F8"></span>`#F8F8F8` |
| Neutral200 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#F0F1F2"></span>`#F0F1F2` |
| Neutral300 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#DDDEE1"></span>`#DDDEE1` |
| Neutral400 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#B7B9BE"></span>`#B7B9BE` |
| Neutral500 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#8C8F97"></span>`#8C8F97` |
| Neutral600 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#7D818A"></span>`#7D818A` |
| Neutral700 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#6B6E76"></span>`#6B6E76` |
| Neutral800 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#505258"></span>`#505258` |
| Neutral900 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#3B3D42"></span>`#3B3D42` |
| Neutral1000 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#292A2E"></span>`#292A2E` |
| Neutral1100 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#1E1F21"></span>`#1E1F21` |
| Neutral1200 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#000000"></span>`#000000` |

透ける色。

| 名前 | 値 |
|---|---|
| Neutral100A | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#17171708"></span>`#17171708` |
| Neutral200A | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#0515240F"></span>`#0515240F` |
| Neutral300A | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#0B120E24"></span>`#0B120E24` |
| Neutral400A | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#080F214A"></span>`#080F214A` |
| Neutral500A | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#050C1F75"></span>`#050C1F75` |

### ダークの無彩色

不透明な色。

| 名前 | 値 |
|---|---|
| DarkNeutral-100 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#111213"></span>`#111213` |
| DarkNeutral0 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#18191A"></span>`#18191A` |
| DarkNeutral100 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#1F1F21"></span>`#1F1F21` |
| DarkNeutral200 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#242528"></span>`#242528` |
| DarkNeutral250 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#2B2C2F"></span>`#2B2C2F` |
| DarkNeutral300 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#303134"></span>`#303134` |
| DarkNeutral350 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#3D3F43"></span>`#3D3F43` |
| DarkNeutral400 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#4B4D51"></span>`#4B4D51` |
| DarkNeutral500 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#63666B"></span>`#63666B` |
| DarkNeutral600 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#7E8188"></span>`#7E8188` |
| DarkNeutral700 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#96999E"></span>`#96999E` |
| DarkNeutral800 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#A9ABAF"></span>`#A9ABAF` |
| DarkNeutral900 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#BFC1C4"></span>`#BFC1C4` |
| DarkNeutral1000 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#CECFD2"></span>`#CECFD2` |
| DarkNeutral1100 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#E2E3E4"></span>`#E2E3E4` |
| DarkNeutral1200 | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#FFFFFF"></span>`#FFFFFF` |

透ける色。

| 名前 | 値 |
|---|---|
| DarkNeutral-100A | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#01040475"></span>`#01040475` |
| DarkNeutral100A | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#BDBDBD0A"></span>`#BDBDBD0A` |
| DarkNeutral200A | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#CECED912"></span>`#CECED912` |
| DarkNeutral250A | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#D9DAE71A"></span>`#D9DAE71A` |
| DarkNeutral300A | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#E3E4F21F"></span>`#E3E4F21F` |
| DarkNeutral350A | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#E8EDFD2E"></span>`#E8EDFD2E` |
| DarkNeutral400A | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#E5E9F640"></span>`#E5E9F640` |
| DarkNeutral500A | <span style="display:inline-block;width:0.9em;height:0.9em;margin-right:6px;vertical-align:-0.1em;border:1px solid var(--color-border);background:#E9F0FB5C"></span>`#E9F0FB5C` |

## 根拠と出典

- [Atlassian Design System — Color palette](https://atlassian.design/foundations/color/color-palette)：パレットの色と段、明るいとき用とダーク用の無彩色、ダークの色の選び方（同じ番号、対称）、名前を捧げた色
- [Atlassian Design System — Color](https://atlassian.design/foundations/color)：トークンを使わないときはパレットの値を見る
- [@atlaskit/tokens 20.15.0](https://www.npmjs.com/package/@atlaskit/tokens)（Apache-2.0）：`dist/esm/artifacts/palettes-raw/palette.js` の値

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の Color palette をトレースした |
