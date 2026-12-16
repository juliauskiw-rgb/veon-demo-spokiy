// Page behaviour (progressive enhancement: everything is readable and callable without it).
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Header: compact after the first screen starts to scroll.
const header = document.querySelector<HTMLElement>("[data-header]");
if (header) {
  const onScroll = () => header.classList.toggle("is-compact", window.scrollY > 24);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

// Mobile menu: native <dialog> (focus stays inside, Esc closes, focus returns to the button).
const menu = document.querySelector<HTMLDialogElement>("#menu");
const openBtn = document.querySelector<HTMLButtonElement>("[data-menu-open]");
if (menu && openBtn && typeof menu.showModal === "function") {
  openBtn.addEventListener("click", () => {
    menu.showModal();
    openBtn.setAttribute("aria-expanded", "true");
    menu.querySelectorAll<HTMLElement>(".future-link").forEach(fit);
  });
  menu.addEventListener("close", () => openBtn.setAttribute("aria-expanded", "false"));
  menu.querySelector("[data-menu-close]")?.addEventListener("click", () => menu.close());
  menu.querySelectorAll<HTMLAnchorElement>("[data-menu-link]").forEach((a) =>
    a.addEventListener("click", (e) => {
      // Close first, then scroll: closing the modal returns focus to the menu
      // button, which would otherwise cancel the anchor jump.
      const id = a.getAttribute("href") || "";
      const target = id.startsWith("#") ? document.querySelector<HTMLElement>(id) : null;
      if (!target) { menu.close(); return; }
      e.preventDefault();
      menu.close();
      openBtn.blur();
      setTimeout(() => {
        target.scrollIntoView({ block: "start", behavior: "instant" as ScrollBehavior });
        history.replaceState(null, "", id);
        const focusable = target.querySelector<HTMLElement>("h2, h1") ?? target;
        if (!focusable.hasAttribute("tabindex")) focusable.setAttribute("tabindex", "-1");
        focusable.focus({ preventScroll: true });
      }, 0);
    }),
  );
  // Close if the viewport grows past the mobile layout.
  window.matchMedia("(min-width: 1024px)").addEventListener("change", (e) => { if (e.matches && menu.open) menu.close(); });
} else if (openBtn) {
  openBtn.hidden = true;
}

// Prices: tabs «Похорон / Кремація» (arrows, Home/End; roving tabindex). Without JS both panels are shown.
document.querySelectorAll<HTMLElement>("[data-tabs]").forEach((root) => {
  const list = root.querySelector<HTMLElement>("[data-tablist]");
  if (!list) return;
  const tabs = Array.from(list.querySelectorAll<HTMLButtonElement>("[role=tab]"));
  const panels = tabs.map((t) => document.getElementById(t.getAttribute("aria-controls") || ""));
  panels.forEach((p, i) => {
    if (!p) return;
    p.setAttribute("role", "tabpanel");
    p.removeAttribute("aria-label");
    p.setAttribute("aria-labelledby", tabs[i].id);
    p.tabIndex = -1;
  });
  const select = (idx: number, focus: boolean) => {
    tabs.forEach((t, i) => {
      const on = i === idx;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      const p = panels[i];
      if (!p) return;
      const wasHidden = p.hidden;
      p.hidden = !on;
      if (on && wasHidden && !reduce) {
        p.classList.remove("is-entering");
        void p.offsetWidth;
        p.classList.add("is-entering");
      }
    });
    list.style.setProperty("--tab", String(idx));
    if (focus) tabs[idx].focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => select(i, false));
    t.addEventListener("keydown", (e) => {
      const last = tabs.length - 1;
      let next = -1;
      if (e.key === "ArrowRight") next = i === last ? 0 : i + 1;
      else if (e.key === "ArrowLeft") next = i === 0 ? last : i - 1;
      else if (e.key === "Home") next = 0;
      else if (e.key === "End") next = last;
      if (next >= 0) { e.preventDefault(); select(next, true); }
    });
  });
  list.hidden = false;
  root.setAttribute("data-ready", "");
  select(0, false);
});

// first-steps: steps 1→4 appear in order once the list enters the viewport.
const steps = document.querySelector<HTMLElement>("[data-steps]");
if (steps) {
  if (reduce || !("IntersectionObserver" in window)) steps.classList.add("is-in");
  else {
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { steps.classList.add("is-in"); io.disconnect(); }
    }, { rootMargin: "0px 0px -15% 0px", threshold: 0.05 });
    io.observe(steps);
  }
}

// FutureLink: keep the note inside the viewport; show it on tap as well as on hover and focus.
const fit = (el: HTMLElement) => {
  const note = el.querySelector<HTMLElement>(".future-link__note");
  if (!note) return;
  el.style.removeProperty("--tip-x");
  const r = note.getBoundingClientRect();
  const max = document.documentElement.clientWidth - 8;
  if (r.right > max) el.style.setProperty("--tip-x", `${Math.round(max - r.right)}px`);
};
document.querySelectorAll<HTMLElement>(".future-link").forEach((el) => {
  let timer = 0;
  el.addEventListener("pointerenter", () => fit(el));
  el.addEventListener("focus", () => fit(el));
  el.addEventListener("click", () => {
    fit(el);
    el.classList.add("is-tip");
    window.clearTimeout(timer);
    timer = window.setTimeout(() => el.classList.remove("is-tip"), 2400);
  });
  el.addEventListener("blur", () => el.classList.remove("is-tip"));
});

// Pre-fit all notes (and again on resize) so hidden notes never extend past the viewport edge.
const fitAll = () => document.querySelectorAll<HTMLElement>(".future-link").forEach(fit);
fitAll();
document.fonts?.ready.then(fitAll);
window.addEventListener("load", fitAll);
let rt = 0;
window.addEventListener("resize", () => { window.clearTimeout(rt); rt = window.setTimeout(fitAll, 150); });
