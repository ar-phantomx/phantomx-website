/* =====================================================================
   PHANTOM X: opening animation
   A gold line draws the Phantom X wordmark, it fills in, then glides into
   the menu bar. Plays once per visit; click or any key skips it.
   (Inspired by 21st.dev "Studio Hero": a line drawing the wordmark into the navbar.)
   ===================================================================== */
(() => {
  "use strict";
  const root = document.documentElement;
  const intro = document.getElementById("intro");
  if (!intro || !root.classList.contains("intro")) return;

  const holder = intro.querySelector(".intro-logo");
  const bg = intro.querySelector(".intro-bg");
  const line = intro.querySelector(".intro-tag");
  let done = false;
  const timers = [];
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));

  function finish() {
    if (done) return; done = true;
    timers.forEach(clearTimeout);
    try { sessionStorage.setItem("px-intro", "1"); } catch (e) {}
    root.classList.remove("intro", "intro-run", "intro-land");
    intro.remove();
  }
  intro.addEventListener("click", finish);
  addEventListener("keydown", finish, { once: true });

  fetch("assets/brand/logo-light.svg")
    .then(r => { if (!r.ok) throw 0; return r.text(); })
    .then(svgText => { holder.innerHTML = svgText; run(); })
    .catch(finish);

  function run() {
    root.classList.add("intro-run");
    const svg = holder.querySelector("svg");
    svg.removeAttribute("role"); svg.setAttribute("aria-hidden", "true");
    const [word, x] = svg.querySelectorAll("path");

    // 1) the line draws the letters, then the gold X
    [[word, 0, 1700], [x, 900, 1000]].forEach(([p, delay, dur]) => {
      const len = p.getTotalLength();
      p.dataset.fill = p.getAttribute("fill");
      Object.assign(p.style, { fill: "transparent", stroke: "#d9b45a", strokeWidth: "0.9", strokeLinejoin: "round",
        strokeDasharray: len, strokeDashoffset: len });
      p.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }],
        { duration: dur, delay, easing: "cubic-bezier(.6,0,.3,1)", fill: "forwards" });
    });

    // 2) fill in white "Phantom" and the gold X, line fades away
    later(() => {
      [word, x].forEach(p => {
        p.style.transition = "fill .6s ease, stroke-opacity .6s ease";
        p.style.fill = p.dataset.fill; p.style.strokeOpacity = "0";
      });
      line.classList.add("show");
    }, 1800);

    // 3) glide into the menu bar while the scene appears
    later(() => {
      const target = document.querySelector(".nav .brand .logo-light");
      const from = holder.getBoundingClientRect(), to = target && target.getBoundingClientRect();
      line.classList.remove("show");
      if (!to || !to.width) return finish();
      const s = to.width / from.width;
      const dx = (to.left + to.width / 2) - (from.left + from.width / 2);
      const dy = (to.top + to.height / 2) - (from.top + from.height / 2);
      root.classList.add("intro-land");
      holder.animate([{ transform: "none" }, { transform: `translate(${dx}px, ${dy}px) scale(${s})` }],
        { duration: 900, easing: "cubic-bezier(.7,0,.2,1)", fill: "forwards" });
      bg.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 800, delay: 150, easing: "ease", fill: "forwards" });
      later(finish, 950);
    }, 2700);
  }
})();
