// Move only the optical layer. The photo and text stay fixed.
(() => {
  const hero = document.querySelector(".hero");
  const motion = matchMedia("(prefers-reduced-motion: no-preference) and (pointer: fine)");
  function shift(x, y) {
    hero.style.setProperty("--dx", x + "px");
    hero.style.setProperty("--dy", y + "px");
  }
  hero.addEventListener("pointermove", (event) => {
    if (!motion.matches || event.pointerType !== "mouse") return;
    const box = hero.getBoundingClientRect();
    shift((event.clientX / box.width - 0.5) * 30, ((event.clientY - box.top) / box.height - 0.5) * 22);
  });
  hero.addEventListener("pointerleave", () => shift(0, 0));
})();
