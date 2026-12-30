# Rigonix3D Docs

The documentation website for all Unity assets of Rigonix3D.

## Change a page

**On GitHub:** open the page on the website, press **Edit page** at the bottom, change the text, press **Commit changes**. The website updates itself after a few minutes.

**On your computer:** double-click `Preview.bat`. The site opens in the browser and shows every change as soon as you save a file.

The search only works on the real website, not in this preview.

All pages are text files in `src/content/docs`. Every asset has its own folder.

## Add a page

Make a new `.md` file in the folder of the asset. It appears in the menu by itself.

```md
---
title: My new page
description: One sentence about it.
sidebar:
  order: 3
---

Your text.
```

`order` is the place in the menu. In the Third Person Controller, pages next to `index.md` also have to be named in `pages` in `src/assets.mjs`.

## Things you can write

```md
## A heading
**bold**, a [link](../other-page/)

- a list

| Setting | What it does |
| --- | --- |
| Speed | How fast it moves |

:::tip
A green box. Also: note, caution, danger.
:::

![What the picture shows](../../../assets/docs/my-asset/picture.png)
```

Pictures go into `src/assets/docs/<asset>`. Pages in a sub folder need one more `../`.

A video from YouTube:

```html
<iframe width="100%" style="aspect-ratio: 16/9" src="https://www.youtube.com/embed/VIDEO_ID" title="What the video shows" allowfullscreen></iframe>
```

## Add an asset

1. Make a folder in `src/content/docs` with an `index.md`.
2. Put a cover picture with the same name into `src/assets/covers`.
3. Copy an entry in `src/assets.mjs` and change it.

## Change the look

| What | Where |
| --- | --- |
| Colours | `src/styles/rigonix.css` |
| Logo | `src/assets/logo.png`, and `public/favicon.png` for the browser tab |
| Name and links at the top | `astro.config.mjs` |
| Text on the home page | `src/content/docs/index.mdx` |
