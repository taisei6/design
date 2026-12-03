---
group: Color
title: Accents
nav: Accents
lead: 意味を持たない色。付箋、色を選ぶ部品、プロジェクトのアイコンのように、色で見分けたり分けたりするだけの所に使う。
order: 6.1
updated: 2026-12-03
---

## よい使い方

意味のない色（accent）は、成功や注意のような役割の色と違い、読む人に何の意味も伝えない。使う人が自分の中身に色を選ぶ所（色を選ぶ部品）や、色で中身を分類する所に使う。

### 入れ替えても困らない色だけを accent にする

accent を使うか迷ったら、その色をほかの色に替えても、使い心地や意味が変わらないかを考える。変わらないなら accent にする。たくさんある色の1つにすぎない場面が、それにあたる。——Convention

### 意味のある色を accent で塗らない

情報、注意、成功のように、私たちの色の役割で意味が決まっている場面には accent を使わない。役割の色（[Color](/design/foundations/color/) の「役割の一覧」）を使う。——Convention

### 黄色の accent は避ける

黄色の accent は、文字やアイコンにすると差を出すために茶色に近くなる。黄色の代わりに橙などを使う。——Convention

文中のハイライトの黄色（[Color](/design/foundations/color/) の「文中のハイライト」）は地にだけ使い、文字はふつうの色のままなので、この決まりの対象にしない。——Draft

### accent は同じ色どうしで組む

accent の地に置く文字、アイコン、線は、地と同じ色の仲間から選ぶ。たとえば紫の地に緑の文字を置かない。色が混ざると、まとまりが崩れる。——Convention

### 薄い accent の地には縁を付ける

薄い accent の地（`subtler` など）で 3:1 の差が要るときは、同じ色の accent の線（`color.border.accent.*`）で縁を付ける。濃い地（`bolder`）は、それだけで差が足りる。グラフには accent ではなく、グラフ用の色（[Data visualization](/design/foundations/color/data-visualization-color/)、[Figures](/design/tk/figures/)）を使う。——Convention

## 詳細

### 色は10色

accent の色は、青、ティール（teal）、緑、ライム（lime）、黄、紫、マゼンタ（magenta）、赤、橙、灰の10色。どの色にも、地、文字、線、アイコンに塗る名前がある。——Convention

### accent の強さと組み合わせ

accent には強さの段がいくつかある。段は、見た目の階層を作るためにも、使う人が選べる色を増やすためにも使える。——Convention

| 塗る所 | 段 |
|---|---|
| 地（`color.background.accent.*`） | 4段：`subtlest`、`subtler`、`subtle`、`bolder` |
| 文字（`color.text.accent.*`） | 2段：ふつう、`bolder` |
| アイコン（`color.icon.accent.*`） | Atlassian のページでは2段：ふつう、`bolder` |

地と文字は、次の組み合わせなら明るさの差が足りる。——Convention

| 地 | 上に置ける文字・アイコン |
|---|---|
| `subtlest`、`subtler` | ふつう、`bolder` |
| `subtle` | `bolder` |
| `bolder` | 反転（`inverse`） |

この組み合わせから外れるときは、明るさの差を自分で確かめる。——Standard

アイコンの段について：Atlassian のページはアイコンも2段と書いているが、@atlaskit/tokens 20.15.0 にあるのは `color.icon.accent.〈色〉` の1段だけで、`bolder` はない。アイコンを濃くしたいときの決まりは、Atlassian に書いていないので決めない。——Draft

## 媒体ごとの違い

### Web・Wiki

上のとおり。文中のハイライトの地には `--color-background-accent-yellow-subtler` を使う（[Color](/design/foundations/color/) の「文中のハイライト」）。——Draft

### スライド

上のとおり。グラフの色は [Data visualization](/design/foundations/color/data-visualization-color/) と [Figures](/design/tk/figures/) に従い、accent を使わない。——Draft

### 印刷する文書

明るい値だけを使う。——Convention

## 値

値は @atlaskit/tokens 20.15.0 から取った。地・文字・アイコン・縁の色は、どれも tokens.css にある（2026-12-03 に足した）。名前は `color.background.accent.blue.subtlest` → `--color-background-accent-blue-subtlest` のように読み替える。

地には、マウスを重ねたとき（`hovered`）と押したとき（`pressed`）の値もある。ここには載せない。

#### 地（明るいとき）

| 色 | `subtlest` | `subtler` | `subtle` | `bolder` |
|---|---|---|---|---|
| 青（blue） | `#E9F2FE` | `#CFE1FD` | `#669DF1` | `#1868DB` |
| ティール（teal） | `#E7F9FF` | `#C6EDFB` | `#6CC3E0` | `#227D9B` |
| 緑（green） | `#DCFFF1` | `#BAF3DB` | `#4BCE97` | `#1F845A` |
| ライム（lime） | `#EFFFD6` | `#D3F1A7` | `#94C748` | `#5B7F24` |
| 黄（yellow） | `#FEF7C8` | `#F5E989` | `#EED12B` | `#946F00` |
| 紫（purple） | `#F8EEFE` | `#EED7FC` | `#C97CF4` | `#964AC0` |
| マゼンタ（magenta） | `#FFECF8` | `#FDD0EC` | `#E774BB` | `#AE4787` |
| 赤（red） | `#FFECEB` | `#FFD5D2` | `#F87168` | `#C9372C` |
| 橙（orange） | `#FFF5DB` | `#FCE4A6` | `#FCA700` | `#BD5B00` |
| 灰（gray） | `#F0F1F2` | `#DDDEE1` | `#8C8F97` | `#6B6E76` |

#### 地（ダーク）

| 色 | `subtlest` | `subtler` | `subtle` | `bolder` |
|---|---|---|---|---|
| 青（blue） | `#1C2B42` | `#123263` | `#1558BC` | `#669DF1` |
| ティール（teal） | `#1E3137` | `#164555` | `#206A83` | `#6CC3E0` |
| 緑（green） | `#1C3329` | `#164B35` | `#216E4E` | `#4BCE97` |
| ライム（lime） | `#28311B` | `#37471F` | `#4C6B1F` | `#94C748` |
| 黄（yellow） | `#332E1B` | `#533F04` | `#7F5F01` | `#DDB30E` |
| 紫（purple） | `#35243F` | `#48245D` | `#803FA5` | `#C97CF4` |
| マゼンタ（magenta） | `#3D2232` | `#50253F` | `#943D73` | `#E774BB` |
| 赤（red） | `#42221F` | `#5D1F1A` | `#AE2E24` | `#F87168` |
| 橙（orange） | `#3A2C1F` | `#693200` | `#9E4C00` | `#FCA700` |
| 灰（gray） | `#303134` | `#4B4D51` | `#63666B` | `#96999E` |

#### 文字

| 色 | ふつう（明るいとき） | ふつう（ダーク） | `bolder`（明るいとき） | `bolder`（ダーク） |
|---|---|---|---|---|
| 青（blue） | `#1558BC` | `#8FB8F6` | `#123263` | `#CFE1FD` |
| ティール（teal） | `#206A83` | `#9DD9EE` | `#164555` | `#C6EDFB` |
| 緑（green） | `#216E4E` | `#7EE2B8` | `#164B35` | `#BAF3DB` |
| ライム（lime） | `#4C6B1F` | `#B3DF72` | `#37471F` | `#D3F1A7` |
| 黄（yellow） | `#7F5F01` | `#EED12B` | `#533F04` | `#F5E989` |
| 紫（purple） | `#803FA5` | `#D8A0F7` | `#48245D` | `#EED7FC` |
| マゼンタ（magenta） | `#943D73` | `#F797D2` | `#50253F` | `#FDD0EC` |
| 赤（red） | `#AE2E24` | `#FD9891` | `#5D1F1A` | `#FFD5D2` |
| 橙（orange） | `#9E4C00` | `#FBC828` | `#693200` | `#FCE4A6` |
| 灰（gray） | `#505258` | `#A9ABAF` | `#1E1F21` | `#E2E3E4` |

#### アイコン

| 色 | 明るいとき | ダーク |
|---|---|---|
| 青（blue） | `#357DE8` | `#4688EC` |
| ティール（teal） | `#2898BD` | `#42B2D7` |
| 緑（green） | `#22A06B` | `#2ABB7F` |
| ライム（lime） | `#6A9A23` | `#82B536` |
| 黄（yellow） | `#B38600` | `#EED12B` |
| 紫（purple） | `#AF59E1` | `#BF63F3` |
| マゼンタ（magenta） | `#CD519D` | `#DA62AC` |
| 赤（red） | `#C9372C` | `#E2483D` |
| 橙（orange） | `#E06C00` | `#F68909` |
| 灰（gray） | `#7D818A` | `#7E8188` |

#### 線

| 色 | ふつう（明るいとき） | ふつう（ダーク） | `subtle`（明るいとき） | `subtle`（ダーク） |
|---|---|---|---|---|
| 青（blue） | `#357DE8` | `#4688EC` | `#8FB8F6` | `#1558BC` |
| ティール（teal） | `#2898BD` | `#42B2D7` | `#9DD9EE` | `#206A83` |
| 緑（green） | `#22A06B` | `#2ABB7F` | `#7EE2B8` | `#216E4E` |
| ライム（lime） | `#6A9A23` | `#82B536` | `#B3DF72` | `#4C6B1F` |
| 黄（yellow） | `#B38600` | `#CF9F02` | `#EED12B` | `#7F5F01` |
| 紫（purple） | `#AF59E1` | `#BF63F3` | `#D8A0F7` | `#803FA5` |
| マゼンタ（magenta） | `#CD519D` | `#DA62AC` | `#F797D2` | `#943D73` |
| 赤（red） | `#E2483D` | `#F15B50` | `#FD9891` | `#AE2E24` |
| 橙（orange） | `#E06C00` | `#F68909` | `#FBC828` | `#9E4C00` |
| 灰（gray） | `#7D818A` | `#7E8188` | `#B7B9BE` | `#4B4D51` |

## 根拠と出典

- [Atlassian Design System — Accents](https://atlassian.design/foundations/color/accents)：10色、入れ替えても困らない色に使う、強さの段、組み合わせ、黄色を避ける、縁、同じ色どうし
- [@atlaskit/tokens 20.15.0](https://www.npmjs.com/package/@atlaskit/tokens)（Apache-2.0）：`dist/esm/artifacts/themes/atlassian-light.js` と `atlassian-dark.js` の値
- [WCAG 2.2 — 1.4.3 Contrast、1.4.11 Non-text Contrast](https://www.w3.org/TR/WCAG22/)：文字と地、縁の明るさの差

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-02 | [Color](/design/foundations/color/) に、accent の強さと組み合わせ、同じ色どうし、縁、黄色を避けることを書いた |
| 2026-12-03 | 初版。Atlassian の Accents をトレースし、Color から accent の決まりを移した。10色、使う場面、強さの段、値を足した |
