<div align="center">

<a href="https://riccardomaldini.it"><img src="assets/favicons/favicon.svg" width="96" height="96" alt="Comepaolo logo"></a>

# /comepaolo

Code, thoughts, and tales from Jesi e dintorni.<br>
The personal blog of Riccardo Maldini.

[![Website](https://img.shields.io/website?url=https%3A%2F%2Friccardomaldini.it&label=riccardomaldini.it&up_message=online&up_color=0070B8&labelColor=1A1918)](https://riccardomaldini.it)
[![Jekyll](https://img.shields.io/badge/Jekyll-3.10-0070B8?logo=jekyll&logoColor=white&labelColor=1A1918)](https://jekyllrb.com)
[![Code license](https://img.shields.io/badge/code_license-Apache_2.0-0070B8?labelColor=1A1918)](#license)

[Read the blog](https://riccardomaldini.it) · [About](https://riccardomaldini.it/about/) · [RSS](https://riccardomaldini.it/feed.xml)

</div>

---

## About the project

A small, calm blog. Static pages built with Jekyll, hosted on GitHub Pages, with plain SCSS and vanilla JavaScript.

- Light, dark and system themes
- Table of contents and image viewer with zoom in articles
- Tags, RSS feed, sitemap and social previews
- Installable as an app
- No analytics, no JavaScript dependencies

## Run it locally

```bash
bundle install
bundle exec jekyll serve
```

Then open `http://localhost:4000`.

## Write a post

Create `_posts/YYYY-MM-DD-slug.md`:

```markdown
---
title: "Post title"
date: 2026-01-01
excerpt: "One or two sentences shown in the post list."
tags: [tag1, tag2]
image: /assets/article_images/YYYY-MM-DD-slug/cover-image.jpg # optional cover
featured: true # optional, pins the post to the homepage
---

Post content in Markdown.
```

Resize images to 2000px at most before adding them: JPEG for covers, WebP for everything else.

<details>
<summary><b>Project structure</b></summary>

```
_posts/           # articles
_layouts/         # default, post, page, legal
_includes/        # nav, hero, footer, table of contents, share row
_sass/            # one partial per component, colors in _variables.scss
assets/
  css/main.scss   # imports all partials
  js/main.js      # theme, homepage nav, table of contents, image viewer, sharing
  favicons/       # logo and app icons
  images/         # site images
  article_images/ # images, one folder per post
legal/            # privacy policies and terms of my apps
```

</details>

<details>
<summary><b>Legal pages</b></summary>

`/legal/*` hosts the privacy policies and terms of this site and of my apps: BetAssist, Iello, MotoAssist and Solaria. The Play Store links to these URLs, so they must not change. Older addresses redirect to the current ones.

</details>

## License

- **Code** (layouts, styles, scripts, configuration): [Apache 2.0](LICENSE). Reuse it for your own blog, if you like.
- **Content** (articles, page texts, photos, the /comepaolo name and logo): © Riccardo Maldini, all rights reserved. Quote and link freely, but please don't republish.

Third-party images belong to their owners.
