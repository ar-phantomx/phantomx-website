(() => {
  "use strict";
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* ---------- Nav ---------- */
  const nav = $("#nav"), burger = $("#burger"), links = $("#navLinks");
  const onScroll = () => nav.classList.toggle("scrolled", scrollY > 30);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  burger.addEventListener("click", () => {
    const open = burger.getAttribute("aria-expanded") !== "true";
    burger.setAttribute("aria-expanded", open);
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    links.classList.toggle("open", open);
  });
  $$("a", links).forEach(a => a.addEventListener("click", () => {
    burger.setAttribute("aria-expanded", "false"); links.classList.remove("open");
  }));
  // active section highlight
  const secObs = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) $$("a", links).forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  ["story", "products", "sourcing", "contact"].forEach(id => secObs.observe(document.getElementById(id)));

  /* ---------- Animated sea + boat ---------- */
  const canvas = $("#sea"), ctx = canvas.getContext("2d"), boat = $("#boat"), line = $("#line");
  let W, H, dpr, t = 0, mouseX = 0.5, heroVisible = true;
  const layers = [
    { y: .70, amp: 12, len: 380, speed: .5, color: "rgba(18,64,106,.55)" },
    { y: .76, amp: 14, len: 300, speed: .7, color: "rgba(11,42,71,.85)" },
    { y: .84, amp: 18, len: 240, speed: .95, color: "rgba(7,28,51,.95)" },
    { y: .92, amp: 14, len: 200, speed: 1.2, color: "#061a2e" }
  ];
  const BOAT_LAYER = 1;
  function resize() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = canvas.clientWidth; H = canvas.clientHeight;
    canvas.width = W * dpr; canvas.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  const waveY = (L, x) => H * L.y + Math.sin(x / L.len * Math.PI * 2 + t * L.speed) * L.amp + Math.sin(x / (L.len * .43) + t * L.speed * 1.6) * L.amp * .35;
  function draw() {
    ctx.clearRect(0, 0, W, H);
    // moon reflection
    const rx = W * .82;
    for (let i = 0; i < 14; i++) {
      const y = H * .72 + i * 9, w = 60 - i * 3 + Math.sin(t * 2 + i) * 10;
      ctx.fillStyle = `rgba(230,201,133,${.22 - i * .014})`;
      ctx.fillRect(rx - w / 2 + Math.sin(t + i) * 6, y, w, 2);
    }
    layers.forEach((L, i) => {
      ctx.beginPath(); ctx.moveTo(0, H);
      for (let x = 0; x <= W + 10; x += 10) ctx.lineTo(x, waveY(L, x));
      ctx.lineTo(W, H); ctx.closePath(); ctx.fillStyle = L.color; ctx.fill();
      if (i === 0) { // foam highlight
        ctx.beginPath();
        for (let x = 0; x <= W + 10; x += 10) ctx.lineTo(x, waveY(L, x));
        ctx.strokeStyle = "rgba(233,241,247,.12)"; ctx.lineWidth = 1.2; ctx.stroke();
      }
    });
    // boat rides the 2nd wave
    if (boat) {
      const r = boat.getBoundingClientRect(), hr = canvas.getBoundingClientRect();
      const cx = r.left - hr.left + r.width / 2, L = layers[BOAT_LAYER];
      const y1 = waveY(L, cx - 40), y2 = waveY(L, cx + 40);
      const angle = Math.atan2(y2 - y1, 80) * 180 / Math.PI * .45;
      const bob = (y1 + y2) / 2 - H * L.y;
      const drift = (mouseX - .5) * 30;
      boat.style.transform = `translate(${drift}px, ${bob}px) rotate(${angle}deg)`;
      const sway = Math.sin(t * 1.3) * 10 + (mouseX - .5) * 20;
      line.setAttribute("d", `M290 90 Q ${300 + sway} 150 ${300 + sway * .6} 210`);
    }
  }
  function loop() { if (heroVisible) { t += 0.016; draw(); } requestAnimationFrame(loop); }
  resize(); addEventListener("resize", resize);
  if (reduce) draw(); else requestAnimationFrame(loop);
  addEventListener("pointermove", e => { mouseX = e.clientX / innerWidth; }, { passive: true });
  new IntersectionObserver(([e]) => { heroVisible = e.isIntersecting; }).observe($(".hero"));

  /* ---------- Reveal + counters ---------- */
  const revObs = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in"); revObs.unobserve(e.target);
    const n = $("[data-count]", e.target); if (n) count(n);
  }), { threshold: .15 });
  $$(".reveal").forEach((el, i) => { el.style.transitionDelay = (i % 4) * 80 + "ms"; revObs.observe(el); });
  function count(el) {
    const end = +el.dataset.count, suf = el.dataset.suffix || "";
    if (reduce) { el.textContent = end + suf; return; }
    const start = performance.now(), dur = 1600;
    const step = now => {
      const p = Math.min((now - start) / dur, 1), e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(end * e) + suf; if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ---------- Products ---------- */
  const s = 'fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"';
  const ICONS = {
    shrimp: `<path ${s} d="M120 30c-20-14-60-12-80 6-14 13-16 33-4 46 10 11 28 12 38 2"/><path ${s} d="M44 40c10 4 14 14 10 24M60 32c10 6 14 18 9 30M78 30c9 8 11 20 6 32M96 32c7 8 8 18 4 28"/><path ${s} d="M74 84l-8 14m8-14l6 14m-6-14l-14 6"/><path ${s} d="M120 30c8 2 18 0 26-8M118 36c10 4 20 6 28 4"/><circle cx="112" cy="36" r="2.5" fill="currentColor"/>`,
    salmon: `<path ${s} d="M10 55c20-26 60-34 96-22 12 4 20 12 26 22-6 10-14 18-26 22-36 12-76 4-96-22z"/><path ${s} d="M132 55l16-18v36z"/><path ${s} d="M50 38c-4 10-4 24 0 34M70 34c-4 12-4 30 0 42M90 34c-4 12-4 30 0 42"/><circle cx="28" cy="50" r="3" fill="currentColor"/><path ${s} d="M68 33l10-12 14 10"/>`,
    tuna: `<path ${s} d="M8 55c26-30 80-34 112-10l20-20-6 30 6 30-20-20C88 89 34 85 8 55z"/><path ${s} d="M60 26l14-14 8 18M60 84l14 14 8-18"/><path ${s} d="M96 45l4-3m4 6l4-3m-8 16l4 3m4-6l4 3"/><circle cx="26" cy="51" r="3" fill="currentColor"/><path ${s} d="M38 42c-4 8-4 18 0 26"/>`,
    crab: `<ellipse ${s} cx="75" cy="62" rx="34" ry="22"/><path ${s} d="M44 54L22 40l-6-18m6 18l-12-6M106 54l22-14 6-18m-6 18l12-6"/><path ${s} d="M16 22c-6-2-10 4-6 8 4 2 8 0 10-4M134 22c6-2 10 4 6 8-4 2-8 0-10-4"/><path ${s} d="M46 72l-18 14-4 12M52 80l-14 18M98 80l14 18M104 72l18 14 4 12"/><circle cx="66" cy="44" r="2.5" fill="currentColor"/><circle cx="84" cy="44" r="2.5" fill="currentColor"/><path ${s} d="M66 44v-8M84 44v-8"/>`,
    lobster: `<path ${s} d="M60 55h50c14 0 24 0 32 0"/><path ${s} d="M28 55c0-10 14-16 32-16h44c10 0 16 8 16 16s-6 16-16 16H60c-18 0-32-6-32-16z"/><path ${s} d="M70 39v32M86 39v32M102 40v30"/><path ${s} d="M120 48l14-8 12 4-12 6 12 6-12 4-14-8"/><path ${s} d="M30 50L14 30c-8-2-12 6-6 10l10 4M30 60L14 80c-8 2-12-6-6-10l10-4"/><path ${s} d="M32 48C20 30 10 20 4 18M32 62C20 80 10 90 4 92"/>`,
    scallop: `<path ${s} d="M75 92L26 50c-4-16 10-32 24-34 8-10 42-10 50 0 14 2 28 18 24 34z"/><path ${s} d="M75 92L42 24M75 92L58 16M75 92V14M75 92l17-76M75 92l33-68"/><path ${s} d="M62 92h26l-4 10H66z"/>`,
    octopus: `<path ${s} d="M75 14c-20 0-32 16-32 34 0 10 4 18 10 22"/><path ${s} d="M75 14c20 0 32 16 32 34 0 10-4 18-10 22"/><path ${s} d="M53 70c-10 6-20 4-26 14s4 18 10 12M63 72c-4 10-10 18-6 26s12 2 10-4M75 72v22c0 6 8 6 8 0M87 72c4 10 10 18 6 26s-12 2-10-4M97 70c10 6 20 4 26 14s-4 18-10 12"/><circle cx="66" cy="46" r="3" fill="currentColor"/><circle cx="84" cy="46" r="3" fill="currentColor"/>`,
    cod: `<path ${s} d="M12 55c18-22 54-30 88-22 14 4 24 12 32 22-8 10-18 18-32 22-34 8-70 0-88-22z"/><path ${s} d="M132 55l14-16v32z"/><path ${s} d="M56 34c4-8 16-12 24-8M84 33c4-6 12-8 18-4M60 77l8 10m24-12l4 10"/><path ${s} d="M24 62c2 6 0 12-4 14"/><circle cx="30" cy="50" r="3" fill="currentColor"/><path ${s} d="M40 55h80" stroke-dasharray="3 6" opacity=".5"/>`
  };
  const pinSvg = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.5-7-12a7 7 0 0114 0c0 5.5-7 12-7 12z" fill="none" stroke="currentColor" stroke-width="2"/></svg>`;
  const grid = $("#productGrid");
  grid.innerHTML = (window.PX_PRODUCTS || []).map(p => `
    <article class="card product reveal" data-cat="${p.category}">
      <span class="tag">${p.tag || ""}</span>
      <div class="art">${p.image ? `<img src="${p.image}" alt="${p.name}" loading="lazy" width="400" height="260">` : `<svg viewBox="0 0 150 110" aria-hidden="true">${ICONS[p.icon] || ICONS.cod}</svg>`}</div>
      <h3>${p.name}</h3>
      <p class="origin">${pinSvg}${p.origin}</p>
      <ul class="formats">${p.formats.map(f => `<li>${f}</li>`).join("")}</ul>
    </article>`).join("");
  $$(".product", grid).forEach(el => revObs.observe(el));
  // spotlight follow
  grid.addEventListener("pointermove", e => {
    const c = e.target.closest(".card"); if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty("--mx", e.clientX - r.left + "px"); c.style.setProperty("--my", e.clientY - r.top + "px");
  });
  $$(".chip").forEach(chip => chip.addEventListener("click", () => {
    $$(".chip").forEach(c => { c.classList.toggle("active", c === chip); c.setAttribute("aria-pressed", c === chip); });
    const f = chip.dataset.filter;
    $$(".product").forEach(p => p.classList.toggle("hide", f !== "all" && p.dataset.cat !== f));
  }));

  /* ---------- Sourcing map ---------- */
  const list = $("#originList"), origins = window.PX_ORIGINS || [], HQ = window.PX_HQ;
  list.innerHTML = origins.map((o, i) => `<li><button type="button" data-i="${i}"><strong>${o.country}</strong><span>${o.products.join(", ")}</span></button></li>`).join("");
  if (window.L) {
    const map = L.map("map", { scrollWheelZoom: false, zoomControl: true, minZoom: 2, maxZoom: 6, maxBounds: [[-75, -200], [85, 200]], attributionControl: true }).setView([20, -30], 2);
    // Brand-styled world drawn from local data (no external tile server needed)
    fetch("assets/land-110m.json").then(r => r.json()).then(topo => {
      const land = topojson.feature(topo, topo.objects.land);
      L.geoJSON(land, { interactive: false, style: { color: "#2a5a85", weight: .8, fillColor: "#0f3354", fillOpacity: 1 } }).addTo(map).bringToBack();
    }).catch(() => {});
    // lat/lng graticule for a nautical-chart feel
    for (let lat = -60; lat <= 60; lat += 20) L.polyline([[lat, -180], [lat, 180]], { color: "#12406a", weight: .5, opacity: .3, interactive: false }).addTo(map);
    for (let lng = -180; lng <= 180; lng += 30) L.polyline([[-85, lng], [85, lng]], { color: "#12406a", weight: .5, opacity: .3, interactive: false }).addTo(map);
    map.attributionControl.addAttribution("Map data: Natural Earth");
    const icon = cls => L.divIcon({ className: "", html: `<div class="pin ${cls}"></div>`, iconSize: [18, 18], iconAnchor: [9, 9] });
    // curved route from origin to HQ
    const arc = (a, b) => {
      const pts = [], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
      const dx = b[1] - a[1], dy = b[0] - a[0], k = .25;
      const c = [mx + dx * k, my - dy * k];
      for (let i = 0; i <= 40; i++) { const t = i / 40, u = 1 - t;
        pts.push([u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]]); }
      return pts;
    };
    const markers = origins.map(o => {
      L.polyline(arc([o.lat, o.lng], [HQ.lat, HQ.lng]), { color: "#c9a45c", weight: 1.4, opacity: .55, className: "route", interactive: false }).addTo(map);
      return L.marker([o.lat, o.lng], { icon: icon(""), title: o.country, keyboard: true })
        .bindPopup(`<h4>${o.country}</h4><p>${o.products.join(" · ")}</p>`).addTo(map);
    });
    L.marker([HQ.lat, HQ.lng], { icon: icon("hq"), title: HQ.name }).bindPopup(`<h4>${HQ.name}</h4><p>Distribution hub</p>`).addTo(map);
    map.fitBounds(L.latLngBounds([...origins.map(o => [o.lat, o.lng]), [HQ.lat, HQ.lng]]), { padding: [30, 30] });
    map.on("click", () => map.scrollWheelZoom.enable());
    list.addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      $$("button", list).forEach(x => x.classList.toggle("active", x === b));
      const o = origins[+b.dataset.i];
      map.flyTo([o.lat, o.lng], 4, { duration: reduce ? 0 : 1.2 });
      markers[+b.dataset.i].openPopup();
    });
  }

  /* ---------- Quote form (opens the visitor's email app) ---------- */
  const form = $("#quoteForm"), note = $("#formNote");
  form.addEventListener("submit", e => {
    e.preventDefault();
    let ok = true;
    ["name", "email"].forEach(id => {
      const inp = form[id], field = inp.closest(".field"), err = $(".err", field);
      let msg = "";
      if (!inp.value.trim()) msg = "This field is required.";
      else if (id === "email" && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(inp.value)) msg = "Please enter a valid email.";
      field.classList.toggle("invalid", !!msg); err.textContent = msg;
      inp.setAttribute("aria-invalid", !!msg); if (msg && ok) { inp.focus(); ok = false; }
    });
    if (!ok) return;
    const d = Object.fromEntries(new FormData(form));
    const body = `Name: ${d.name}\nCompany: ${d.company}\nEmail: ${d.email}\nInterest: ${d.interest}\n\n${d.message}`;
    location.href = `mailto:info@phantomxllc.com?subject=${encodeURIComponent("Quote request: " + d.interest)}&body=${encodeURIComponent(body)}`;
    note.textContent = "Thank you! Your email app should open to send your request.";
  });

  $("#year").textContent = new Date().getFullYear();
})();
