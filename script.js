// Project filters. Without this file the page is fully readable: every project
// is listed and the filter buttons stay hidden (CSS shows them under .js).
(() => {
  const bar = document.getElementById("tagBar");
  const list = document.getElementById("projectList");
  const status = document.getElementById("filterStatus");
  if (!bar || !list) return;

  const entries = [...list.querySelectorAll(".entry")];
  const buttons = [...bar.querySelectorAll(".tag")];

  function apply(btn) {
    const tag = btn.dataset.tag;
    buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    let shown = 0;
    entries.forEach((el) => {
      const show = tag === "all" || el.dataset.tags.split(" ").includes(tag);
      el.hidden = !show;
      if (show) shown++;
    });
    status.textContent = tag === "all"
      ? `showing all ${entries.length}`
      : `showing ${shown} of ${entries.length} · ${btn.textContent.trim()}`;
  }

  bar.addEventListener("click", (e) => {
    const btn = e.target.closest(".tag");
    if (btn) apply(btn);
  });
  document.documentElement.classList.add("js");
  apply(buttons.find((b) => b.dataset.tag === "all") || buttons[0]);
})();

// Trace replay stepper (homepage #evals). Without JS every step stays visible
// as a readable list; JS collapses it to one step at a time under .ready.
// Playback only starts on an explicit Play press — never autoplays on load.
(() => {
  const root = document.getElementById("traceStepper");
  if (!root) return;
  const steps = [...root.querySelectorAll(".trace-step")];
  const status = root.querySelector("[data-trace-status]");
  const prevBtn = root.querySelector('[data-trace="prev"]');
  const playBtn = root.querySelector('[data-trace="play"]');
  const nextBtn = root.querySelector('[data-trace="next"]');
  if (!steps.length || !status || !prevBtn || !playBtn || !nextBtn) return;

  let index = 0;
  let timer = null;

  const show = (n) => {
    index = Math.max(0, Math.min(steps.length - 1, n));
    steps.forEach((el, i) => el.classList.toggle("active", i === index));
    status.textContent = `step ${index + 1} of ${steps.length}`;
    prevBtn.disabled = index === 0;
    nextBtn.disabled = index === steps.length - 1;
  };

  const stop = () => {
    if (timer) clearInterval(timer);
    timer = null;
    playBtn.textContent = "play";
    playBtn.setAttribute("aria-pressed", "false");
    status.setAttribute("aria-live", "polite");
  };

  const play = () => {
    if (timer) { stop(); return; }
    // Reduced motion: Play steps once instead of auto-advancing on a timer.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      if (index < steps.length - 1) show(index + 1);
      return;
    }
    if (index === steps.length - 1) show(0);
    status.setAttribute("aria-live", "off");
    playBtn.textContent = "pause";
    playBtn.setAttribute("aria-pressed", "true");
    timer = setInterval(() => {
      if (index === steps.length - 1) stop();
      else show(index + 1);
    }, 2600);
  };

  prevBtn.addEventListener("click", () => { stop(); show(index - 1); });
  nextBtn.addEventListener("click", () => { stop(); show(index + 1); });
  playBtn.addEventListener("click", play);

  root.classList.add("ready");
  show(0);
})();
