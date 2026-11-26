// Année du footer
document.getElementById("year").textContent = new Date().getFullYear();

// Filtres des réalisations
const filters = document.querySelectorAll(".filter");
const works = document.querySelectorAll(".work");
filters.forEach((btn) => {
  btn.addEventListener("click", () => {
    const cat = btn.dataset.filter;
    filters.forEach((b) => {
      b.classList.toggle("is-active", b === btn);
      b.setAttribute("aria-pressed", b === btn);
    });
    works.forEach((w) => { w.hidden = cat !== "all" && w.dataset.cat !== cat; });
    document.querySelector(".works").classList.toggle("is-filtered", cat !== "all");
  });
});

// Apparition douce des blocs au scroll
const targets = document.querySelectorAll(".skills li, .work, .timeline li, .about-text");
if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  targets.forEach((el) => { el.classList.add("reveal"); io.observe(el); });
}
