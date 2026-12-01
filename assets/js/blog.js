(() => {
  const base = document.body.dataset.base || "./";

  // 1. Home page recent posts
  const recentList = document.getElementById("recent-posts");
  if (recentList) {
    fetch(`${base}blog/posts.json`)
      .then((res) => (res.ok ? res.json() : []))
      .then((posts) => {
        const latest = posts
          .slice()
          .sort((a, b) => b.date.localeCompare(a.date))
          .slice(0, 5);

        if (!latest.length) {
          recentList.innerHTML = '<li class="empty-state">No posts yet.</li>';
          return;
        }

        recentList.innerHTML = latest
          .map(
            (p) => `
            <li class="post-item">
              <a class="post-item-title" href="${base}blog/post.html?p=${encodeURIComponent(p.slug)}">${p.title}</a>
              <div class="meta">${p.date}</div>
              ${p.summary ? `<p class="card-desc" style="margin-top: 6px;">${p.summary}</p>` : ""}
            </li>`
          )
          .join("");
      })
      .catch(() => {
        recentList.innerHTML =
          '<li class="empty-state">Unable to load posts (serve via HTTP or GitHub Pages).</li>';
      });
  }

  // 2. Blog index page
  const listEl = document.getElementById("post-list");
  const searchEl = document.getElementById("blog-search");
  const tagFiltersEl = document.getElementById("tag-filters");
  if (listEl && searchEl && tagFiltersEl) {
    let allPosts = [];
    let activeTag = null;

    const render = () => {
      const q = searchEl.value.trim().toLowerCase();
      const filtered = allPosts.filter((p) => {
        const matchTag = !activeTag || (p.tags && p.tags.includes(activeTag));
        const matchQuery =
          !q ||
          p.title.toLowerCase().includes(q) ||
          (p.summary && p.summary.toLowerCase().includes(q));
        return matchTag && matchQuery;
      });

      if (!filtered.length) {
        listEl.innerHTML = '<li class="empty-state">No matching posts found.</li>';
        return;
      }

      listEl.innerHTML = filtered
        .map(
          (p) => `
          <li class="post-item">
            <a class="post-item-title" href="./post.html?p=${encodeURIComponent(p.slug)}">${p.title}</a>
            <div class="meta">${p.date}</div>
            ${p.summary ? `<p class="card-desc" style="margin-top: 6px;">${p.summary}</p>` : ""}
            ${
              p.tags && p.tags.length
                ? `<div class="tags">${p.tags.map((t) => `<span class="tag">#${t}</span>`).join("")}</div>`
                : ""
            }
          </li>`
        )
        .join("");
    };

    const renderTags = () => {
      const tags = [...new Set(allPosts.flatMap((p) => p.tags || []))].sort();
      tagFiltersEl.innerHTML = "";
      tags.forEach((tag) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `tag${activeTag === tag ? " active" : ""}`;
        btn.textContent = `#${tag}`;
        btn.addEventListener("click", () => {
          activeTag = activeTag === tag ? null : tag;
          renderTags();
          render();
        });
        tagFiltersEl.appendChild(btn);
      });
    };

    fetch("./posts.json")
      .then((res) => (res.ok ? res.json() : []))
      .then((posts) => {
        allPosts = posts.slice().sort((a, b) => b.date.localeCompare(a.date));
        renderTags();
        render();
      })
      .catch(() => {
        listEl.innerHTML =
          '<li class="empty-state">Unable to load posts (serve via HTTP or GitHub Pages).</li>';
      });

    searchEl.addEventListener("input", render);
  }

  // 3. Single post page
  const contentEl = document.getElementById("post-content");
  const metaEl = document.getElementById("post-meta");
  if (contentEl && metaEl) {
    (async () => {
      const slug = new URLSearchParams(window.location.search).get("p");
      if (!slug) {
        contentEl.innerHTML = '<p class="empty-state">No post specified.</p>';
        return;
      }

      try {
        const postsRes = await fetch("./posts.json");
        if (!postsRes.ok) throw new Error("Failed to load posts index");
        const posts = await postsRes.json();
        const post = posts.find((p) => p.slug === slug);

        if (!post) {
          contentEl.innerHTML = '<p class="empty-state">Post not found.</p>';
          return;
        }

        document.title = `${post.title} — shylenien`;
        metaEl.textContent =
          post.date + (post.tags?.length ? ` · ${post.tags.map((t) => "#" + t).join(" ")}` : "");

        const mdRes = await fetch(`./posts/${post.file}`);
        if (!mdRes.ok) throw new Error("Failed to load markdown file");
        const md = await mdRes.text();

        contentEl.innerHTML = window.marked ? window.marked.parse(md) : `<pre>${md}</pre>`;
      } catch {
        contentEl.innerHTML =
          '<p class="empty-state">Unable to load this post (serve via HTTP or GitHub Pages).</p>';
      }
    })();
  }
})();
