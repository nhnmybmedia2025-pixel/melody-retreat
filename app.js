(function () {
  const DATA = window.MELODY_DATA;
  if (!DATA) return;

  const fmt = (n) => (!n || n === 0 ? "Miễn phí" : Math.round(n).toLocaleString("vi-VN") + "đ");
  const fmtZero = (n) => Math.round(n || 0).toLocaleString("vi-VN") + "đ";

  // 1. HEADER SCROLL STATE
  const nav = document.getElementById("mainNav");
  const navCta = document.getElementById("navCta");
  const quizFab = document.querySelector(".quiz-fab");

  function syncScroll() {
    const y = window.scrollY;
    const scrolled = y > 48;
    nav.classList.toggle("scrolled", scrolled);

    if (quizFab) {
      quizFab.classList.toggle("visible", y > 420);
    }
  }
  window.addEventListener("scroll", syncScroll, { passive: true });
  syncScroll();

  // 2. GSAP LUXURY RESORT CHOREOGRAPHY
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (window.gsap && !prefersReduced) {
    if (window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

    // Hero entrance timeline
    const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
    heroTl
      .to("#heroBgImg", { scale: 1.0, duration: 1.9, ease: "power2.out" }, 0)
      .from(".hero-line", { yPercent: 110, duration: 1.05, stagger: 0.14 }, 0.15)
      .from(".hero-stagger", { y: 20, opacity: 0, duration: 0.85, stagger: 0.1 }, 0.35);

    if (window.ScrollTrigger) {
      // Smooth Hero parallax depth on scroll
      gsap.to("#heroBgWrap", {
        yPercent: 14,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: true
        }
      });

      // Gentle editorial block reveals
      gsap.utils.toArray(".reveal-block").forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.9,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            once: true
          }
        });
      });

      // Cinematic unmask for photography frames
      gsap.utils.toArray(".reveal-media").forEach((frame) => {
        gsap.from(frame, {
          clipPath: "inset(6% 0% 0% 0% round 16px)",
          duration: 1.0,
          ease: "power3.out",
          scrollTrigger: {
            trigger: frame,
            start: "top 86%",
            once: true
          }
        });
      });
    }
  }

  // 2B. 9:16 VERTICAL VIDEO REELS STRIP (Play inline right inside card, no popup overlay!)
  const reelsTrack = document.getElementById("reelsTrack");

  function stopAllInlineVideos() {
    if (!reelsTrack) return;
    reelsTrack.querySelectorAll(".reel-card.is-playing").forEach((card) => {
      card.classList.remove("is-playing");
      card.querySelectorAll(".reel-inline-video, .reel-inline-iframe, .reel-stop-btn").forEach((el) => {
        if (el.tagName === "VIDEO") el.pause();
        el.remove();
      });
    });
  }

  function playInlineVideo(card, video) {
    const hasPlayable = Boolean(video.mp4Url || video.driveId);
    if (!hasPlayable) {
      const lbImg = document.getElementById("lightboxImg");
      const lbModal = document.getElementById("lightboxModal");
      if (lbImg && lbModal) {
        lbImg.src = video.fallbackPoster;
        lbModal.classList.add("open");
      }
      return;
    }

    if (card.classList.contains("is-playing")) return;
    stopAllInlineVideos();

    card.classList.add("is-playing");

    if (video.mp4Url) {
      const vid = document.createElement("video");
      vid.className = "reel-inline-video";
      vid.src = video.mp4Url;
      vid.poster = video.fallbackPoster;
      vid.controls = true;
      vid.autoplay = true;
      vid.playsInline = true;
      vid.setAttribute("playsinline", "");
      vid.addEventListener("ended", () => stopAllInlineVideos());
      card.appendChild(vid);
      vid.play().catch(() => {});
    } else {
      const iframe = document.createElement("iframe");
      iframe.className = "reel-inline-iframe";
      iframe.src = `https://drive.google.com/file/d/${video.driveId}/preview?autoplay=1`;
      iframe.allow = "autoplay; fullscreen";
      iframe.allowFullscreen = true;
      iframe.title = video.title;
      card.appendChild(iframe);
    }

    const stopBtn = document.createElement("button");
    stopBtn.type = "button";
    stopBtn.className = "reel-stop-btn";
    stopBtn.setAttribute("aria-label", "Đóng video");
    stopBtn.innerHTML = "&times;";
    stopBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      stopAllInlineVideos();
    });

    card.appendChild(stopBtn);
  }

  if (reelsTrack && DATA.videos) {
    reelsTrack.innerHTML = DATA.videos
      .map((v, idx) => {
        const hasVideo = Boolean(v.mp4Url || v.driveId);
        const poster = v.mp4Url
          ? v.fallbackPoster
          : hasVideo
          ? `https://drive.google.com/thumbnail?id=${v.driveId}&sz=w720`
          : v.fallbackPoster;
        return `
          <div class="reel-card ${hasVideo ? "" : "is-upcoming"}" role="button" tabindex="0" data-video-idx="${idx}" aria-label="${v.title}">
            <img src="${poster}" alt="${v.title}" ${idx < 3 ? "" : 'loading="lazy"'} onerror="this.onerror=null;this.src='${v.fallbackPoster}'" />
            <div class="reel-scrim"></div>
            <div class="reel-top">
              <span class="reel-tag">${v.tag}</span>
              ${v.duration ? `<span class="reel-dur">${v.duration}</span>` : ""}
            </div>
            ${
              hasVideo
                ? `<span class="reel-play" aria-hidden="true"></span>`
                : `<span class="reel-upcoming-badge">Chờ cập nhật video</span>`
            }
            <div class="reel-bottom">
              <strong>${v.title}</strong>
              <span>${hasVideo ? "Nhấn để phát trực tiếp" : "Nhấn để xem trước ảnh"}</span>
            </div>
          </div>
        `;
      })
      .join("");

    reelsTrack.querySelectorAll("[data-video-idx]").forEach((card) => {
      const trigger = () => {
        if (reelsTrack.dataset.wasDragging === "1") return;
        const v = DATA.videos[Number(card.dataset.videoIdx)];
        if (v) playInlineVideo(card, v);
      };
      card.addEventListener("click", trigger);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          trigger();
        }
      });
    });

    const reelPrev = document.getElementById("reelPrev");
    const reelNext = document.getElementById("reelNext");
    const stepScroll = () => Math.min(reelsTrack.clientWidth * 0.78, 560);
    if (reelPrev) reelPrev.addEventListener("click", () => reelsTrack.scrollBy({ left: -stepScroll(), behavior: "smooth" }));
    if (reelNext) reelNext.addEventListener("click", () => reelsTrack.scrollBy({ left: stepScroll(), behavior: "smooth" }));

    // Mouse drag-to-scroll on desktop
    let isDown = false;
    let startX = 0;
    let startLeft = 0;
    reelsTrack.addEventListener("mousedown", (e) => {
      if (e.target.closest(".is-playing")) return;
      isDown = true;
      reelsTrack.dataset.wasDragging = "0";
      startX = e.pageX;
      startLeft = reelsTrack.scrollLeft;
      reelsTrack.classList.add("dragging");
    });
    window.addEventListener("mousemove", (e) => {
      if (!isDown) return;
      const dx = e.pageX - startX;
      if (Math.abs(dx) > 6) reelsTrack.dataset.wasDragging = "1";
      reelsTrack.scrollLeft = startLeft - dx;
    });
    window.addEventListener("mouseup", () => {
      if (!isDown) return;
      isDown = false;
      reelsTrack.classList.remove("dragging");
      setTimeout(() => {
        reelsTrack.dataset.wasDragging = "0";
      }, 60);
    });
  }

  // 3. 8-ITEM OFFICIAL SERVICE ECOSYSTEM GRID + STAGE VIEWER
  const ecoList = DATA.ecosystemServices || [];
  let activeExpIdx = 0;
  const ecoGrid = document.getElementById("ecoGrid");
  const expMainImg = document.getElementById("expMainImg");
  const expMainFrame = document.getElementById("expMainFrame");
  const expNum = document.getElementById("expNum");
  const expTitle = document.getElementById("expTitle");
  const expDesc = document.getElementById("expDesc");
  const expThumbs = document.getElementById("expThumbs");

  function renderExp(idx, imgIdx = 0, animate = false) {
    if (!ecoList.length) return;
    activeExpIdx = idx;
    const item = ecoList[idx] || ecoList[0];
    const thumbList = item.thumbs || [item.image];
    const currentSrc = thumbList[imgIdx] || item.image;

    if (ecoGrid) {
      ecoGrid.querySelectorAll(".eco-card").forEach((c, i) => {
        c.classList.toggle("active", i === idx);
      });
    }

    if (expNum) expNum.textContent = `Dịch vụ ${item.num} / 08`;
    if (expTitle) expTitle.textContent = item.title;
    if (expDesc) expDesc.textContent = item.desc;
    const expTnmallBtn = document.getElementById("expTnmallBtn");
    if (expTnmallBtn) {
      expTnmallBtn.style.display = item.num === "04" ? "inline-flex" : "none";
    }
    const expNextLink = document.getElementById("expNextLink");
    if (expNextLink && ecoList.length > 1) {
      const nextItem = ecoList[(idx + 1) % ecoList.length];
      expNextLink.innerHTML = `Tiếp theo: <strong>${nextItem.num}. ${nextItem.title}</strong> &rarr;`;
    }
    if (expMainImg) {
      expMainImg.src = currentSrc;
      expMainImg.alt = item.title;
      if (animate && window.gsap && !prefersReduced) {
        gsap.fromTo(expMainImg, { opacity: 0.35, scale: 1.03 }, { opacity: 1, scale: 1, duration: 0.42, ease: "power2.out" });
      }
    }
    if (expMainFrame) expMainFrame.dataset.lightbox = currentSrc;

    if (expThumbs) {
      expThumbs.innerHTML = thumbList
        .map(
          (src, i) => `
          <button type="button" class="thumb-btn ${i === imgIdx ? "active" : ""}" data-thumb="${i}" aria-label="${item.title} - ảnh ${i + 1}">
            <img src="${src}" alt="${item.title}" loading="lazy" />
          </button>
        `
        )
        .join("");

      expThumbs.querySelectorAll("[data-thumb]").forEach((btn) => {
        btn.addEventListener("click", () => renderExp(activeExpIdx, Number(btn.dataset.thumb), true));
      });
    }
  }

  if (ecoGrid && ecoList.length) {
    ecoGrid.innerHTML = ecoList
      .map(
        (item, idx) => `
        <button type="button" class="eco-card ${idx === 0 ? "active" : ""}" data-eco-idx="${idx}">
          <div class="eco-thumb">
            <img src="${item.image}" alt="${item.title}" loading="lazy" />
            <span class="eco-num">${item.num}</span>
          </div>
          <div class="eco-body">
            <strong>${item.title}</strong>
            <span>${item.short}</span>
          </div>
        </button>
      `
      )
      .join("");

    let autoExpTimer = null;
    let ecoSectionVisible = false;
    let ecoHovered = false;
    const ecoSection = document.getElementById("khong-gian");

    function startEcoAuto() {
      if (prefersReduced || autoExpTimer || !ecoSectionVisible || ecoHovered) return;
      autoExpTimer = setInterval(() => {
        if (document.getElementById("lightboxModal")?.classList.contains("open")) return;
        renderExp((activeExpIdx + 1) % ecoList.length, 0, true);
      }, 5500);
    }

    function stopEcoAuto() {
      if (autoExpTimer) {
        clearInterval(autoExpTimer);
        autoExpTimer = null;
      }
    }

    function resetEcoAuto() {
      stopEcoAuto();
      startEcoAuto();
    }

    ecoGrid.querySelectorAll("[data-eco-idx]").forEach((card) => {
      card.addEventListener("click", () => {
        renderExp(Number(card.dataset.ecoIdx), 0, true);
        resetEcoAuto();
      });
    });

    const expPrev = document.getElementById("expPrev");
    const expNext = document.getElementById("expNext");
    const expNextLink = document.getElementById("expNextLink");
    const goPrev = () => {
      renderExp((activeExpIdx - 1 + ecoList.length) % ecoList.length, 0, true);
      resetEcoAuto();
    };
    const goNext = () => {
      renderExp((activeExpIdx + 1) % ecoList.length, 0, true);
      resetEcoAuto();
    };
    if (expPrev) expPrev.addEventListener("click", goPrev);
    if (expNext) expNext.addEventListener("click", goNext);
    if (expNextLink) expNextLink.addEventListener("click", goNext);

    if (ecoSection) {
      ecoSection.addEventListener("mouseenter", () => {
        ecoHovered = true;
        stopEcoAuto();
      });
      ecoSection.addEventListener("mouseleave", () => {
        ecoHovered = false;
        startEcoAuto();
      });
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver(
          (entries) => {
            ecoSectionVisible = entries[0]?.isIntersecting || false;
            if (ecoSectionVisible) startEcoAuto();
            else stopEcoAuto();
          },
          { threshold: 0.25 }
        );
        io.observe(ecoSection);
      } else {
        ecoSectionVisible = true;
        startEcoAuto();
      }
    }

    renderExp(0, 0, false);
  }

  // 4. CLEAN RESORT RATE SHEET (only runs if rate tables exist on current page)
  function renderRates() {
    const roomsBody = document.getElementById("roomsTableBody");
    if (!roomsBody) return;
    roomsBody.innerHTML = DATA.rooms
      .map(
        (r) => `
          <tr>
            <td><strong>${r.name}</strong> <span style="color:var(--ink-muted); font-size:0.84rem;">· ${r.enName}</span></td>
            <td>${r.stdGuests} khách</td>
            <td class="num">${r.qty}</td>
            <td class="num price-val">${fmt(r.weekday)}</td>
            <td class="num price-val">${fmt(r.saturday)}</td>
            <td class="num price-val">${fmt(r.holiday)}</td>
          </tr>
        `
      )
      .join("");

    document.getElementById("dayTableBody").innerHTML = DATA.dayServices
      .map(
        (d) => `
        <tr>
          <td><strong>${d.name}</strong></td>
          <td>${d.audience}</td>
          <td class="num price-val">${d.note || fmt(d.price)}</td>
        </tr>
      `
      )
      .join("");

    document.getElementById("spaTableBody").innerHTML = DATA.spaServices
      .map(
        (s) => `
        <tr>
          <td><strong>${s.name}</strong></td>
          <td style="color:var(--ink-muted);">${s.group}</td>
          <td class="num price-val">${fmt(s.price)}</td>
        </tr>
      `
      )
      .join("");

    document.getElementById("eventsTableBody").innerHTML = DATA.eventsServices
      .map(
        (e) => `
        <tr>
          <td><strong>${e.name}</strong></td>
          <td style="color:var(--ink-muted);">${e.note || e.group}</td>
          <td class="num price-val">${fmt(e.price)}</td>
        </tr>
      `
      )
      .join("");

    document.getElementById("shuttleTableBody").innerHTML = DATA.shuttleServices
      .map(
        (sh) => `
        <tr>
          <td><strong>${sh.name}</strong></td>
          <td class="num price-val">${fmt(sh.weekday)}</td>
          <td class="num price-val">${fmt(sh.weekend)}</td>
        </tr>
      `
      )
      .join("");
  }

  document.querySelectorAll(".rate-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".rate-tab").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".rate-panel").forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById("panel-" + btn.dataset.tab).classList.add("active");
    });
  });

  renderRates();

  // 5. STREAMLINED RESORT ESTIMATOR (with animated price counter)
  const calc = {
    mode: "public",
    dayType: "weekday",
    nights: 1,
    rows: [{ roomId: "bungalow", qty: 1 }],
    extraAdults: 0,
    extraChildren: 0,
    extraBeds: 0,
    addons: new Set(),
    shuttle: ""
  };

  let displayedTotal = 0;

  function getRoomPrice(room, mode, dayType) {
    if (mode === "ctv") {
      if (dayType === "saturday") return room.ctvSaturday;
      if (dayType === "holiday") return room.ctvHoliday;
      return room.ctvWeekday;
    }
    if (dayType === "saturday") return room.saturday;
    if (dayType === "holiday") return room.holiday;
    return room.weekday;
  }

  const roomRowsEl = document.getElementById("roomRows");

  function renderRoomRows() {
    roomRowsEl.innerHTML = calc.rows
      .map((row, idx) => {
        const room = DATA.rooms.find((r) => r.id === row.roomId) || DATA.rooms[0];
        const qty = Math.min(row.qty, room.qty);
        const options = DATA.rooms
          .map((r) => {
            const p = getRoomPrice(r, calc.mode, calc.dayType);
            return `<option value="${r.id}" ${r.id === row.roomId ? "selected" : ""}>${r.name} (${r.stdGuests} khách) — ${fmt(p)}</option>`;
          })
          .join("");
        return `
          <div class="room-row">
            <div class="select-wrap">
              <select class="lux-select" data-row-room="${idx}" aria-label="Hạng phòng">${options}</select>
            </div>
            <div class="qty-pill qty-sm" style="width:100%; height:46px; border-radius:12px;">
              <button type="button" data-row-dec="${idx}" aria-label="Giảm số căn">−</button>
              <span>${qty} căn</span>
              <button type="button" data-row-inc="${idx}" aria-label="Tăng số căn">+</button>
            </div>
            <button type="button" class="icon-btn" data-row-del="${idx}" aria-label="Xóa dòng" ${calc.rows.length === 1 ? "disabled style='opacity:0.3;cursor:default'" : ""}>&times;</button>
          </div>
        `;
      })
      .join("");

    roomRowsEl.querySelectorAll("[data-row-room]").forEach((sel) => {
      sel.addEventListener("change", () => {
        const idx = Number(sel.dataset.rowRoom);
        calc.rows[idx].roomId = sel.value;
        const room = DATA.rooms.find((r) => r.id === sel.value);
        if (room && calc.rows[idx].qty > room.qty) calc.rows[idx].qty = room.qty;
        renderRoomRows();
        renderSummary();
      });
    });

    roomRowsEl.querySelectorAll("[data-row-dec]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.rowDec);
        if (calc.rows[idx].qty > 1) {
          calc.rows[idx].qty -= 1;
          renderRoomRows();
          renderSummary();
        }
      });
    });

    roomRowsEl.querySelectorAll("[data-row-inc]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.rowInc);
        const room = DATA.rooms.find((r) => r.id === calc.rows[idx].roomId);
        const max = room ? room.qty : 10;
        if (calc.rows[idx].qty < max) {
          calc.rows[idx].qty += 1;
          renderRoomRows();
          renderSummary();
        }
      });
    });

    roomRowsEl.querySelectorAll("[data-row-del]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (calc.rows.length > 1) {
          calc.rows.splice(Number(btn.dataset.rowDel), 1);
          renderRoomRows();
          renderSummary();
        }
      });
    });
  }

  document.getElementById("addRoomRowBtn").addEventListener("click", () => {
    calc.rows.push({ roomId: "villa2", qty: 1 });
    renderRoomRows();
    renderSummary();
  });

  const calcAddonsEl = document.getElementById("calcAddons");
  calcAddonsEl.innerHTML = DATA.addonsForCalc
    .map(
      (a) => `
      <label class="addon-pill">
        <input type="checkbox" value="${a.id}" />
        <span>${a.name} (${fmt(a.price)})</span>
      </label>
    `
    )
    .join("");

  calcAddonsEl.querySelectorAll("input").forEach((cb) => {
    cb.addEventListener("change", () => {
      if (cb.checked) calc.addons.add(cb.value);
      else calc.addons.delete(cb.value);
      renderSummary();
    });
  });

  const shuttleSel = document.getElementById("calcShuttle");
  DATA.shuttleServices.forEach((sh) => {
    const opt = document.createElement("option");
    opt.value = sh.id;
    opt.textContent = `${sh.name} (${fmt(sh.weekday)} / ${fmt(sh.weekend)} cuối tuần)`;
    shuttleSel.appendChild(opt);
  });

  function buildSummary() {
    const nights = Math.max(1, parseInt(calc.nights, 10) || 1);
    const lines = [];
    let total = 0;
    let stdGuests = 0;

    calc.rows.forEach((row) => {
      const room = DATA.rooms.find((r) => r.id === row.roomId);
      if (!room) return;
      const unit = getRoomPrice(room, calc.mode, calc.dayType);
      const sub = unit * row.qty * nights;
      total += sub;
      stdGuests += room.stdGuests * row.qty;
      lines.push({ label: `${row.qty} × ${room.name} (${nights} đêm)`, amount: sub });
    });

    if (calc.extraAdults > 0) {
      const sub = calc.extraAdults * DATA.surcharges.adult * nights;
      total += sub;
      lines.push({ label: `Phụ thu ${calc.extraAdults} người lớn`, amount: sub });
    }
    if (calc.extraChildren > 0) {
      const sub = calc.extraChildren * DATA.surcharges.child * nights;
      total += sub;
      lines.push({ label: `Phụ thu ${calc.extraChildren} trẻ 6–11t`, amount: sub });
    }
    if (calc.extraBeds > 0) {
      const sub = calc.extraBeds * DATA.surcharges.extraBed * nights;
      total += sub;
      lines.push({ label: `${calc.extraBeds} Extra bed`, amount: sub });
    }

    calc.addons.forEach((id) => {
      const a = DATA.addonsForCalc.find((x) => x.id === id);
      if (!a) return;
      const p = calc.mode === "ctv" ? a.ctv : a.price;
      total += p;
      lines.push({ label: a.name, amount: p });
    });

    if (calc.shuttle) {
      const sh = DATA.shuttleServices.find((x) => x.id === calc.shuttle);
      if (sh) {
        const isWknd = calc.dayType !== "weekday";
        const p = isWknd ? sh.weekend : sh.weekday;
        total += p;
        lines.push({ label: sh.name, amount: p });
      }
    }

    return { lines, total, stdGuests, nights };
  }

  function renderSummary() {
    const dayLabels = { weekday: "Chủ nhật – Thứ 6", saturday: "Thứ 7", holiday: "Ngày lễ" };
    const modeLabel = calc.mode === "ctv" ? "Giá CTV" : "Giá Niêm Yết";
    const { lines, total, stdGuests, nights } = buildSummary();

    document.getElementById("summaryMeta").textContent =
      `${dayLabels[calc.dayType]} · ${nights} đêm · ${stdGuests} khách tiêu chuẩn`;

    document.getElementById("summaryLines").innerHTML = lines
      .map((l) => `<div class="summary-item"><span>${l.label}</span><strong>${fmtZero(l.amount)}</strong></div>`)
      .join("");

    const totalEl = document.getElementById("summaryTotal");
    if (window.gsap && !prefersReduced) {
      const obj = { val: displayedTotal };
      gsap.to(obj, {
        val: total,
        duration: 0.45,
        ease: "power2.out",
        onUpdate: () => {
          totalEl.textContent = fmtZero(obj.val);
        }
      });
    } else {
      totalEl.textContent = fmtZero(total);
    }
    displayedTotal = total;
  }

  function syncSegActive(containerId, val) {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.querySelectorAll(".seg-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.val === val);
    });
  }

  document.querySelectorAll("#calcModeSeg .seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      calc.mode = btn.dataset.val;
      syncSegActive("calcModeSeg", calc.mode);
      renderRoomRows();
      renderSummary();
    });
  });

  document.querySelectorAll("#calcDaySeg .seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      calc.dayType = btn.dataset.val;
      syncSegActive("calcDaySeg", calc.dayType);
      renderRoomRows();
      renderSummary();
    });
  });

  const nightsValEl = document.getElementById("nightsVal");
  document.getElementById("nightsDec").addEventListener("click", () => {
    if (calc.nights > 1) {
      calc.nights -= 1;
      nightsValEl.textContent = `${calc.nights} đêm`;
      renderSummary();
    }
  });
  document.getElementById("nightsInc").addEventListener("click", () => {
    if (calc.nights < 14) {
      calc.nights += 1;
      nightsValEl.textContent = `${calc.nights} đêm`;
      renderSummary();
    }
  });

  document.querySelectorAll("[data-sur-dec]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const k = btn.dataset.surDec;
      if (calc[k] > 0) {
        calc[k] -= 1;
        document.getElementById("val-" + k).textContent = calc[k];
        renderSummary();
      }
    });
  });
  document.querySelectorAll("[data-sur-inc]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const k = btn.dataset.surInc;
      if (calc[k] < 50) {
        calc[k] += 1;
        document.getElementById("val-" + k).textContent = calc[k];
        renderSummary();
      }
    });
  });

  shuttleSel.addEventListener("change", (e) => {
    calc.shuttle = e.target.value;
    renderSummary();
  });

  document.getElementById("applyCalcToForm").addEventListener("click", () => {
    const { lines, total } = buildSummary();
    const dayLabels = { weekday: "CN–T6", saturday: "Thứ 7", holiday: "Ngày lễ" };
    document.getElementById("bkNote").value =
      `Dự toán Melody Retreat 2026 (${dayLabels[calc.dayType]}):\n` +
      lines.map((l) => `- ${l.label}: ${fmtZero(l.amount)}`).join("\n") +
      `\nTổng tạm tính: ${fmtZero(total)} (chưa VAT)`;
    const drawer = document.getElementById("bkNoteDrawer");
    if (drawer) drawer.open = true;
    document.getElementById("dat-phong").scrollIntoView({ behavior: "smooth" });
    document.getElementById("bkName").focus();
  });

  renderRoomRows();
  renderSummary();

  // 6. QUIZ MODAL
  const quizModal = document.getElementById("quizModal");
  const quizBody = document.getElementById("quizBody");
  const steps = [
    {
      key: "who",
      q: "Bạn đang tìm kiếm hành trình cho nhóm nào?",
      opts: [
        { v: "couple", l: "Cặp đôi / Vợ chồng kỷ niệm riêng tư" },
        { v: "family", l: "Gia đình nhiều thế hệ (có bố mẹ hoặc trẻ nhỏ)" },
        { v: "wellness", l: "Trung niên / Nghỉ dưỡng chăm sóc thân tâm (như 5N4Đ)" },
        { v: "friends", l: "Hội nhóm / Đám cưới / Sinh nhật riêng (8–15 người)" },
        { v: "company", l: "Doanh nghiệp / Đào tạo / Team building (20–200 người)" }
      ]
    },
    {
      key: "day",
      q: "Thời điểm dự kiến?",
      opts: [
        { v: "weekday", l: "Chủ nhật – Thứ 6 (giá tốt & yên tĩnh)" },
        { v: "saturday", l: "Thứ 7 (cuối tuần)" },
        { v: "holiday", l: "Dịp nghỉ lễ 2026" }
      ]
    },
    {
      key: "vibe",
      q: "Ưu tiên chính của chuyến đi?",
      opts: [
        { v: "wellness", l: "Nghỉ sâu, Onsen & Massage trị liệu" },
        { v: "family", l: "Thư giãn gia đình & khu vui chơi trẻ em" },
        { v: "event", l: "Teambuilding, lửa trại & Hội trường" }
      ]
    }
  ];

  let qStep = 0;
  let qAns = {};

  function openQuiz() {
    qStep = 0;
    qAns = {};
    renderQuiz();
    quizModal.classList.add("open");
  }

  function renderQuiz() {
    if (qStep < steps.length) {
      const s = steps[qStep];
      quizBody.innerHTML = `
        <p style="color:var(--ink-muted); margin:8px 0 0;">Bước ${qStep + 1} / ${steps.length}</p>
        <p style="font-weight:600; color:var(--forest); margin:6px 0 0;">${s.q}</p>
        <div class="quiz-options">
          ${s.opts.map((o) => `<button type="button" class="quiz-opt" data-v="${o.v}">${o.l}</button>`).join("")}
        </div>
      `;
      quizBody.querySelectorAll("[data-v]").forEach((b) => {
        b.addEventListener("click", () => {
          qAns[s.key] = b.dataset.v;
          qStep++;
          renderQuiz();
        });
      });
    } else {
      const dayKey = qAns.day || "weekday";
      const recRows =
        qAns.who === "couple" || qAns.who === "wellness"
          ? [{ roomId: "bungalow", qty: 1 }]
          : qAns.who === "family"
          ? [{ roomId: "villa2", qty: 1 }]
          : qAns.who === "friends"
          ? [{ roomId: "dorm10", qty: 1 }]
          : [{ roomId: "dorm20", qty: 1 }, { roomId: "dorm10", qty: 1 }];

      let est = 0;
      const summaryText = recRows
        .map((r) => {
          const room = DATA.rooms.find((x) => x.id === r.roomId);
          const p = getRoomPrice(room, "public", dayKey);
          est += p * r.qty;
          return `${r.qty} × ${room.name} (${fmt(p)}/đêm)`;
        })
        .join(" + ");

      quizBody.innerHTML = `
        <div style="background:var(--surface); border:1px solid var(--line); border-radius:12px; padding:20px; margin:18px 0;">
          <div style="font-size:0.84rem; color:#916a24; margin-bottom:4px;">Gợi ý dành cho bạn</div>
          <div style="font-weight:600; color:var(--forest); margin-bottom:8px;">${summaryText}</div>
          <div style="font-family:var(--font-serif); font-size:1.85rem; color:var(--forest); font-weight:600;">${fmtZero(est)} / đêm</div>
          <p style="margin:8px 0 0; font-size:0.86rem; color:var(--ink-muted);">Đã bao gồm ăn sáng, bể bơi vô cực, Onsen và xông hơi đá muối.</p>
        </div>
        <div style="display:flex; gap:10px; flex-wrap:wrap;">
          <button type="button" class="btn btn-forest btn-sm" id="quizApply">Áp vào bảng dự toán</button>
          <button type="button" class="btn btn-line btn-sm" id="quizReset">Chọn lại</button>
        </div>
      `;

      document.getElementById("quizReset").addEventListener("click", openQuiz);
      document.getElementById("quizApply").addEventListener("click", () => {
        calc.dayType = dayKey;
        calc.rows = recRows;
        syncSegActive("calcDaySeg", dayKey);
        renderRoomRows();
        renderSummary();
        quizModal.classList.remove("open");
        document.getElementById("du-toan").scrollIntoView({ behavior: "smooth" });
      });
    }
  }

  document.querySelectorAll(".open-quiz").forEach((el) => el.addEventListener("click", openQuiz));
  document.getElementById("closeQuizBtn").addEventListener("click", () => quizModal.classList.remove("open"));
  quizModal.addEventListener("click", (e) => {
    if (e.target === quizModal) quizModal.classList.remove("open");
  });

  // 7. LIGHTBOX
  const lightboxModal = document.getElementById("lightboxModal");
  const lightboxImg = document.getElementById("lightboxImg");
  document.querySelectorAll("[data-lightbox]").forEach((el) => {
    el.addEventListener("click", () => {
      lightboxImg.src = el.dataset.lightbox;
      lightboxModal.classList.add("open");
    });
  });
  document.getElementById("closeLightboxBtn").addEventListener("click", () => lightboxModal.classList.remove("open"));
  lightboxModal.addEventListener("click", (e) => {
    if (e.target === lightboxModal) lightboxModal.classList.remove("open");
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      quizModal.classList.remove("open");
      lightboxModal.classList.remove("open");
      stopAllInlineVideos();
    }
  });

  // Preselect audience group in booking form when clicking a card CTA in "Melody dành cho ai?"
  document.querySelectorAll("[data-aud-need]").forEach((link) => {
    link.addEventListener("click", () => {
      const sel = document.getElementById("bkGroupType");
      if (sel) sel.value = link.dataset.audNeed;
    });
  });

  // 8. BOOKING FORM
  const TNMALL_URL = "https://tnmall.com.vn/r/QDOpAhZBDyPy?zdlink=Uo9XRcHoRsba8ZeYOszjBcLYQNDrBdHkRM5iR2vXS70YB29fRtCYEdiYSsDePMrbNtLoR28w8dfXR6yjQMGsDpCsDZSqCpWoEbmlN2yYB29XS71fP28w8cbaDZSpDZOtD3CuCY9zVG";
  document.getElementById("bookingForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("bkName").value.trim();
    const phone = document.getElementById("bkPhone").value.trim();
    const status = document.getElementById("formStatus");
    status.innerHTML =
      `<strong>Đã ghi nhận yêu cầu của ${name} (${phone}).</strong> Melody sẽ liên hệ xác nhận phòng trống sớm nhất.<br>` +
      `<span style="display:inline-block; margin-top:8px;">Trong lúc chờ tư vấn, mời anh/chị tải App TNMall để nhận mã khuyến mãi thành viên &amp; khám phá dòng chăm sóc sức khỏe Nhật Bản:</span><br>` +
      `<a href="${TNMALL_URL}" target="_blank" rel="noopener noreferrer" class="btn btn-forest btn-sm" style="margin-top:10px;">Tải App TNMall nhận mã ưu đãi →</a>`;
    status.classList.add("visible");
  });
})();
