document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  document.querySelectorAll("[data-scroll-top]").forEach((button) => {
    button.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    });
  });

  // Closing a panel near the bottom makes the page shorter than the scroll
  // position. The browser would then pull the page back up and move the header
  // that was just clicked, so keep that space until the visitor scrolls up.
  const page = document.documentElement;
  const viewBottom = () => Math.ceil(window.scrollY + window.innerHeight);
  const reserveScrollSpace = () => {
    page.style.minHeight = `${viewBottom()}px`;
  };
  window.addEventListener(
    "scroll",
    () => {
      if (viewBottom() < parseFloat(page.style.minHeight)) reserveScrollSpace();
    },
    { passive: true },
  );

  // The summary handles pointer and keyboard input natively. Keep the
  // surrounding card clickable without intercepting links in the list.
  document.querySelectorAll(".expandable-card").forEach((card) => {
    card.addEventListener("click", (event) => {
      if (event.target.closest("a, button, input, select, textarea, label")) return;
      if (card.open) reserveScrollSpace();
      if (!event.target.closest("summary")) card.open = !card.open;
    });
  });
});
