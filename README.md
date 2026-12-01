# shylenien.github.io

Personal blog, portfolio, and interactive web experiments by **Phạm Huy Hùng (`shylenien`)**, hosted on GitHub Pages at **https://shylenien.github.io/**.

## Features

- **Zero-build Markdown Blog:** Write posts in `.md` under `blog/posts/`, register metadata in `blog/posts.json`, and render directly in the browser.
- **Bilingual (`VI` / `EN`) & Dark/Light Mode:** Synced across Home, Blog, Projects, About, 404, and the Periodic Table via `localStorage`.
- **Automated CI, CodeQL & Deploy:** GitHub Actions workflows for static verification, AmLichVN tests, CodeQL security scanning, Dependabot, and GitHub Pages deployment.

## Structure

```text
.
├── index.html                  # Home page (recent posts + featured projects)
├── 404.html                    # Custom Element 404 (NotFoundium) page
├── about/index.html            # About page
├── blog/
│   ├── index.html              # Blog list with search & tag filters
│   ├── post.html               # Markdown post reader (?p=<slug>)
│   ├── posts.json              # Post index metadata
│   └── posts/                  # Markdown articles
├── projects/
│   ├── index.html              # Projects showcase
│   ├── periodic-table/         # Periodic Table of Chemical Elements (VI/EN, Dark/Light)
│   ├── lunar-new-year/         # Lunar New Year Countdown with Sakura & Fireworks
│   ├── new-year/               # New Year Countdown with Fireworks over Hanoi
│   └── amlichvn/               # Âm Lịch Việt Nam (Vietnamese Lunar Calendar)
├── assets/
│   ├── css/site.css            # Shared styles (main site, About, 404)
│   ├── js/site.js              # Shared header, footer, theme, i18n, 404 tile
│   ├── js/blog.js              # Blog index, search/tags, and Markdown loader
│   └── img/                    # Site logo (logo.svg) & shared images
└── .github/
    ├── dependabot.yml
    └── workflows/              # ci.yml, codeql.yml, pages.yml
```

## Adding a Blog Post

1. Create a Markdown file in `blog/posts/`, e.g. `blog/posts/my-post.md`.
2. Add an entry to `blog/posts.json`:

```json
{
  "slug": "my-post",
  "title": "My Post Title",
  "date": "2026-12-01",
  "tags": ["notes"],
  "summary": "Short description.",
  "file": "my-post.md"
}
```

## Local Preview

Because the blog fetches `blog/posts.json` and `.md` files over HTTP, serve the root folder with any static server:

```bash
npx serve .
```

## License

- Root site and general projects: [MIT License](LICENSE) — Copyright © 2026 Shylenien.
- `projects/amlichvn/`: Licensed under [PolyForm Noncommercial 1.0.0](projects/amlichvn/LICENSE) (with AGPL-3.0-or-later option for original UI; see [projects/amlichvn/NOTICE](projects/amlichvn/NOTICE)).
