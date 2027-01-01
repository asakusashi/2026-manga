(function () {
  const data = window.ARCHIVE_2026;
  if (!data) return;

  const params = new URLSearchParams(location.search);
  const isExport = params.get("export") === "1";
  if (isExport) document.body.classList.add("export-mode");

  const onlySection = params.get("section");
  if (onlySection) {
    document.querySelectorAll(".poster").forEach((sec) => {
      if (sec.id !== onlySection) sec.style.display = "none";
    });
  }

  const { meta, monthly, series, highlights, oneshots, featured_oneshots, credits, extra } = data;

  // ==================== P2 年度总览 ====================
  const a = meta.asakusa;
  const roleItems = [
    { name: "翻校（翻译 / 校对 / 翻嵌）", val: `${a.fanxiao_eps} 话 · ${a.fanxiao_pages.toLocaleString()}p`, pct: (a.fanxiao_pages / meta.total_pages) * 100 },
    { name: "嵌字（嵌字 / 翻嵌）", val: `${a.qianzi_eps} 话 · ${a.qianzi_pages.toLocaleString()}p`, pct: (a.qianzi_pages / meta.total_pages) * 100 },
    { name: "翻嵌独立完成", val: `${a.fanqian_eps} 话 · ${a.fanqian_pages.toLocaleString()}p`, pct: (a.fanqian_pages / meta.total_pages) * 100 },
  ];
  document.getElementById("p2-role-list").innerHTML = roleItems
    .map(
      (r) => `
      <div>
        <div class="xr-top"><span>${r.name}</span><strong>${r.val}</strong></div>
        <div class="xr-track"><div class="xr-fill" style="width:${Math.min(100, r.pct).toFixed(1)}%"></div></div>
      </div>`
    )
    .join("");

  const maxM = Math.max(...monthly.map((m) => m.count));
  const mBars = document.getElementById("p2-month-bars");
  const mNote = document.getElementById("p2-month-note");
  mBars.innerHTML = monthly
    .map((m, i) => {
      const h = Math.round((m.count / maxM) * 60);
      return `
        <div class="xb-col ${m.count >= 38 ? "peak" : ""}" data-i="${i}">
          <span class="xb-num">${m.count}</span>
          <div class="xb-bar" style="height:${h}px"></div>
          <span class="xb-lbl">${i + 1}</span>
        </div>`;
    })
    .join("");
  mBars.querySelectorAll(".xb-col").forEach((col) => {
    col.addEventListener("click", () => {
      const m = monthly[Number(col.dataset.i)];
      mNote.textContent = `${m.month}：${m.count} 话（${m.pages}p）`;
    });
  });

  document.getElementById("p2-wb-orig").textContent = meta.weibo.orig_posts.toLocaleString();
  document.getElementById("p2-wb-rep").textContent = meta.weibo.reposts.toLocaleString();
  document.getElementById("p2-wb-att").textContent = meta.weibo.attitudes.toLocaleString();

  // ==================== P3 连载浅色双排胶片墙 (26部) ====================
  const midSeries = Math.ceil(series.length / 2);
  const sRow1 = series.slice(0, midSeries);
  const sRow2 = series.slice(midSeries);

  function renderSeriesFrame(s) {
    return `
      <div class="film-frame" data-series="${encodeURIComponent(s.work)}">
        <img class="film-frame-img" src="${s.cover}" alt="${s.work}" />
        <div class="film-frame-cap">${s.work}</div>
      </div>`;
  }
  document.getElementById("series-row-1").innerHTML = [...sRow1, ...sRow1].map(renderSeriesFrame).join("");
  document.getElementById("series-row-2").innerHTML = [...sRow2, ...sRow2].map(renderSeriesFrame).join("");

  document.getElementById("series-roster").innerHTML = series
    .map((s) => `<span class="roster-pill" data-series="${encodeURIComponent(s.work)}">${s.work}</span>`)
    .join("");

  // ==================== P4 纯净画册流式高光（图文零重叠 + 微博超链接） ====================
  function renderLinks(links, alignCls = "") {
    if (!links || !links.length) return "";
    return `<div class="ed-links ${alignCls} no-export">${links
      .filter((l) => l.url)
      .map((l) => `<a class="ed-link-pill" href="${l.url}" target="_blank">${l.label}</a>`)
      .join("")}</div>`;
  }

  const [h1, h2, h3, h4] = highlights;
  document.getElementById("flow-highlights").innerHTML = `
    <!-- 1. 半调子恋人 第31话 -->
    <article class="fade-reveal">
      <div class="ed-bandiaozi-top">
        <div>
          <div class="ed-quote">${h1.quote_title}</div>
          <div class="ed-sub">${h1.episode_title} · ${h1.author}</div>
          ${renderLinks(h1.links)}
        </div>
        <div class="ed-mini-duo">
          <img src="${h1.images[0].src}" data-zoom="${h1.images[0].src}" data-cap="${h1.episode_title}" />
          <img src="${h1.images[1].src}" data-zoom="${h1.images[1].src}" data-cap="${h1.episode_title}" />
        </div>
      </div>
      <img class="ed-spread-img" src="${h1.images[2].src}" data-zoom="${h1.images[2].src}" data-cap="${h1.episode_title}" />
      ${h1.comment ? `<p class="ed-note">${h1.comment}</p>` : ""}
    </article>

    <!-- 2. 姐妹星再闪耀 30 / 34 / 43 话 -->
    <article class="fade-reveal">
      <div class="ed-gallery-trio">
        ${h2.images
          .map(
            (im) => `
            <div class="ed-gt-item" data-zoom="${im.src}" data-cap="${h2.work} ${im.caption}">
              <img src="${im.src}" alt="${im.alt}" />
              <span class="ed-gt-cap">${im.caption}</span>
            </div>`
          )
          .join("")}
      </div>
      <div style="text-align:center;">
        <div class="ed-quote">${h2.quote_title}</div>
        <div class="ed-sub">${h2.episode_title} · ${h2.author}</div>
        ${renderLinks(h2.links, "center")}
        ${h2.comment ? `<p class="ed-note">${h2.comment}</p>` : ""}
      </div>
    </article>

    <!-- 3. Climax死灵法术 第22话 (左图右文，零重叠) -->
    <article class="ed-split fade-reveal">
      <img class="ed-split-img" src="${h3.images[0].src}" data-zoom="${h3.images[0].src}" data-cap="${h3.episode_title}" />
      <div class="ed-split-copy">
        <div class="ed-quote">${h3.quote_title}</div>
        <div class="ed-sub">${h3.episode_title}</div>
        <div class="ed-sub">${h3.author}</div>
        ${renderLinks(h3.links)}
        ${h3.comment ? `<p class="ed-note">${h3.comment}</p>` : ""}
      </div>
    </article>

    <!-- 4. MINAMI THE SUPER EVOLUTION 第11话 (左文右图，零重叠) -->
    <article class="ed-split reverse fade-reveal">
      <div class="ed-split-copy">
        <div class="ed-quote">${h4.quote_title}</div>
        <div class="ed-sub">${h4.episode_title}</div>
        <div class="ed-sub">${h4.author}</div>
        ${renderLinks(h4.links, "right")}
        ${h4.comment ? `<p class="ed-note">${h4.comment}</p>` : ""}
      </div>
      <img class="ed-split-img" src="${h4.images[0].src}" data-zoom="${h4.images[0].src}" data-cap="${h4.episode_title}" />
    </article>
  `;

  // ==================== P5 短篇散落电影票 + 换一批 + 精选票根 + 底部全超链接 ====================
  const ticketsEl = document.getElementById("p5-scattered-tickets");
  const inspEl = document.getElementById("p5-inspector");
  const shuffleBtn = document.getElementById("p5-shuffle-btn");
  const BATCH_SIZE = 6;
  let batchOffset = 0;

  function showInsp(o) {
    inspEl.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
        <span style="font-weight:700;color:var(--ink);font-size:13px;">${o.work} <span style="font-weight:400;color:var(--ink-3);font-size:11px;">/ ${o.jp}</span></span>
        <span style="font-family:var(--mono);color:var(--warm);font-size:10.5px;">${o.author} · ${o.pages}p · ${o.date}</span>
      </div>
      ${o.summary ? `<div style="margin-bottom:6px;line-height:1.55;">${o.summary}</div>` : ""}
      <a href="${o.url}" target="_blank" style="display:inline-block;color:var(--coral);font-weight:700;font-size:11.5px;text-decoration:underline;">前往该短篇微博原贴 ↗</a>
    `;
  }

  function renderMovieBatch() {
    const batch = [];
    for (let i = 0; i < BATCH_SIZE; i++) {
      const idx = (batchOffset + i) % oneshots.length;
      batch.push({ item: oneshots[idx], idx });
    }
    const tones = ["tone-a", "tone-b", "tone-c"];
    ticketsEl.innerHTML = batch
      .map(
        ({ item, idx }, pos) => `
        <button class="movie-stub ${tones[pos % 3]} ${pos === 0 ? "active" : ""}" data-idx="${idx}">
          <div class="stub-main">
            <div class="stub-jp">${item.jp}</div>
            <div class="stub-cn">${item.work}</div>
          </div>
          <div class="stub-side">
            <span>NO.${String(idx + 1).padStart(2, "0")}</span>
            <strong>${item.pages}p</strong>
          </div>
        </button>`
      )
      .join("");

    showInsp(batch[0].item);

    ticketsEl.querySelectorAll(".movie-stub").forEach((btn) => {
      btn.addEventListener("click", () => {
        ticketsEl.querySelectorAll(".movie-stub").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        showInsp(oneshots[Number(btn.dataset.idx)]);
      });
    });
  }

  renderMovieBatch();
  if (shuffleBtn) {
    shuffleBtn.addEventListener("click", () => {
      batchOffset = (batchOffset + BATCH_SIZE) % oneshots.length;
      renderMovieBatch();
    });
  }

  document.getElementById("p5-tickets").innerHTML = featured_oneshots
    .map(
      (fo) => `
      <article class="ticket-card">
        <div class="ticket-thumb" data-zoom="${fo.image}" data-cap="${fo.work}">
          <img src="${fo.image}" alt="${fo.work}" />
        </div>
        <div class="ticket-body">
          <div class="ticket-top">
            <a href="${fo.url}" target="_blank" class="ticket-title">${fo.work}</a>
            <span class="ticket-meta">${fo.pages}p · ${fo.reposts}转</span>
          </div>
          <div class="ticket-jp">${fo.jp} · ${fo.author}</div>
          <p class="ticket-desc">${fo.comment}</p>
        </div>
      </article>`
    )
    .join("");

  // 底部 17 篇完整索引全部带微博超链接
  document.getElementById("p5-index").innerHTML = oneshots
    .map((o, i) => `<a href="${o.url}" target="_blank">${String(i + 1).padStart(2, "0")}. ${o.work}（${o.pages}p）↗</a>`)
    .join("");

  // ==================== P6 致谢（无次数、无高亮，按频次静默排序） ====================
  document.getElementById("p6-credits").innerHTML = credits
    .map((c) => `<span class="cc-pill">${c.name}</span>`)
    .join("");

  document.getElementById("p6-extra-hint").textContent = extra.hint;
  const secEl = document.getElementById("p6-extra-secret");
  secEl.textContent = extra.secret_text;
  const exBtn = document.getElementById("p6-extra-btn");
  exBtn.addEventListener("click", () => {
    const open = secEl.classList.toggle("open");
    exBtn.textContent = open ? "收起" : "展开";
  });

  // ==================== 详情弹窗 ====================
  const modal = document.getElementById("series-modal");
  const modalBody = document.getElementById("modal-body");

  document.querySelectorAll("[data-series]").forEach((el) => {
    el.addEventListener("click", () => {
      const s = series.find((x) => x.work === decodeURIComponent(el.dataset.series));
      if (!s) return;
      modalBody.innerHTML = `
        <div style="display:grid;grid-template-columns:105px 1fr;gap:14px;margin-bottom:14px;">
          <img src="${s.cover}" style="width:100%;aspect-ratio:1/1.42;object-fit:cover;border-radius:8px;" />
          <div>
            <div style="font-size:11px;color:var(--celadon);font-family:var(--mono);">${s.jp_name || "SERIES"}</div>
            <h3 style="font-size:18px;margin:2px 0 6px;">${s.work}</h3>
            <p style="font-size:12.5px;color:var(--ink-2);margin-bottom:4px;">2026 年共更新 <strong>${s.eps} 话</strong>（${s.span}），合计 <strong>${s.pages} 页</strong></p>
            <p style="font-size:12px;color:var(--ink-3);margin-bottom:8px;">微博互动：${s.reposts} 转发 / ${s.comments} 评论 / ${s.attitudes} 赞</p>
            <a href="${s.top_ep.url}" target="_blank" style="font-size:12px;color:var(--coral);font-weight:600;">最高互动：${s.top_ep.label}（${s.top_ep.attitudes}赞）↗</a>
          </div>
        </div>
        <div style="font-size:11px;color:var(--ink-3);font-family:var(--mono);">2026 发布记录（点击直达微博）：</div>
        <div class="modal-ep-list">${s.ep_list.map((e) => `<a class="modal-ep-pill" href="${e.url}" target="_blank">${e.ep}</a>`).join("")}</div>
      `;
      modal.classList.add("open");
    });
  });

  document.getElementById("modal-close").addEventListener("click", () => modal.classList.remove("open"));
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.remove("open"); });

  // ==================== 灯箱 ====================
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightbox-img");
  const lbCap = document.getElementById("lightbox-cap");
  document.querySelectorAll("[data-zoom]").forEach((el) => {
    el.addEventListener("click", () => {
      lbImg.src = el.dataset.zoom;
      lbCap.textContent = el.dataset.cap || "";
      lb.classList.add("open");
    });
  });
  document.getElementById("lightbox-close").addEventListener("click", () => lb.classList.remove("open"));
  lb.addEventListener("click", (e) => { if (e.target === lb) lb.classList.remove("open"); });

  // ==================== 滚动淡入淡出 Observer ====================
  if (!isExport && "IntersectionObserver" in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) en.target.classList.add("visible");
        });
      },
      { threshold: 0.08 }
    );
    document.querySelectorAll(".fade-reveal").forEach((el) => obs.observe(el));
  } else {
    document.querySelectorAll(".fade-reveal").forEach((el) => el.classList.add("visible"));
  }
})();
