/* ============================================================
   Portafolio · María José Clavijo Rodríguez
   Interacciones: menú, filtros, animaciones y efecto typing
   ============================================================ */

// Año dinámico
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ---------- Menú móvil ----------
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(open));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// ---------- Filtro de proyectos ----------
const chips = Array.from(document.querySelectorAll(".chip"));
const cards = Array.from(document.querySelectorAll("#project-grid .card"));
const empty = document.querySelector(".empty");

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    chips.forEach((c) => {
      c.classList.remove("is-active");
      c.setAttribute("aria-selected", "false");
    });
    chip.classList.add("is-active");
    chip.setAttribute("aria-selected", "true");

    const filter = chip.dataset.filter;
    let visible = 0;

    cards.forEach((card) => {
      const tags = (card.dataset.tags || "").split(/\s+/);
      const show = filter === "all" || tags.includes(filter);
      card.classList.toggle("is-hidden", !show);
      if (show) visible += 1;
    });

    if (empty) empty.hidden = visible > 0;
  });
});

// ---------- Aparición al hacer scroll ----------
const revealEls = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
  );
  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("is-visible"));
}

// ---------- Efecto typing en el hero ----------
const typedEl = document.getElementById("typed");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const ROLES = [
  "ciberseguridad · pentesting",
  "análisis de redes y tráfico",
  "laboratorios de hacking ético",
  "automatización con Python y Bash",
  "IoT y sistemas embebidos",
];

if (typedEl && !reduceMotion) {
  let roleIndex = 0;
  let charIndex = 0;
  let deleting = false;

  const tick = () => {
    const current = ROLES[roleIndex];
    typedEl.textContent = current.slice(0, charIndex);

    let delay = deleting ? 35 : 70;

    if (!deleting && charIndex === current.length) {
      delay = 1900; // pausa al terminar de escribir
      deleting = true;
    } else if (deleting && charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % ROLES.length;
      delay = 320;
    }

    charIndex += deleting ? -1 : 1;
    window.setTimeout(tick, delay);
  };

  charIndex = 0;
  tick();
} else if (typedEl) {
  typedEl.textContent = ROLES[0];
}
