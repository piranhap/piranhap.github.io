const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ============ TYPING EFFECT ============
// The full sentence lives in the parent's aria-label; this is decoration only.
const phrases = [
  "show my work.",
  "teach what I learn.",
  "fine-tune small models.",
  "build AI agents.",
  "sync dotfiles in Rust.",
  "keep a community alive.",
];
const typedEl = document.getElementById("typed");
let pi = 0, ci = 0, deleting = false;

function typeLoop() {
  const word = phrases[pi];
  typedEl.textContent = word.slice(0, ci);
  if (!deleting) {
    if (ci++ < word.length) return setTimeout(typeLoop, 60);
    deleting = true;
    return setTimeout(typeLoop, 1600);
  }
  if (ci-- > 0) return setTimeout(typeLoop, 30);
  deleting = false;
  pi = (pi + 1) % phrases.length;
  setTimeout(typeLoop, 300);
}
if (typedEl && !reduceMotion) typeLoop();

// ============ SCROLL REVEAL ============
const revealEls = document.querySelectorAll(".reveal");
if (reduceMotion || !("IntersectionObserver" in window)) {
  revealEls.forEach((el) => el.classList.add("visible"));
} else {
  const observer = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("visible");
      observer.unobserve(e.target);
    }),
    { threshold: 0.12 }
  );
  revealEls.forEach((el) => observer.observe(el));
}

// ============ TAG FILTERING ============
const tagBar = document.getElementById("tagBar");
const cards = document.querySelectorAll(".project-card");
tagBar?.addEventListener("click", (e) => {
  const btn = e.target.closest(".tag");
  if (!btn) return;
  tagBar.querySelectorAll(".tag").forEach((t) => {
    t.classList.toggle("active", t === btn);
    t.setAttribute("aria-pressed", String(t === btn));
  });
  const tag = btn.dataset.tag;
  cards.forEach((card) => {
    const show = tag === "all" || card.dataset.tags.split(" ").includes(tag);
    card.classList.toggle("hidden", !show);
    if (show && !reduceMotion) {
      card.classList.remove("visible");
      requestAnimationFrame(() => card.classList.add("visible"));
    }
  });
});

// ============ CURSOR GLOW ============
const glow = document.getElementById("cursorGlow");
if (glow && !reduceMotion) {
  window.addEventListener("pointermove", (e) => {
    glow.style.left = e.clientX + "px";
    glow.style.top = e.clientY + "px";
  });
}

// ============ MOBILE NAV ============
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
function setNav(open) {
  navLinks.classList.toggle("open", open);
  navToggle.setAttribute("aria-expanded", String(open));
}
navToggle?.addEventListener("click", () => setNav(!navLinks.classList.contains("open")));
navLinks?.addEventListener("click", (e) => e.target.closest("a") && setNav(false));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && navLinks?.classList.contains("open")) {
    setNav(false);
    navToggle.focus();
  }
});
