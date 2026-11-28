(function () {
  const DATA = window.MELODY_DATA;
  if (!DATA) return;

  const fmt = (n) => (!n || n === 0 ? "Miễn phí" : Math.round(n).toLocaleString("vi-VN") + "đ");
  const fmtZero = (n) => Math.round(n || 0).toLocaleString("vi-VN") + "đ";

  // 1. HEADER SCROLL STATE & PROGRESS HAIRLINE
  const nav = document.getElementById("mainNav");
  const navCta = document.getElementById("navCta");
  const progressBar = document.getElementById("scrollProgress");
  const quizFab = document.querySelector(".quiz-fab");

  function syncScroll() {
    const y = window.scrollY;
    const scrolled = y > 48;
    nav.classList.toggle("scrolled", scrolled);
    navCta.classList.toggle("btn-light", !scrolled);
    navCta.classList.toggle("btn-forest", scrolled);

    if (quizFab) {
      quizFab.classList.toggle("visible", y > 420);
    }

    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (max > 0 && progressBar) {
      progressBar.style.width = Math.min(100, (y / max) * 100) + "%";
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

  // 3. VISUAL EXPERIENCE SWITCHER (with smooth crossfade)
  const expCollections = [
    {
      title: "08 trải nghiệm khép kín giữa thiên nhiên",
      desc: "Lưu trú, nhà hàng, café, tắm khoáng nóng Onsen, xông hơi đá muối Himalaya, xông hơi thảo dược, Spa trị liệu và ngâm bồn lá người Dao Đỏ.",
      images: [
        { src: "assets/images/image2.jpeg", label: "Hệ sinh thái 08 trải nghiệm" },
        { src: "assets/images/image1.jpeg", label: "Thành công không để kiệt sức" },
        { src: "assets/images/image4.jpeg", label: "Bể bơi vô cực & cảnh quan" },
        { src: "assets/images/image3.jpeg", label: "Chăm sóc Thân Tâm Trí" }
      ]
    },
    {
      title: "Chăm sóc Thân – Tâm – Trí thuần khiết",
      desc: "Miễn phí sục khoáng nóng Onsen trong nhà, xông hơi đá muối & thảo dược cho khách lưu trú; kết hợp Massage trị liệu chuyên sâu từ 250.000đ.",
      images: [
        { src: "assets/images/image3.jpeg", label: "Onsen, Spa & Lá Dao Đỏ" },
        { src: "assets/images/image4.jpeg", label: "Không gian khoáng nóng & rừng trúc" },
        { src: "assets/images/image2.jpeg", label: "Trải nghiệm phục hồi" },
        { src: "assets/images/image1.jpeg", label: "Tái tạo năng lượng" }
      ]
    },
    {
      title: "Không gian lưu trú mở ra đồi xanh",
      desc: "24 căn từ Superior, Junior Suite, Suite V.Vip, Bungalow, Villa 1–2 phòng ngủ đến các căn tập thể Dorm 4–30 khách.",
      images: [
        { src: "assets/images/image6.jpeg", label: "Melody Nature Stay" },
        { src: "assets/images/image5.jpeg", label: "Không gian phòng & bồn tắm" },
        { src: "assets/images/image4.jpeg", label: "Cảnh quan quanh khu" },
        { src: "assets/images/image2.jpeg", label: "Tiện ích đi kèm" }
      ]
    },
    {
      title: "Ẩm thực, Teambuilding & Gala kết nối",
      desc: "Nhà hàng phục vụ thực đơn đặc sản, sân teambuilding rộng rãi, lửa trại ngoài trời và hội trường 200 khách có màn LED 5m × 2.5m.",
      images: [
        { src: "assets/images/image9.jpeg", label: "Teambuilding & Gala Dinner" },
        { src: "assets/images/image8.jpeg", label: "Ẩm thực nhà hàng" },
        { src: "assets/images/image7.jpeg", label: "Bộ sưu tập đồ uống" },
        { src: "assets/images/image10.jpeg", label: "Kết nối gia đình & đội ngũ" }
      ]
    }
  ];

  let activeExpIdx = 0;
  const expMainImg = document.getElementById("expMainImg");
  const expMainFrame = document.getElementById("expMainFrame");
  const expTitle = document.getElementById("expTitle");
  const expDesc = document.getElementById("expDesc");
  const expThumbs = document.getElementById("expThumbs");

  function renderExp(idx, imgIdx = 0, animate = false) {
    activeExpIdx = idx;
    const item = expCollections[idx];
    const currentImg = item.images[imgIdx] || item.images[0];

    const swap = () => {
      expTitle.textContent = item.title;
      expDesc.textContent = item.desc;
      expMainImg.src = currentImg.src;
      expMainImg.alt = currentImg.label;
      expMainFrame.dataset.lightbox = currentImg.src;

      if (animate && window.gsap && !prefersReduced) {
        gsap.fromTo(expMainImg, { opacity: 0.35, scale: 1.03 }, { opacity: 1, scale: 1, duration: 0.45, ease: "power2.out" });
      }
    };

    swap();

    expThumbs.innerHTML = item.images
      .map(
        (img, i) => `
        <button type="button" class="thumb-btn ${i === imgIdx ? "active" : ""}" data-thumb="${i}" aria-label="${img.label}">
          <img src="${img.src}" alt="${img.label}" loading="lazy" />
        </button>
      `
      )
      .join("");

    expThumbs.querySelectorAll("[data-thumb]").forEach((btn) => {
      btn.addEventListener("click", () => renderExp(activeExpIdx, Number(btn.dataset.thumb), true));
    });
  }

  document.querySelectorAll(".exp-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".exp-tab").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderExp(Number(btn.dataset.exp), 0, true);
    });
  });
  renderExp(0, 0, false);

  // 4. CLEAN RESORT RATE SHEET
  let priceMode = "public";

  function renderRates() {
    const isCtv = priceMode === "ctv";
    document.getElementById("ctvBanner").classList.toggle("visible", isCtv);
    const cls = isCtv ? "price-ctv" : "price-val";

    document.getElementById("roomsTableBody").innerHTML = DATA.rooms
      .map((r) => {
        const w = isCtv ? r.ctvWeekday : r.weekday;
        const s = isCtv ? r.ctvSaturday : r.saturday;
        const h = isCtv ? r.ctvHoliday : r.holiday;
        return `
          <tr>
            <td><strong>${r.name}</strong> <span style="color:var(--ink-muted); font-size:0.84rem;">· ${r.enName}</span></td>
            <td>${r.stdGuests} khách</td>
            <td class="num">${r.qty}</td>
            <td class="num ${cls}">${fmt(w)}</td>
            <td class="num ${cls}">${fmt(s)}</td>
            <td class="num ${cls}">${fmt(h)}</td>
          </tr>
        `;
      })
      .join("");

    document.getElementById("dayTableBody").innerHTML = DATA.dayServices
      .map(
        (d) => `
        <tr>
          <td><strong>${d.name}</strong></td>
          <td>${d.audience}</td>
          <td class="num price-val">${d.note || fmt(d.price)}</td>
          <td class="num ctv-col">${d.discount ? fmt(d.discount) : "—"}</td>
          <td class="num ctv-col price-ctv">${d.price === 0 ? "Miễn phí" : fmt(d.ctv)}</td>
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
          <td class="num ctv-col">${fmt(s.discount)}</td>
          <td class="num ctv-col price-ctv">${fmt(s.ctv)}</td>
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
          <td class="num ctv-col price-ctv">${fmt(e.ctv)}</td>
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

    document.querySelectorAll(".ctv-col").forEach((el) => {
      el.style.display = isCtv ? "" : "none";
    });
  }

  document.querySelectorAll(".rate-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".rate-tab").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".rate-panel").forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById("panel-" + btn.dataset.tab).classList.add("active");
    });
  });

  document.querySelectorAll(".mode-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      priceMode = btn.dataset.mode;
      document.querySelectorAll(".mode-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderRates();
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
      `${modeLabel} · ${dayLabels[calc.dayType]} · ${nights} đêm · ${stdGuests} khách tiêu chuẩn`;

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
      `Dự toán Melody Retreat 2026 (${calc.mode === "ctv" ? "CTV" : "Niêm yết"}, ${dayLabels[calc.dayType]}):\n` +
      lines.map((l) => `- ${l.label}: ${fmtZero(l.amount)}`).join("\n") +
      `\nTổng tạm tính: ${fmtZero(total)} (chưa VAT)`;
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
      q: "Bạn đi cùng ai?",
      opts: [
        { v: "couple", l: "Cặp đôi / 2 người" },
        { v: "family", l: "Gia đình (4–6 người)" },
        { v: "friends", l: "Nhóm bạn bè (8–12 người)" },
        { v: "company", l: "Đoàn công ty / Lớp đào tạo (20–50+ người)" }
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
        qAns.who === "couple"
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

  // 8. BOOKING FORM
  document.getElementById("bookingForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("bkName").value.trim();
    const phone = document.getElementById("bkPhone").value.trim();
    const status = document.getElementById("formStatus");
    status.textContent = `Đã ghi nhận yêu cầu của ${name} (${phone}). Melody Retreat sẽ liên hệ xác nhận phòng trống sớm nhất.`;
    status.classList.add("visible");
  });
})();
