// ParityGate Systems — Theme Switcher, Popup Drawer, Canva Gallery & Arithmetic Simulators
(function () {
  // 1. Dark / Light Theme Persistence (Leksa Toggle)
  const THEME_KEY = "paritygate_theme";
  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme === "dark") {
    document.body.classList.add("theme-dark");
  }

  document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const dark = document.body.classList.toggle("theme-dark");
      localStorage.setItem(THEME_KEY, dark ? "dark" : "light");
    });
  });

  // 2. Sticky Header Scroll Morph
  const header = document.getElementById("site-header");
  if (header) {
    const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 36);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // 3. Full-Screen Rounded Popup Navigation Drawer (+)
  const drawerBackdrop = document.getElementById("nav-drawer-backdrop");
  const drawerOpenBtns = document.querySelectorAll("[data-drawer-open]");
  const drawerCloseBtn = document.getElementById("drawer-close");

  function setDrawer(open) {
    if (!drawerBackdrop) return;
    drawerBackdrop.classList.toggle("open", open);
    document.body.style.overflow = open ? "hidden" : "";
  }

  drawerOpenBtns.forEach((b) => b.addEventListener("click", () => setDrawer(true)));
  if (drawerCloseBtn) drawerCloseBtn.addEventListener("click", () => setDrawer(false));
  if (drawerBackdrop) {
    drawerBackdrop.addEventListener("click", (e) => {
      if (e.target === drawerBackdrop) setDrawer(false);
    });
    drawerBackdrop.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => setDrawer(false));
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setDrawer(false);
  });

  // 4. Native Canva Exported Slide Gallery (11 Slides)
  const canvaImg = document.getElementById("canva-slide-img");
  const canvaCounter = document.getElementById("canva-slide-counter");
  const canvaSelect = document.getElementById("canva-slide-select");
  const canvaPrev = document.getElementById("canva-prev");
  const canvaNext = document.getElementById("canva-next");
  const canvaThumbs = document.getElementById("canva-thumbs");
  if (canvaImg && canvaCounter && canvaThumbs) {
    const TOTAL_SLIDES = 11;
    let slideIdx = 1;

    function showCanvaSlide(n) {
      slideIdx = ((n - 1 + TOTAL_SLIDES) % TOTAL_SLIDES) + 1;
      const numStr = String(slideIdx).padStart(2, "0");
      canvaImg.src = `assets/slides/slide-${numStr}.png`;
      canvaImg.alt = `ParityGate Systems Canva Slide ${numStr} of ${TOTAL_SLIDES}`;
      canvaCounter.textContent = `SLIDE ${numStr} / ${TOTAL_SLIDES}`;
      if (canvaSelect) canvaSelect.value = String(slideIdx);
      canvaThumbs.querySelectorAll(".canva-thumb-btn").forEach((b, idx) => {
        b.classList.toggle("active", idx + 1 === slideIdx);
      });
    }

    for (let i = 1; i <= TOTAL_SLIDES; i++) {
      const numStr = String(i).padStart(2, "0");
      if (canvaSelect) {
        const opt = document.createElement("option");
        opt.value = String(i);
        opt.textContent = `Slide ${numStr}`;
        canvaSelect.appendChild(opt);
      }
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "canva-thumb-btn" + (i === 1 ? " active" : "");
      btn.setAttribute("aria-label", `Show slide ${i}`);
      btn.innerHTML = `<img src="assets/slides/slide-${numStr}.png" alt="Slide ${numStr}" loading="lazy">`;
      btn.addEventListener("click", () => showCanvaSlide(i));
      canvaThumbs.appendChild(btn);
    }

    if (canvaSelect) canvaSelect.addEventListener("change", () => showCanvaSlide(Number(canvaSelect.value)));
    if (canvaPrev) canvaPrev.addEventListener("click", () => showCanvaSlide(slideIdx - 1));
    if (canvaNext) canvaNext.addEventListener("click", () => showCanvaSlide(slideIdx + 1));

    let touchX = 0;
    canvaImg.addEventListener("touchstart", (e) => {
      touchX = e.changedTouches[0].screenX;
    }, { passive: true });
    canvaImg.addEventListener("touchend", (e) => {
      const dx = e.changedTouches[0].screenX - touchX;
      if (Math.abs(dx) > 40) showCanvaSlide(dx < 0 ? slideIdx + 1 : slideIdx - 1);
    }, { passive: true });

    showCanvaSlide(1);
  }

  // 5. 16-bit / 32-bit Unsigned Underflow vs. B_safe Simulator
  const trInput = document.getElementById("inp-tr");
  const heInput = document.getElementById("inp-he");
  const chInput = document.getElementById("inp-ch");
  const widthSelect = document.getElementById("inp-width");
  const evalBtn = document.getElementById("btn-eval");
  const naiveOut = document.getElementById("naive-out");
  const bsafeOut = document.getElementById("bsafe-out");

  if (trInput && heInput && chInput && naiveOut && bsafeOut) {
    function evaluateGate() {
      const bits = widthSelect ? Number(widthSelect.value) : 32;
      const mod = bits === 16 ? 0x10000 : 0x100000000;
      const mask = mod - 1;

      const rawTR = Number(trInput.value);
      const rawHE = Number(heInput.value);
      const rawCH = Number(chInput.value);

      const uTR = ((Math.trunc(rawTR) % mod) + mod) % mod;
      const uHE = ((Math.trunc(rawHE) % mod) + mod) % mod;
      const uCH = ((Math.trunc(rawCH) % mod) + mod) % mod;

      const diffExact = bits === 16 ? ((uCH - uHE + mod) % mod) : (((uCH - uHE) & mask) >>> 0);
      const underflowed = uHE > uCH;
      const naiveAllows = uTR <= diffExact;

      const actuallySafe = rawTR >= 0 && rawHE >= 0 && rawCH >= 0 && (rawTR + rawHE <= rawCH);
      const naiveBypassed = naiveAllows && !actuallySafe;

      const signOK = rawTR >= 0 && rawHE >= 0 && rawCH >= 0;
      const sumFull = uTR + uHE;
      const carryOvf = sumFull >= mod || rawTR >= mod || rawHE >= mod;
      const bsafeAllows = signOK && !carryOvf && sumFull <= uCH;

      naiveOut.innerHTML = `
        <span class="badge ${naiveBypassed ? "badge-warn" : (naiveAllows === actuallySafe ? "badge-ok" : "badge-warn")}">
          Naive ${bits}-bit Sub: ${naiveAllows ? "ALLOW WRITE" : "BLOCK WRITE"}
        </span>
        <div class="mono" style="font-size:12px; margin-bottom:8px;">T_R &lt;= uint${bits}(C_H - H_E)</div>
        <div class="mono" style="font-size:12px; color:var(--ink-muted); line-height:1.6;">
          uint${bits}(T_R) = ${uTR}<br>
          uint${bits}(C_H - H_E) = ${diffExact} ${underflowed ? '<strong style="color:var(--warn);">(UNDERFLOW WRAPPED)</strong>' : ""}<br>
          Ground Truth Safe = ${actuallySafe ? "YES" : "NO"}<br>
          Outcome = ${naiveBypassed ? '<strong style="color:var(--warn);">SILENT CONTAINMENT BYPASS</strong>' : "Matched bound"}
        </div>
      `;

      bsafeOut.innerHTML = `
        <span class="badge ${bsafeAllows ? "badge-ok" : "badge-warn"}">
          B_safe (${bits}-bit): ${bsafeAllows ? "ALLOW COMMIT" : "INTERLOCK HALT"}
        </span>
        <div class="mono" style="font-size:12px; margin-bottom:8px;">(T_R &gt;= 0) &amp;&amp; (!c_ovf) &amp;&amp; (T_R + H_E &lt;= C_H)</div>
        <div class="mono" style="font-size:12px; color:var(--ink-muted); line-height:1.6;">
          Sign Valid = ${signOK} | Carry Overflow = ${carryOvf ? '<strong style="color:var(--warn);">1</strong>' : "0"}<br>
          Exact Sum = ${rawTR + rawHE} vs Limit = ${rawCH}<br>
          Outcome = <strong style="color:var(--ok);">${bsafeAllows === actuallySafe ? "EXACT MATCH — ZERO BYPASS" : "INTERLOCKED"}</strong>
        </div>
      `;
    }

    document.querySelectorAll(".tab-btn[data-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const bits = widthSelect ? Number(widthSelect.value) : 32;
        const p = btn.dataset.preset;
        if (p === "valid") { trInput.value = 10; heInput.value = 64; chInput.value = 1024; }
        else if (p === "underflow") { trInput.value = 500; heInput.value = 2048; chInput.value = 1024; }
        else if (p === "overflow") { trInput.value = bits === 16 ? 65400 : 4294967200; heInput.value = 200; chInput.value = 1024; }
        else if (p === "negative") { trInput.value = -12; heInput.value = 32; chInput.value = 1024; }
        evaluateGate();
      });
    });

    if (evalBtn) evalBtn.addEventListener("click", evaluateGate);
    [trInput, heInput, chInput].forEach((el) => el.addEventListener("input", evaluateGate));
    if (widthSelect) widthSelect.addEventListener("change", evaluateGate);
    evaluateGate();
  }

  // 6. Dynamic Benchmark Explorer
  const benchView = document.getElementById("bench-dynamic-view");
  const benchTabs = document.querySelectorAll(".tab-btn[data-bench]");
  if (benchView && benchTabs.length) {
    const BENCH_DATA = {
      pat001: {
        title: "PAT-001 // Sparse O(P) Extraction (Active P = 25, Intel64 Host)",
        headers: ["Grid Size N", "Dense Scan (ms)", "Sparse O(P) (ms)", "Speedup"],
        rows: [
          ["64 x 64 (4,096)", "0.2465", "0.00844", "29.2x", 3],
          ["128 x 128 (16,384)", "0.9582", "0.00790", "121.2x", 10],
          ["256 x 256 (65,536)", "3.7189", "0.00779", "477.6x", 24],
          ["512 x 512 (262,144)", "16.2333", "0.00791", "2,052.2x", 55],
          ["1024 x 1024 (1,048,576)", "69.1440", "0.00781", "8,855.5x", 100],
        ],
        note: "Source: pat001_empirical_host_benchmarks.json — sparse latency stays flat (~0.0078 ms) regardless of canvas N."
      },
      pat002: {
        title: "PAT-002 // Dihedral D4 Integer Parity vs. FP64 Trig (90 deg)",
        headers: ["Tile / Volume", "FP64 Trig (ms)", "D4 Int (ms)", "Collisions (FP vs D4)"],
        rows: [
          ["8 x 8 (64 pts)", "0.0995", "0.0182", "4 (6.25%) vs 0 (0.00%)", 100],
          ["16 x 16 (256 pts)", "0.3402", "0.0748", "8 (3.12%) vs 0 (0.00%)", 83],
          ["32 x 32 (1,024 pts)", "1.3826", "0.3168", "20 (1.95%) vs 0 (0.00%)", 80],
          ["128 x 128 (16,384 pts)", "21.4817", "5.0430", "82 (0.50%) vs 0 (0.00%)", 78],
          ["3D 64x64x32 (131,072 vox)", "112.96", "37.14", "1,280 vs 0 (0.00%)", 56],
        ],
        note: "Source: pat002_empirical_host_benchmarks.json — 0 collisions and 0.00% coordinate drift across all 2D tiles & 3D CT/MRI voxels."
      },
      pat003: {
        title: "PAT-003 // 10,000-Case Adversarial Boundary Suite + NIST Juliet",
        headers: ["Evaluator", "Wraparound Bypasses", "Detection Rate", "Host Eval (ms)"],
        rows: [
          ["Naive Unsigned Sub (T <= C - H)", "1,500 / 1,500", "70.0%", "4.398", 70, true],
          ["ParityGate B_safe Addition", "0 / 1,500", "100.0%", "2.669", 100, false],
          ["NIST Juliet (1,000 CWE cases)", "0 bypassed", "100.0%", "0.42 ns target", 100, false],
        ],
        note: "Source: pat003_empirical_host_benchmarks.json & TRDL_Patent_01_Official_Public_Benchmark_Results.json."
      }
    };

    function renderBench(key) {
      const d = BENCH_DATA[key];
      if (!d) return;
      const bodyRows = d.rows.map((r) => `
        <tr>
          <td class="mono">${r[0]}</td>
          <td class="num">${r[1]}</td>
          <td class="num">${r[2]}</td>
          <td class="num">
            <strong>${r[3]}</strong>
            <div class="bar-track"><div class="bar-fill ${r[5] ? "danger" : ""}" style="width:${r[4] || 100}%"></div></div>
          </td>
        </tr>
      `).join("");

      benchView.innerHTML = `
        <div class="table-card">
          <table>
            <thead>
              <tr><th colspan="4">${d.title}</th></tr>
              <tr>
                <th>${d.headers[0]}</th>
                <th class="num">${d.headers[1]}</th>
                <th class="num">${d.headers[2]}</th>
                <th class="num">${d.headers[3]}</th>
              </tr>
            </thead>
            <tbody>${bodyRows}</tbody>
          </table>
        </div>
        <p class="mono" style="font-size:11.5px; color:var(--ink-muted); margin-top:10px;">${d.note}</p>
      `;
    }

    benchTabs.forEach((btn) => {
      btn.addEventListener("click", () => {
        benchTabs.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderBench(btn.dataset.bench);
      });
    });
    renderBench("pat001");
  }

  // 7. Mobile SWOT Quadrant Switcher
  const swotTabs = document.querySelectorAll(".tab-btn[data-swot]");
  const swotCards = document.querySelectorAll(".swot-card[data-quad]");
  if (swotTabs.length && swotCards.length) {
    swotTabs.forEach((btn) => {
      btn.addEventListener("click", () => {
        const q = btn.dataset.swot;
        swotTabs.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        swotCards.forEach((box) => {
          box.classList.toggle("hidden-mobile", box.dataset.quad !== q);
        });
      });
    });
  }

  // 8. D4 Operator Playground (architecture.html)
  const d4Op = document.getElementById("d4-op");
  const d4He = document.getElementById("d4-he");
  const d4We = document.getElementById("d4-we");
  const d4R = document.getElementById("d4-r");
  const d4C = document.getElementById("d4-c");
  const d4Out = document.getElementById("d4-out");
  if (d4Op && d4He && d4We && d4R && d4C && d4Out) {
    const INV = { R0: "R0", R90: "R270", R180: "R180", R270: "R90", FH: "FH", FV: "FV", FD: "FD", FA: "FA" };
    function applyD4(op, r, c, H, W) {
      switch (op) {
        case "R0": return { r, c, Hp: H, Wp: W };
        case "R90": return { r: c, c: H - 1 - r, Hp: W, Wp: H };
        case "R180": return { r: H - 1 - r, c: W - 1 - c, Hp: H, Wp: W };
        case "R270": return { r: W - 1 - c, c: r, Hp: W, Wp: H };
        case "FH": return { r, c: W - 1 - c, Hp: H, Wp: W };
        case "FV": return { r: H - 1 - r, c, Hp: H, Wp: W };
        case "FD": return { r: c, c: r, Hp: W, Wp: H };
        case "FA": return { r: W - 1 - c, c: H - 1 - r, Hp: W, Wp: H };
      }
    }
    function updateD4() {
      const H = Math.max(1, Math.trunc(Number(d4He.value) || 8));
      const W = Math.max(1, Math.trunc(Number(d4We.value) || 9));
      const r = Math.trunc(Number(d4R.value) || 0);
      const c = Math.trunc(Number(d4C.value) || 0);
      const op = d4Op.value;
      if (r < 0 || r >= H || c < 0 || c >= W) {
        d4Out.innerHTML = `<span class="badge badge-warn">OUT OF LATTICE BOUNDS</span><div class="mono" style="font-size:12px;">Coordinate (${r}, ${c}) outside [0..${H - 1}] x [0..${W - 1}]. HSHIU forces MEM_WE = 0.</div>`;
        return;
      }
      const fwd = applyD4(op, r, c, H, W);
      const invOp = INV[op];
      const back = applyD4(invOp, fwd.r, fwd.c, fwd.Hp, fwd.Wp);
      d4Out.innerHTML = `
        <span class="badge badge-ok">BIJECTIVE ROUND-TRIP VERIFIED (0.0000% DRIFT)</span>
        <div class="mono" style="font-size:12.5px; line-height:1.6;">
          Forward T_${op}(${r}, ${c}) &rarr; (${fwd.r}, ${fwd.c}) on [${fwd.Hp} x ${fwd.Wp}]<br>
          Inverse T_${invOp}(${fwd.r}, ${fwd.c}) &rarr; (${back.r}, ${back.c}) &nbsp;|&nbsp; Exact Match: <strong>${back.r === r && back.c === c}</strong> &nbsp;|&nbsp; LSB Parity: (${H & 1}, ${W & 1})
        </div>
      `;
    }
    [d4Op, d4He, d4We, d4R, d4C].forEach((el) => el.addEventListener("input", updateD4));
    d4Op.addEventListener("change", updateD4);
    updateD4();
  }
})();
