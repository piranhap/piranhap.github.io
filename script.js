// ============ TYPING EFFECT ============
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
typeLoop();

// ============ SCROLL REVEAL ============
const observer = new IntersectionObserver(
  (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// ============ COUNTER ANIMATION ============
const counters = document.querySelectorAll(".stat-num");
const countObs = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const el = e.target, target = +el.dataset.count;
    let n = 0;
    const step = Math.max(1, Math.ceil(target / 40));
    const tick = setInterval(() => {
      n += step;
      el.textContent = Math.min(n, target);
      if (n >= target) clearInterval(tick);
    }, 40);
    countObs.unobserve(el);
  });
}, { threshold: 0.6 });
counters.forEach((c) => countObs.observe(c));

// ============ TAG FILTERING ============
const tagBar = document.getElementById("tagBar");
const cards = document.querySelectorAll(".project-card");
tagBar.addEventListener("click", (e) => {
  const btn = e.target.closest(".tag");
  if (!btn) return;
  tagBar.querySelectorAll(".tag").forEach((t) => t.classList.remove("active"));
  btn.classList.add("active");
  const tag = btn.dataset.tag;
  cards.forEach((card) => {
    const show = tag === "all" || card.dataset.tags.split(" ").includes(tag);
    card.classList.toggle("hidden", !show);
    if (show) {
      card.classList.remove("visible");
      requestAnimationFrame(() => card.classList.add("visible"));
    }
  });
});

// ============ CURSOR GLOW ============
const glow = document.getElementById("cursorGlow");
window.addEventListener("pointermove", (e) => {
  glow.style.left = e.clientX + "px";
  glow.style.top = e.clientY + "px";
});

// ============ MOBILE NAV ============
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
navToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.addEventListener("click", () => navLinks.classList.remove("open"));