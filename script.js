// Progressive enhancement only. Without this file the page is fully readable:
// every section is visible, the menu shows as a plain row of links, and the
// tagline reads "I build things and show my work." Each feature below adds a
// class to <html> once it has initialized, and the CSS keys off those classes.
(() => {
  const root = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const narrow = window.matchMedia("(max-width: 720px)");
  const onChange = (mq, fn) =>
    mq.addEventListener ? mq.addEventListener("change", fn) : mq.addListener(fn);

  // ============ MOBILE NAV ============
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  if (navToggle && navLinks) {
    const isOpen = () => navLinks.classList.contains("open");
    const setNav = (open) => {
      navLinks.classList.toggle("open", open);
      navToggle.setAttribute("aria-expanded", String(open));
    };
    navToggle.addEventListener("click", () => setNav(!isOpen()));
    navLinks.addEventListener("click", (e) => {
      if (e.target.closest("a")) setNav(false);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && isOpen()) {
        setNav(false);
        navToggle.focus();
      }
    });
    document.addEventListener("click", (e) => {
      if (isOpen() && !navLinks.contains(e.target) && !navToggle.contains(e.target)) setNav(false);
    });
    // Crossing into (or out of) the desktop layout always starts closed.
    onChange(narrow, () => setNav(false));
    setNav(false);
    root.classList.add("nav-ready");
    requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add("nav-anim")));
  }

  // ============ TAG FILTERING ============
  const tagBar = document.getElementById("tagBar");
  const cards = [...document.querySelectorAll(".project-card")];
  const status = document.getElementById("filterStatus");
  tagBar?.addEventListener("click", (e) => {
    const btn = e.target.closest(".tag");
    if (!btn) return;
    tagBar.querySelectorAll(".tag").forEach((t) => {
      t.classList.toggle("active", t === btn);
      t.setAttribute("aria-pressed", String(t === btn));
    });
    const tag = btn.dataset.tag;
    let shown = 0;
    cards.forEach((card) => {
      const show = tag === "all" || card.dataset.tags.split(" ").includes(tag);
      // `hidden` = display:none, so links inside hidden cards are unreachable.
      card.hidden = !show;
      if (show) {
        card.classList.add("visible");
        shown++;
      }
    });
    if (status) {
      status.textContent = tag === "all"
        ? `Showing all ${cards.length} entries.`
        : `Showing ${shown} of ${cards.length} entries tagged ${btn.textContent.trim()}.`;
    }
  });

  // ============ TYPING EFFECT ============
  // Wide screens only, and never with reduced motion. The full sentence is in
  // a screen-reader-only span; this is decoration.
  const phrases = [
    "show my work.",
    "teach what I learn.",
    "fine-tune small models.",
    "build AI agents.",
    "sync dotfiles in Rust.",
    "keep a community alive.",
  ];
  const typedEl = document.getElementById("typed");
  let timer = null;
  let pi = 0, ci = 0, deleting = false;

  function typeLoop() {
    const word = phrases[pi];
    typedEl.textContent = word.slice(0, ci);
    if (!deleting) {
      if (ci++ < word.length) return (timer = setTimeout(typeLoop, 60));
      deleting = true;
      return (timer = setTimeout(typeLoop, 1600));
    }
    if (ci-- > 0) return (timer = setTimeout(typeLoop, 30));
    deleting = false;
    pi = (pi + 1) % phrases.length;
    timer = setTimeout(typeLoop, 300);
  }
  function updateTyping() {
    clearTimeout(timer);
    timer = null;
    const animate = !reduceMotion.matches && !narrow.matches;
    root.classList.toggle("typing", animate);
    if (animate) {
      pi = 0; ci = phrases[0].length; deleting = false;
      timer = setTimeout(typeLoop, 1600);
    } else {
      typedEl.textContent = phrases[0];
    }
  }
  if (typedEl) {
    updateTyping();
    onChange(reduceMotion, updateTyping);
    onChange(narrow, updateTyping);
  }

  // ============ CURSOR GLOW ============
  const glow = document.getElementById("cursorGlow");
  if (glow && !reduceMotion.matches) {
    window.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      glow.style.left = e.clientX + "px";
      glow.style.top = e.clientY + "px";
    }, { passive: true });
    root.classList.add("glow-ready");
  }

  // ============ SCROLL REVEAL ============
  // Anything already on screen is marked visible before effects switch on, so
  // nothing flashes out and back in. Only below-the-fold blocks fade up.
  if (!reduceMotion.matches && "IntersectionObserver" in window) {
    const revealEls = [...document.querySelectorAll(".reveal")];
    revealEls.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) el.classList.add("visible");
    });
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("visible");
        observer.unobserve(e.target);
      }),
      { threshold: 0.12 }
    );
    revealEls.filter((el) => !el.classList.contains("visible")).forEach((el) => observer.observe(el));
    root.classList.add("reveal-ready");
  }
})();
