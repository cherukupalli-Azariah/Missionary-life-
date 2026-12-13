document.getElementById("year").textContent = new Date().getFullYear();

const header = document.querySelector(".topbar");
let lastY = window.scrollY;

window.addEventListener("scroll", () => {
  const currentY = window.scrollY;
  header.style.boxShadow =
    currentY > 20 ? "0 8px 30px rgba(29, 42, 38, 0.07)" : "none";
  lastY = currentY;
}, { passive: true });
