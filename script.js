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
