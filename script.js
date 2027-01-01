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

  // Native <details> hides its content as soon as it closes, so keep it open
  // until the closing transition ends. A second click reverses it midway.
  const collapsed = "expandable-card--collapsed";
  const openCard = (card, content) => {
    if (!card.open) {
      card.classList.add(collapsed);
      card.open = true;
      void content.offsetHeight; // Start the transition from the closed state
    }
    card.classList.remove(collapsed);
  };
  const closeCard = async (card, content) => {
    reserveScrollSpace();
    card.classList.add(collapsed);
    await Promise.allSettled(content.getAnimations().map((a) => a.finished));
    if (!card.classList.contains(collapsed)) return;
    card.open = false;
    card.classList.remove(collapsed);
  };

  // The whole card is clickable, except for the links in its list.
  document.querySelectorAll(".expandable-card").forEach((card) => {
    const content = card.querySelector(".expandable-card__content");
    card.addEventListener("click", (event) => {
      if (event.target.closest("a, button, input, select, textarea, label")) return;
      event.preventDefault();
      if (card.open && !card.classList.contains(collapsed)) closeCard(card, content);
      else openCard(card, content);
    });
  });
});
