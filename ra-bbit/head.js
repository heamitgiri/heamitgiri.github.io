/* The header while scrolling: small on the way down, whole on the way up, and dark or light like what is under it. */
(() => {
  const nav = document.querySelector("nav[aria-label=Main]"), mouse = matchMedia("(hover: hover)").matches;
  let last = scrollY, turn = scrollY, down = false, over = false, wait = false;
  function draw() {
    const y = Math.max(0, scrollY), end = document.documentElement.scrollHeight - innerHeight;
    // A small shake of the finger is not a change of direction.
    if (y > last !== down) { if (Math.abs(y - turn) > 14) { down = y > last; turn = y; } } else turn = y;
    last = y; const float = y > 40;
    nav.classList.toggle("float", float); nav.classList.toggle("small", float && down && !(over && innerWidth > 760) && !nav.classList.contains("open"));
    nav.style.setProperty("--read", end > 0 ? Math.min(1, y / end).toFixed(3) : 0);
    const under = document.elementsFromPoint(innerWidth / 2, nav.offsetTop + 30).find((e) => !nav.contains(e));
    nav.classList.toggle("light", !!under && !!under.closest(".day") && !under.closest(".out,.door,footer"));
  }
  const ask = () => { if (!wait) { wait = true; requestAnimationFrame(() => { wait = false; draw(); }); } };
  addEventListener("scroll", ask, { passive: true }); addEventListener("resize", ask);
  if (mouse) { nav.addEventListener("pointerenter", () => { over = true; draw(); }); nav.addEventListener("pointerleave", () => { over = nav.contains(document.activeElement) && document.activeElement.matches(":focus-visible"); draw(); }); }
  nav.addEventListener("focusin", (e) => { if (e.target.matches(":focus-visible")) { over = true; draw(); } }); nav.addEventListener("focusout", (e) => { if (!nav.contains(e.relatedTarget)) { over = false; draw(); } });
  nav.querySelector(".more").addEventListener("click", ask); document.addEventListener("click", ask);
  draw();
})();
/* Products */
(() => {
  const nav = document.querySelector("nav[aria-label=Main]"), b = nav.querySelector(".pbtn"); if (!b) return;
  const set = (on) => { nav.classList.toggle("pick", on); b.setAttribute("aria-expanded", on); };
  b.addEventListener("click", () => set(!nav.classList.contains("pick")));
  document.addEventListener("click", (e) => { if (!e.target.closest(".prod") || e.target.closest(".menu a")) set(false); });
  nav.addEventListener("focusout", (e) => { if (e.relatedTarget && !e.relatedTarget.closest(".prod")) set(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("pick")) { set(false); b.focus(); } });
  addEventListener("scroll", () => { if (nav.classList.contains("small")) set(false); }, { passive: true });
})();
