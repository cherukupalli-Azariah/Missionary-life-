const starHeader = document.querySelector(".story-header");

window.addEventListener("scroll", () => {
  starHeader.style.boxShadow =
    window.scrollY > 20 ? "0 8px 28px rgba(21, 47, 99, 0.09)" : "none";
}, { passive: true });
