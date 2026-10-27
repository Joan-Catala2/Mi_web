/* ==========================================================================
   JOAN CATALÀ MATEU · script.js (JavaScript puro)
   01 Año · 02 Menú móvil · 03 Progreso · 04 Revelado · 05 Nav activa
   06 Copiar correo · 07 Glitch "virus" en el nombre
   ========================================================================== */
(() => {
  "use strict";
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  /* 01 · Año en el pie */
  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();

  /* 02 · Menú de móvil */
  const mast = $(".masthead"), toggle = $("#navToggle");
  if (toggle && mast) {
    toggle.addEventListener("click", () => {
      const open = mast.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    $$(".nav a").forEach(a => a.addEventListener("click", () => {
      mast.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }));
  }

  /* 03 · Barra de progreso de lectura */
  const bar = $("#progressBar");
  if (bar) {
    let q = false;
    const up = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.style.width = (max > 0 ? Math.min(1, scrollY / max) * 100 : 0) + "%";
      q = false;
    };
    addEventListener("scroll", () => { if (!q) { q = true; requestAnimationFrame(up); } }, { passive: true });
    up();
  }

  /* 04 · Revelado al hacer scroll */
  const items = $$("[data-reveal]");
  if (RM || !("IntersectionObserver" in window)) items.forEach(i => i.classList.add("is-in"));
  else {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
    }), { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });
    items.forEach(i => io.observe(i));
  }

  /* 05 · Enlace activo en la navegación */
  const links = $$(".nav a[href^='#']");
  const targets = links.map(l => $(l.getAttribute("href"))).filter(Boolean);
  if (targets.length) {
    const no = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(l => l.classList.toggle("is-active", l.getAttribute("href") === "#" + e.target.id));
    }), { rootMargin: "-40% 0px -55% 0px" });
    targets.forEach(t => no.observe(t));
  }

  /* 06 · Copiar correo + toast */
  const btn = $("#copyMail"), toast = $("#toast");
  let t;
  const say = m => { if (!toast) return; toast.textContent = m; toast.classList.add("is-on"); clearTimeout(t); t = setTimeout(() => toast.classList.remove("is-on"), 2400); };
  if (btn) btn.addEventListener("click", async () => {
    const v = btn.dataset.copy;
    try { await navigator.clipboard.writeText(v); say("Correo copiado"); } catch { say(v); }
  });

  /* 07 · GLITCH "VIRUS" en el nombre
     El efecto base (ráfagas) ya lo hace el CSS. Aquí solo AÑADIMOS una
     sacudida extra (.is-burst) al cargar, al pasar el ratón y cada pocos
     segundos, para que parezca una pantalla que se corrompe. */
  const nombre = $(".hero__name.glitch");
  if (nombre && !RM) {
    let bt;
    const burst = () => {
      nombre.classList.add("is-burst");
      clearTimeout(bt);
      bt = setTimeout(() => nombre.classList.remove("is-burst"), 380);
    };
    burst();                                   // al cargar
    nombre.addEventListener("pointerenter", burst);  // al pasar el ratón
    setInterval(burst, 6500);                  // ráfagas periódicas
  }
})();
