# デザインルールブック

文書・図・Webページ・UIを作るときの、形と色のルール。

https://taisei6.github.io/design/

## 中身

- `src/content/rules/` … ルールの本文（章ごとのフォルダ）
- `public/tokens.css` … 色・文字・余白・線・角の値。ほかのサイトからも読み込める
- `src/components/`, `src/layouts/` … ページの部品と骨格

## 手元で動かす

```sh
npm install
npm run dev   # http://localhost:4321/design/
```

Astro で作っています。`main` に push すると GitHub Pages に公開されます。
