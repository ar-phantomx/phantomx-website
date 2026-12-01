/* =====================================================================
   PHANTOM X: the deep sea
   Below the hero the page becomes open water. The boat's fishing line
   follows the visitor down with a hook, and the products we carry swim
   in the background. Tap a fish to hook it and see the product.
   ===================================================================== */
(() => {
  "use strict";
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const ICONS = window.PX_ICONS, PRODUCTS = window.PX_PRODUCTS || [];
  if (!ICONS || !PRODUCTS.length) return;

  const $ = s => document.querySelector(s);
  const hero = $(".hero");
  const rand = (a, b) => a + Math.random() * (b - a);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  /* ---------- Layers ---------- */
  const water = document.createElement("div");
  water.id = "water"; water.setAttribute("aria-hidden", "true");
  water.innerHTML = '<div class="water-rays"></div><div class="water-dark"></div>';
  const deep = document.createElement("div");
  deep.id = "deep"; deep.setAttribute("aria-hidden", "true");
  const top = document.createElement("div");
  top.id = "hookLayer"; top.setAttribute("aria-hidden", "true");
  top.innerHTML = `
    <svg class="hook-svg"><path class="fline" d=""/>
      <g class="hook"><circle cx="0" cy="-16" r="4.5" class="sinker"/><path d="M0 -11v18a7 7 0 1 1-11-5.5" class="hook-path"/><path d="M-11 12.5l-1.5-5 4.5 2" class="hook-path"/></g>
    </svg>
    <span class="depth-pill" id="depthPill">0 m</span>
    <span class="hook-hint" id="hookHint">Tap a fish to hook it</span>`;
  const toast = document.createElement("div");
  toast.className = "catch-toast deep-toast"; toast.setAttribute("role", "status"); toast.setAttribute("aria-live", "polite");
  document.body.prepend(deep); document.body.prepend(water);
  document.body.append(top, toast);
  const svg = top.querySelector("svg"), fline = top.querySelector(".fline"), hookG = top.querySelector(".hook");
  const pill = $("#depthPill"), hint = $("#hookHint");

  /* ---------- Sea creatures (one per product we carry) ---------- */
  // Which way each drawing faces, and how it moves
  const KIND = {
    salmon: { face: -1, move: "swim" }, tuna: { face: -1, move: "swim" }, cod: { face: -1, move: "swim" }, snapper: { face: -1, move: "swim" },
    lobster: { face: -1, move: "swim" }, shrimp: { face: 1, move: "swim" },
    crab: { face: 0, move: "walk" }, scallop: { face: 0, move: "clap" }, octopus: { face: 0, move: "pulse" }
  };
  let VW = innerWidth, VH = innerHeight;
  const small = () => VW <= 700;
  const fishes = [];
  function makeFish(p, i) {
    const el = document.createElement("div");
    el.className = "px-fish";
    el.innerHTML = `<svg viewBox="0 0 150 110">${ICONS[p.icon] || ICONS.cod}</svg>`;
    deep.append(el);
    const f = { el, svg: el.firstChild, p, k: KIND[p.icon] || KIND.cod, state: "free" };
    spawn(f, true);
    fishes.push(f);
  }
  function spawn(f, anywhere) {
    const near = Math.random() < .45;                       // nearer fish are bigger & clearer
    f.w = (small() ? .7 : 1) * (near ? rand(90, 120) : rand(56, 80));
    f.el.style.width = f.w + "px";
    f.el.style.opacity = "";
    f.el.classList.toggle("far", !near);
    f.dir = Math.random() < .5 ? 1 : -1;
    f.speed = (near ? rand(30, 55) : rand(16, 30)) * (f.k.move === "swim" ? 1 : .45);
    f.x = anywhere ? rand(0, VW - f.w) : (f.dir > 0 ? -f.w - 20 : VW + 20);
    f.baseY = f.k.move === "walk" ? VH - f.w * .75 - 8 : rand(VH * .14, VH * .86);
    f.y = f.baseY; f.ph = rand(0, 6.28); f.amp = rand(6, 14); f.state = "free";
  }

  /* ---------- Bubbles ---------- */
  const bubbles = [];
  function bubble(x, y, r) {
    const b = document.createElement("span"); b.className = "bubble";
    const s = r || rand(3, 8); b.style.width = b.style.height = s + "px";
    deep.append(b); bubbles.push({ el: b, x, y, vy: rand(30, 60), ph: rand(0, 6.28), life: 0, max: rand(3, 6) });
  }

  /* ---------- Hook physics ---------- */
  const hook = { x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0, mode: "rest", fish: null, timer: 0 };
  const restX = () => small() ? VW - 9 : VW - Math.max(34, (VW - 1200) / 4);
  const restY = () => VH * .52;
  hook.x = restX(); hook.y = -60;

  let lastScroll = scrollY, scrollVel = 0, t = 0, visible = 0, hinted = false;
  addEventListener("resize", () => { VW = innerWidth; VH = innerHeight; fishes.forEach(f => f.state === "free" && (f.baseY = clamp(f.baseY, VH * .1, VH * .9))); });

  function waterDepth() {
    const start = hero.offsetHeight;
    const max = document.documentElement.scrollHeight - VH - start;
    return { px: Math.max(0, scrollY + VH * .5 - start), p: clamp((scrollY - start * .5) / Math.max(1, max), 0, 1) };
  }

  /* ---------- Hooking ---------- */
  const IGNORE = "a,button,input,select,textarea,label,.card,.step,.promise,.map-wrap,.chip,.nav,.hero,.marquee,.footer,.catch-toast,.stat,.cc-node,.certs";
  function fishAt(x, y) {
    if (visible < .5 || hook.mode !== "rest") return null;
    for (let i = fishes.length - 1; i >= 0; i--) {
      const f = fishes[i]; if (f.state !== "free") continue;
      const r = f.el.getBoundingClientRect(), pad = 14;
      if (x > r.left - pad && x < r.right + pad && y > r.top - pad && y < r.bottom + pad) return f;
    }
    return null;
  }
  addEventListener("pointermove", e => {
    if (e.pointerType !== "mouse") return;
    const over = !e.target.closest(IGNORE) && fishAt(e.clientX, e.clientY);
    document.body.classList.toggle("over-fish", !!over);
  }, { passive: true });
  addEventListener("click", e => {
    if (e.target.closest(IGNORE)) return;
    const f = fishAt(e.clientX, e.clientY);
    if (!f) return;
    f.state = "targeted"; hook.fish = f; hook.mode = "seek";
    hint.classList.add("gone"); hinted = true;
    document.body.classList.remove("over-fish");
  });

  function showCatch(p) {
    toast.innerHTML = `<div><small>You hooked</small><b>${p.name}</b><span class="dt-origin">${p.origin}</span></div><a href="#products" data-cat="${p.category}">View product →</a>`;
    toast.classList.add("show");
    clearTimeout(showCatch.t); showCatch.t = setTimeout(() => toast.classList.remove("show"), 4500);
  }
  toast.addEventListener("click", e => {
    const a = e.target.closest("a"); if (!a) return;
    const chip = document.querySelector(`.chip[data-filter="${a.dataset.cat}"]`); if (chip) chip.click();
    toast.classList.remove("show");
  });

  /* ---------- Main loop ---------- */
  let last = performance.now();
  function frame(now) {
    const dt = Math.min((now - last) / 1000, .05); last = now; t += dt;

    // how far below the surface are we?
    const heroGone = clamp((scrollY - hero.offsetHeight * .55) / (VH * .35), 0, 1);
    visible += (heroGone - visible) * Math.min(1, dt * 6);
    const d = waterDepth();
    document.documentElement.style.setProperty("--depth", d.p.toFixed(3));
    deep.style.opacity = visible; top.style.opacity = visible;
    pill.textContent = "−" + Math.round(d.px / 9) + " m";

    // scroll velocity drags the hook (water resistance)
    const sv = (scrollY - lastScroll) / Math.max(dt, .001); lastScroll = scrollY;
    scrollVel += (sv - scrollVel) * Math.min(1, dt * 8);

    // ---- fish ----
    for (const f of fishes) {
      if (f.state === "hooked") continue;
      if (f.state === "targeted") {                         // struggle while the hook comes
        f.el.style.transform = `translate3d(${f.x}px,${f.y}px,0)`;
        f.svg.style.transform = `scaleX(${f.k.face ? f.k.face * f.dir : 1}) rotate(${Math.sin(t * 30) * 8}deg)`;
        continue;
      }
      const k = f.k;
      if (k.move === "swim") {
        f.x += f.dir * f.speed * dt;
        f.y = f.baseY + Math.sin(t * 1.4 + f.ph) * f.amp;
        const sx = k.face * f.dir;                         // flip so the head leads
        const tilt = -Math.cos(t * 1.4 + f.ph) * f.amp * .6 * f.dir; // nose follows the bob
        f.svg.style.transform = `scaleX(${sx}) rotate(${tilt * sx}deg)`;
      } else if (k.move === "walk") {                       // crabs scuttle along the floor
        f.x += f.dir * f.speed * (.6 + .4 * Math.abs(Math.sin(t * 3 + f.ph))) * dt;
        f.y = VH - f.w * .75 - 8 + Math.abs(Math.sin(t * 9 + f.ph)) * -3;
        f.svg.style.transform = `rotate(${Math.sin(t * 9 + f.ph) * 4}deg)`;
      } else if (k.move === "clap") {                       // scallops clap and hop
        const c = (t * .9 + f.ph) % 1, burst = c < .18;
        f.x += f.dir * f.speed * (burst ? 3 : .4) * dt;
        f.baseY += (burst ? -55 : 14) * dt; f.baseY = clamp(f.baseY, VH * .12, VH * .88);
        f.y = f.baseY;
        f.svg.style.transform = `scaleY(${burst ? .75 + c * 1.4 : 1})`;
      } else {                                              // octopus pulses upward, drifts down
        const c = (t * .55 + f.ph) % 1, push = c < .3;
        f.x += f.dir * f.speed * dt;
        f.baseY += (push ? -70 : 18) * dt; f.baseY = clamp(f.baseY, VH * .12, VH * .88);
        f.y = f.baseY;
        f.svg.style.transform = `scale(${push ? 1.12 - c * .4 : .98}, ${push ? .82 + c * .6 : 1.02})`;
      }
      f.el.style.transform = `translate3d(${f.x}px,${f.y}px,0)`;
      if ((f.dir > 0 && f.x > VW + 30) || (f.dir < 0 && f.x < -f.w - 30)) spawn(f, false);
      if (Math.random() < dt * .08 && visible > .5) bubble(f.x + f.w / 2, f.y + 10, rand(3, 6));
    }

    // ---- hook ----
    const rx = restX(), ry = restY() + Math.sin(t * 1.1) * 8 - clamp(scrollVel * .06, -60, 90);
    if (hook.mode === "rest") { hook.tx = rx; hook.ty = ry; }
    else if (hook.mode === "seek") {
      const f = hook.fish; hook.tx = f.x + f.w * (f.k.face ? (f.dir > 0 ? .9 : .1) : .5); hook.ty = f.y + f.w * .28;
      if (Math.hypot(hook.x - hook.tx, hook.y - hook.ty) < 14) {
        hook.mode = "reel"; f.state = "hooked"; top.append(f.el); f.el.classList.add("hooked"); hook.timer = 0;
        for (let i = 0; i < 8; i++) bubble(hook.x + rand(-10, 10), hook.y + rand(-6, 6), rand(3, 7));
      }
    } else if (hook.mode === "reel") {                      // reel up with the catch
      hook.timer += dt; hook.tx = rx; hook.ty = hook.timer < .9 ? ry - 40 : -VH * .3;
      if (hook.timer > .7 && !hook.shown) { hook.shown = true; showCatch(hook.fish.p); }
      if (hook.timer > 2.2) {
        const f = hook.fish; f.el.classList.remove("hooked"); deep.append(f.el); spawn(f, false);
        hook.fish = null; hook.shown = false; hook.mode = "lower"; hook.y = -80; hook.vy = 0;
      }
    } else if (hook.mode === "lower") { hook.tx = rx; hook.ty = ry; if (Math.abs(hook.y - ry) < 20) hook.mode = "rest"; }

    // spring toward the target
    const k = hook.mode === "seek" ? 70 : 28, damp = 2 * Math.sqrt(k) * .75;
    hook.vx += ((hook.tx - hook.x) * k - hook.vx * damp) * dt;
    hook.vy += ((hook.ty - hook.y) * k - hook.vy * damp) * dt;
    hook.x += hook.vx * dt; hook.y += hook.vy * dt;

    // hooked fish hangs from the hook, wriggling
    if (hook.fish && hook.fish.state === "hooked") {
      const f = hook.fish, w = f.w, rot = f.k.face ? (f.k.face < 0 ? 90 : -90) : 0;
      f.el.style.transform = `translate3d(${hook.x - w / 2}px,${hook.y + (f.k.face ? w / 2 - w * .36 : 4)}px,0)`;
      f.svg.style.transform = `rotate(${rot + Math.sin(t * 18) * 14}deg)`;
    }

    // draw line from top of the screen to the hook, with a little sag
    const sx = rx + Math.sin(t * .7) * 4, sag = clamp(-scrollVel * .04, -40, 40);
    fline.setAttribute("d", `M${sx} -20 Q ${(sx + hook.x) / 2 + sag} ${hook.y * .5} ${hook.x} ${hook.y - 20}`);
    const lean = clamp((hook.x - sx) * .15 + hook.vx * .02, -35, 35);
    hookG.setAttribute("transform", `translate(${hook.x} ${hook.y}) rotate(${-lean})`);
    pill.style.transform = `translate3d(${hook.x - 14}px,${hook.y + 30}px,0) translateX(-100%)`;
    hint.style.transform = `translate3d(${hook.x - 14}px,${hook.y - 6}px,0) translate(-100%,-100%)`;
    if (!hinted && visible > .9 && !hint.classList.contains("show")) {
      hint.classList.add("show");
      setTimeout(() => { hint.classList.add("gone"); hinted = true; }, 9000);
    }

    // bubbles
    for (let i = bubbles.length - 1; i >= 0; i--) {
      const b = bubbles[i]; b.life += dt; b.y -= b.vy * dt;
      if (b.life > b.max || b.y < -20) { b.el.remove(); bubbles.splice(i, 1); continue; }
      b.el.style.transform = `translate3d(${b.x + Math.sin(b.life * 3 + b.ph) * 6}px,${b.y}px,0)`;
      b.el.style.opacity = 1 - b.life / b.max;
    }
    if (hook.mode === "rest" && Math.random() < dt * .6 && visible > .5) bubble(hook.x + rand(-4, 4), hook.y - 12, rand(2, 4));

    requestAnimationFrame(frame);
  }

  // a school sized to the screen, one creature per product
  const count = small() ? 5 : Math.min(PRODUCTS.length, 10);
  PRODUCTS.slice().sort(() => Math.random() - .5).slice(0, count).forEach(makeFish);
  requestAnimationFrame(frame);
})();
