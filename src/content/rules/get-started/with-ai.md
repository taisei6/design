---
title: With AI
nav: With AI
lead: AI のエージェントに、デザインシステムの文脈を渡す道具。スキル、CLI、MCP サーバー。
order: 6
updated: 2026-12-03
---

Atlassian は、AI のエージェントがデザインシステムに沿って作れるように、3つの道具を出している。社内向けのスキル（skills）と、だれでも使える CLI と MCP サーバーだ。

私たちの AI（Claude Code、Codex）は、スキルの代わりにこのルールブックを読んで作る。読み方は [How to use](/design/tk/usage/) に書いた。このページでは、Atlassian の決まりを写し、私たちとの対応だけを添える。

## よい使い方

### エージェントには、くり返し使える文脈を渡す

Atlassian は、デザインシステムの知識をスキルにまとめ、リポジトリに入れる。そのプロジェクトで働くどのエージェントも、同じ文脈を使える。自分だけに入れることもできる。——Convention

### 仕事に合うスキルだけを選ぶ

スキルは、いまの作業に合うものだけを入れる。全部を入れない。——Convention

### スキルは、こまめに新しくする

スキルは定期的に更新が要る。リポジトリでは、更新を自動にできる。——Convention

### どのスキルを使うかを、エージェントへの指示に書く（任意）

新しいリポジトリでは、`AGENTS.md` に短い指示を足してよい。UI を作るときはデザインシステムのスキルを、スタイルを書くときはスタイルの標準のスキルを使い、ほかのスキルは作業に関係するときだけ使う、と伝える。——Convention

### 新しいリポジトリでは、環境の整え方を先に読ませる

エージェントが UI を作る前に、[Develop](/design/get-started/develop/) の手順（パッケージ、対応するバンドラー、テーマ）を読ませる。——Convention

### エージェントに渡す結果は、構造のある形で渡す

CLI の結果をエージェントやスクリプトに渡すときは、JSON で出す（`--json`）。——Convention

### 私たちの場合：AI は How to use を読んでから作る

Atlassian のスキルに当たるのは、このルールブックそのものだ。AI は作る前に [How to use](/design/tk/usage/) を読み、そこにある表から関係する章へ進む。何を大事にして作るかは [Principles](/design/tk/principles/) に書く。決まりはこの2つのページに置き、ここには重ねない。——Draft

## 詳細

### スキルの一覧（Atlassian の社内のみ）

| スキル | 中身 |
|---|---|
| `atlassian-design-system` | 部品、トークン、アイコン、アクセシビリティ、移行 |
| `atlassian-content-system` | UI の言葉の基準、声と調子、包摂的な言葉 |
| `ui-styling-standard` | スタイルの判断、Compiled（CSS-in-JS）、lint の決まり |
| `frontend-tech-stack` | 認められたフロントエンドのパッケージと、実装の型 |
| `add-frontend-offering` | 使い回せるフロントエンドの部品を Platform に足す |
| `afm-platform-offerings` | Platform にある使い回せる部品、フック、道具を探す |
| `a11y-foundation` | WCAG と Atlassian の指針によるアクセシビリティの判断 |
| `design-md` | Atlassian らしく見えるべき仕事の、見た目の方向 |

——Convention

### スキルの入れ方（Atlassian では）

`npx @atlassian/skills add <skill-name>` で、リポジトリにスキルを入れる。自分だけに入れるときは、全体（global）の指定を足す。更新は `npx @atlassian/skills update` で、定期的に行う。——Convention

### だれでも使える道具：CLI と MCP サーバー

CLI と MCP サーバーは公開されていて、Atlassian の社員でなくても使える。——Convention

| 道具 | 中身 |
|---|---|
| CLI（`@atlaskit/ads-cli`） | 端末から、デザインシステムの構造のある内容を探す。公開版は `docs` と `search` を持つ。社内の人は `atlas ads search` を使う |
| MCP サーバー（`@atlaskit/ads-mcp`） | CLI と同じ内容を、Model Context Protocol で出す。MCP のクライアントの設定（`mcp.json`）にサーバーの URL を足して使う |

### 私たちとの対応

| Atlassian | 私たち |
|---|---|
| スキル | このルールブック。手元では `~/Projects/design/src/content/rules/` の Markdown |
| `AGENTS.md` の指示 | [How to use](/design/tk/usage/) の「AI は作る前に関係する章を読む」 |
| CLI・MCP サーバー | なし。AI は手元の Markdown を直接読む |

——Draft

## 媒体ごとの違い

### Web・Wiki

AI の道具の案内なので、媒体ごとの決まりはない。

### スライド

AI の道具の案内なので、媒体ごとの決まりはない。

### 印刷する文書

AI の道具の案内なので、媒体ごとの決まりはない。

## 値

このページで使う値はない。

## 根拠と出典

- [Atlassian Design System — With AI](https://atlassian.design/get-started/with-ai)
- [@atlaskit/ads-cli（npm）](https://www.npmjs.com/package/@atlaskit/ads-cli)
- [@atlaskit/ads-mcp（npm）](https://www.npmjs.com/package/@atlaskit/ads-mcp)

## 変更履歴

| 日付 | 内容 |
|---|---|
| 2026-12-03 | 初版。Atlassian の With AI をトレースした |
