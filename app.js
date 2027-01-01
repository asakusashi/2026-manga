(function () {
  const data = window.ARCHIVE_2026;
  if (!data) return;

  const params = new URLSearchParams(location.search);
  const isExport = params.get("export") === "1";
  if (isExport) {
    document.body.classList.add("export-mode");
    // 导出为 6 张微博长图（P6 与 P7 合并），自动将页码总数同步为 06
    document.querySelectorAll(".xy-dots span:last-child").forEach((sp) => {
      if (sp.textContent.trim() === "07") sp.textContent = "06";
    });
  }

  const onlySection = params.get("section");
  if (onlySection === "p6_p7") {
    document.body.classList.add("export-p6-p7");
    document.querySelectorAll(".poster").forEach((sec) => {
      if (sec.id !== "p6" && sec.id !== "p7") sec.style.display = "none";
    });
  } else if (onlySection) {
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

  // ==================== P4 宣纸墨印 × 方向柔边羽化高光特辑 ====================
  function renderLinks(links, alignCls = "") {
    if (!links || !links.length) return "";
    return `<div class="ed-links ${alignCls} no-export">${links
      .filter((l) => l.url)
      .map((l) => `<a class="ed-link-pill" href="${l.url}" target="_blank">${l.label}</a>`)
      .join("")}</div>`;
  }

  const [h0, h1, h2, h3, h4] = highlights;
  document.getElementById("flow-highlights").innerHTML = `
    <!-- 01. 二人巴士 28 / 32 / 41 / 57 话（置顶） -->
    <article class="fade-reveal">
      <div style="text-align:center;">
        <span class="ed-no">NO.01</span>
        <div class="ed-quote">${h0.quote_title}</div>
        <div class="ed-sub">${h0.episode_title} · ${h0.author}</div>
        ${renderLinks(h0.links, "center")}
      </div>
      <div class="ed-bus-quad">
        ${h0.images
          .map(
            (im) => `
            <div class="ed-bq-item" data-zoom="${im.src}" data-cap="${h0.work} ${im.caption}">
              <img src="${im.src}" alt="${im.alt}" />
              <span class="ed-bq-cap">${im.caption}</span>
            </div>`
          )
          .join("")}
      </div>
      ${h0.comment ? `<p class="ed-note" style="text-align:center;">${h0.comment}</p>` : ""}
    </article>

    <!-- 02. 半调子恋人 第31话 -->
    <article class="fade-reveal">
      <div class="ed-bandiaozi-top">
        <div>
          <span class="ed-no">NO.02</span>
          <div class="ed-quote">${h1.quote_title}</div>
          <div class="ed-sub">${h1.episode_title} · ${h1.author}</div>
          ${renderLinks(h1.links)}
        </div>
        <div class="ed-mini-duo">
          <img src="${h1.images[0].src}" data-zoom="${h1.images[0].src}" data-cap="${h1.episode_title}" />
          <img src="${h1.images[1].src}" data-zoom="${h1.images[1].src}" data-cap="${h1.episode_title}" />
        </div>
      </div>
      <div class="ed-spread-bleed">
        <img class="ed-spread-img" src="${h1.images[2].src}" data-zoom="${h1.images[2].src}" data-cap="${h1.episode_title}" />
      </div>
      ${h1.comment ? `<p class="ed-note">${h1.comment}</p>` : ""}
    </article>

    <!-- 03. 姐妹星再闪耀 30 / 34 / 43 话 -->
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
        <span class="ed-no">NO.03</span>
        <div class="ed-quote">${h2.quote_title}</div>
        <div class="ed-sub">${h2.episode_title} · ${h2.author}</div>
        ${renderLinks(h2.links, "center")}
        ${h2.comment ? `<p class="ed-note">${h2.comment}</p>` : ""}
      </div>
    </article>

    <!-- 04. Climax死灵法术 第22话 (左贴边出血单侧羽化 + 右宣纸留白) -->
    <article class="ed-bleed-split fade-reveal">
      <img class="ed-feather-panel fade-right" src="${h3.images[0].src}" data-zoom="${h3.images[0].src}" data-cap="${h3.episode_title}" />
      <div class="ed-split-copy">
        <span class="ed-no">NO.04</span>
        <div class="ed-quote">${h3.quote_title}</div>
        <div class="ed-sub">${h3.episode_title}</div>
        <div class="ed-sub">${h3.author}</div>
        ${renderLinks(h3.links)}
        ${h3.comment ? `<p class="ed-note">${h3.comment}</p>` : ""}
      </div>
    </article>

    <!-- 05. MINAMI THE SUPER EVOLUTION 第11话 (左宣纸留白 + 右贴边出血单侧羽化) -->
    <article class="ed-bleed-split reverse fade-reveal">
      <div class="ed-split-copy">
        <span class="ed-no">NO.05</span>
        <div class="ed-quote">${h4.quote_title}</div>
        <div class="ed-sub">${h4.episode_title}</div>
        <div class="ed-sub">${h4.author}</div>
        ${renderLinks(h4.links, "right")}
        ${h4.comment ? `<p class="ed-note">${h4.comment}</p>` : ""}
      </div>
      <img class="ed-feather-panel fade-left" src="${h4.images[0].src}" data-zoom="${h4.images[0].src}" data-cap="${h4.episode_title}" />
    </article>
  `;

  // ==================== P5 短篇带图散落电影画片票根（真随机抽取 3~4 篇 + 换一批随机 + 底部全超链接） ====================
  const ticketsEl = document.getElementById("p5-scattered-tickets");
  const inspEl = document.getElementById("p5-inspector");
  const shuffleBtn = document.getElementById("p5-shuffle-btn");

  const landscapePoolAll = [];
  const portraitPoolAll = [];
  oneshots.forEach((o, i) => {
    if (o.orientation === "landscape") landscapePoolAll.push(i);
    else portraitPoolAll.push(i);
  });

  function shuffleArr(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  let remLandscape = shuffleArr(landscapePoolAll);
  let remPortrait = shuffleArr(portraitPoolAll);

  // 真随机抽取一批：若抽到横图则组成「1横+2竖 (共3张)」，否则组成「4竖 (共4张)」，保证网格永远饱满对称
  function pickRandomBatch() {
    if (isExport) {
      // 静态导出模式使用代表性组合（1横+2竖）保证视觉丰富稳定
      return [2, 1, 6].filter((i) => i < oneshots.length);
    }
    if (remPortrait.length < 2) remPortrait = shuffleArr(portraitPoolAll);
    if (remLandscape.length === 0 && remPortrait.length < 4) {
      remLandscape = shuffleArr(landscapePoolAll);
      remPortrait = shuffleArr(portraitPoolAll);
    }

    const wantLandscape = remLandscape.length > 0 && (Math.random() < 0.45 || remPortrait.length < 4);
    if (wantLandscape) {
      const l = remLandscape.shift();
      const ps = remPortrait.splice(0, 2);
      // 横图放顶部跨两列，下方配两张竖图
      return [l, ...ps];
    }
    if (remPortrait.length < 4) {
      const extra = shuffleArr(portraitPoolAll).filter((i) => !remPortrait.includes(i));
      remPortrait = [...remPortrait, ...extra];
    }
    return remPortrait.splice(0, 4);
  }

  function showInsp(o) {
    inspEl.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
        <span style="font-weight:700;color:var(--ink);font-size:13px;">${o.work} <span style="font-weight:400;color:var(--ink-3);font-size:11px;">/ ${o.jp}</span></span>
        <span style="font-family:var(--mono);color:var(--warm);font-size:10.5px;">${o.author} · ${o.pages}p · ${o.date}</span>
      </div>
      ${o.summary ? `<div style="margin-bottom:6px;line-height:1.55;">${o.summary}</div>` : ""}
      <div style="display:flex;gap:14px;align-items:center;">
        <a href="${o.url}" target="_blank" style="color:var(--coral);font-weight:700;font-size:11.5px;text-decoration:underline;">前往该短篇微博原贴 ↗</a>
        ${o.cover ? `<button class="insp-zoom-btn" data-zoom-src="${o.cover}" data-zoom-cap="${o.work}（${o.jp}）" style="background:none;border:none;color:var(--sky);font-size:11.5px;cursor:pointer;font-weight:600;">查看大图</button>` : ""}
      </div>
    `;
    const zBtn = inspEl.querySelector(".insp-zoom-btn");
    if (zBtn) {
      zBtn.addEventListener("click", () => {
        const lb = document.getElementById("lightbox");
        document.getElementById("lightbox-img").src = zBtn.dataset.zoomSrc;
        document.getElementById("lightbox-cap").textContent = zBtn.dataset.zoomCap;
        lb.classList.add("open");
      });
    }
  }

  function renderMovieBatch() {
    const idxs = pickRandomBatch();
    const tones = ["tone-a", "tone-b", "tone-c"];
    ticketsEl.innerHTML = idxs
      .map((idx, pos) => {
        const item = oneshots[idx];
        const isLand = item.orientation === "landscape";
        return `
          <button class="photo-stub ${tones[pos % 3]} ${isLand ? "is-landscape" : ""} ${pos === 0 ? "active" : ""}" data-idx="${idx}">
            <div class="ps-visual">
              <img src="${item.cover}" alt="${item.work}" loading="lazy" />
              <span class="ps-no">NO.${String(idx + 1).padStart(2, "0")}</span>
              <span class="ps-pg">${item.pages}p</span>
            </div>
            <div class="ps-stub-foot">
              <div class="ps-jp">${item.jp}</div>
              <div class="ps-cn">${item.work}</div>
              ${isLand ? `<div class="ps-author">${item.author}</div>` : ""}
            </div>
          </button>`;
      })
      .join("");

    if (idxs.length) showInsp(oneshots[idxs[0]]);

    ticketsEl.querySelectorAll(".photo-stub").forEach((btn) => {
      btn.addEventListener("click", () => {
        ticketsEl.querySelectorAll(".photo-stub").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        showInsp(oneshots[Number(btn.dataset.idx)]);
      });
    });
  }

  renderMovieBatch();
  if (shuffleBtn) {
    shuffleBtn.addEventListener("click", () => {
      renderMovieBatch();
    });
  }

  // 底部 17 篇完整索引全部带微博超链接（去掉箭头）
  document.getElementById("p5-index").innerHTML = oneshots
    .map((o, i) => `<a href="${o.url}" target="_blank">${String(i + 1).padStart(2, "0")}. ${o.work}（${o.pages}p）</a>`)
    .join("");

  // ==================== P6 致谢（点按飘小爱心互动） & Gemini 高光徽章 ====================
  const geminiSvg = `<svg class="gemini-star" viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="geminiGrad" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#60A5FA"/><stop offset="52%" stop-color="#B388EB"/><stop offset="100%" stop-color="#F07D89"/></linearGradient></defs><path fill="url(#geminiGrad)" d="M12 1.5C12 7.3 7.3 12 1.5 12C7.3 12 12 16.7 12 22.5C12 16.7 16.7 12 22.5 12C16.7 12 12 7.3 12 1.5Z"/></svg>`;
  const creditsEl = document.getElementById("p6-credits");
  const geminiSlotEl = document.getElementById("p6-gemini-slot");
  const humanCredits = credits.filter((c) => c.name !== "Gemini");
  creditsEl.innerHTML = humanCredits
    .map((c) => `<button type="button" class="cc-pill">${c.name}</button>`)
    .join("");
  if (geminiSlotEl) {
    geminiSlotEl.innerHTML = `
      <span class="gemini-line"></span>
      <button type="button" class="cc-pill is-gemini">${geminiSvg}<span class="gemini-word">Gemini</span></button>
      <span class="gemini-line"></span>
    `;
  }

  const heartIcons = ["♥", "♡", "♥"];
  const geminiIcons = ["✦", "♥", "✦"];
  document.querySelectorAll("#p6 .cc-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      pill.classList.remove("pop");
      void pill.offsetWidth;
      pill.classList.add("pop");
      setTimeout(() => pill.classList.remove("pop"), 220);

      const isGem = pill.classList.contains("is-gemini");
      const icons = isGem ? geminiIcons : heartIcons;
      const count = 2 + Math.floor(Math.random() * 2);
      for (let i = 0; i < count; i++) {
        const h = document.createElement("span");
        h.className = isGem ? "heart-float gemini-float" : "heart-float";
        h.textContent = icons[i % icons.length];
        const dx = (Math.random() * 36 - 18).toFixed(0);
        const dxEnd = (Number(dx) + (Math.random() * 26 - 13)).toFixed(0);
        h.style.setProperty("--hx", `calc(-50% + ${dx}px)`);
        h.style.setProperty("--hx-end", `calc(-50% + ${dxEnd}px)`);
        h.style.fontSize = `${11 + Math.floor(Math.random() * 6)}px`;
        h.style.animationDelay = `${i * 75}ms`;
        pill.appendChild(h);
        setTimeout(() => h.remove(), 1100);
      }
    });
  });

  // P6 2026 完坑与 2027 结语 + P7 极简纯黑一划展开（支持拖拽向右划或直接点击）
  const closingEl = document.getElementById("p6-closing-note");
  if (closingEl) closingEl.textContent = extra.closing_note || "";

  const bsideListEl = document.getElementById("bside-list");
  bsideListEl.innerHTML = (extra.bside_tracks || [])
    .map(
      (t, i) => `
      <li style="--idx:${i}">
        <span class="bs-title"><span class="bs-idx">${String(i + 1).padStart(2, "0")}</span>${t.jp}</span>
        <span class="bs-author">${t.author}</span>
      </li>`
    )
    .join("");

  const slashStage = document.getElementById("slash-stage");
  const slashGate = document.getElementById("slash-gate");
  const slashTrack = document.getElementById("slash-track");
  const slashFill = document.getElementById("slash-fill");
  const slashKnob = document.getElementById("slash-knob");
  const resealBtn = document.getElementById("reseal-btn");

  function openSlash() {
    if (!slashGate || !slashStage || slashStage.classList.contains("opened")) return;
    slashGate.classList.add("slashing");
    setTimeout(() => {
      slashStage.classList.add("opened");
    }, 420);
  }

  function closeSlash() {
    if (!slashGate || !slashStage) return;
    slashStage.classList.remove("opened");
    slashGate.classList.remove("slashing");
    if (slashFill) slashFill.style.width = "";
    if (slashKnob) slashKnob.style.left = "";
  }

  if (slashGate && slashTrack) {
    // 支持手指/鼠标向右滑动一划，也支持直接点击顺滑划开
    let dragging = false;
    let startX = 0;
    let moved = false;

    const onDown = (e) => {
      dragging = true;
      moved = false;
      startX = e.touches ? e.touches[0].clientX : e.clientX;
      if (slashFill) slashFill.style.transition = "none";
      if (slashKnob) slashKnob.style.transition = "none";
    };

    const onMove = (e) => {
      if (!dragging) return;
      const curX = e.touches ? e.touches[0].clientX : e.clientX;
      const dx = Math.max(0, curX - startX);
      if (dx > 8) moved = true;
      const maxW = Math.max(120, slashTrack.clientWidth - 28);
      const ratio = Math.min(1, dx / maxW);
      if (slashFill) slashFill.style.width = `${(ratio * 100).toFixed(1)}%`;
      if (slashKnob) slashKnob.style.left = `${(ratio * maxW).toFixed(1)}px`;
      if (ratio >= 0.65) {
        dragging = false;
        if (slashFill) slashFill.style.transition = "";
        if (slashKnob) slashKnob.style.transition = "";
        openSlash();
      }
    };

    const onUp = () => {
      if (!dragging) return;
      dragging = false;
      if (slashFill) slashFill.style.transition = "";
      if (slashKnob) slashKnob.style.transition = "";
      if (!moved) {
        openSlash();
      } else {
        if (slashFill) slashFill.style.width = "";
        if (slashKnob) slashKnob.style.left = "";
      }
    };

    slashGate.addEventListener("mousedown", onDown);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    slashGate.addEventListener("touchstart", onDown, { passive: true });
    window.addEventListener("touchmove", onMove, { passive: true });
    window.addEventListener("touchend", onUp);
    slashGate.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openSlash();
      }
    });
  }
  if (resealBtn) {
    resealBtn.addEventListener("click", closeSlash);
  }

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
