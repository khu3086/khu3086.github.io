/* Shared helpers for showing posts. Load after posts.js.
   Any element with data-latest-posts="3" is filled with the newest posts.
   data-root is the path from that page to the site root ("" or "../"). */
(function () {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

  function formatDate(iso) {
    const d = new Date(iso + "T12:00:00");
    return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  }

  function cover(post, root, mood) {
    const c = post.cover || {};
    const inner = c.img
      ? `<img src="${root}assets/${esc(c.img)}" alt="" loading="lazy">`
      : window.CoverArt.coverArt(post, mood);
    return `<div class="cover" aria-hidden="true">${inner}</div>`;
  }

  function meta(post, withMinutes) {
    return `<p class="post-meta">
      <span class="cat">${esc(post.category)}</span>
      <time datetime="${esc(post.date)}">${formatDate(post.date)}</time>
      ${withMinutes && post.minutes ? `<span>${post.minutes} min read</span>` : ""}
      ${post.draft ? `<span class="draft-tag">Draft</span>` : ""}
    </p>`;
  }

  function card(post, root) {
    return `<a class="post-card" href="${root}blog/post.html?p=${encodeURIComponent(post.slug)}">
      ${cover(post, root)}
      <h3>${esc(post.title)}</h3>
      ${meta(post)}
    </a>`;
  }

  window.Writing = { formatDate, cover, meta, card, esc };

  document.querySelectorAll("[data-latest-posts]").forEach(el => {
    const n = parseInt(el.dataset.latestPosts, 10) || 3;
    const root = el.dataset.root || "";
    el.innerHTML = (window.POSTS || []).slice(0, n).map(p => card(p, root)).join("");
  });
})();
