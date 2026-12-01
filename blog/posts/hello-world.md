# Hello World: Static Blog with Markdown

Welcome to my blog on **GitHub Pages**!

This site uses a zero-build setup: no `node_modules`, no static site generator, just plain HTML, CSS, and a tiny script that renders `.md` files directly in the browser.

## How to add a new post

1. Create a new Markdown file in `blog/posts/`, for example `my-note.md`.
2. Add an entry to `blog/posts.json`:

```json
{
  "slug": "my-note",
  "title": "My Note Title",
  "date": "2026-12-02",
  "tags": ["notes"],
  "summary": "Short description of the post.",
  "file": "my-note.md"
}
```

3. Commit and `git push` — GitHub Pages serves it immediately.

> Tip: Keep shared assets or datasets in a separate public repo and serve them via jsDelivr so this blog repo stays fast and clean.
