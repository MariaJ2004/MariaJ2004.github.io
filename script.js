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
const divider = document.querySelector(".grid-divider");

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

    // El separador "otros proyectos" solo tiene sentido sin filtro.
    if (divider) divider.classList.toggle("is-hidden", filter !== "all");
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
// El HTML ya contiene el rol por defecto, así que si el JS falla
// o el navegador prefiere menos movimiento, el texto sigue visible.
const typedEl = document.getElementById("typed");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const ROLES = [
  "Analista de ciberseguridad en formación",
  "Análisis de redes y tráfico",
  "Análisis de malware en laboratorio",
  "Fundamentos de pentesting",
  "IoT y sistemas embebidos",
];

if (typedEl && !reduceMotion) {
  let roleIndex = 0;
  let charIndex = ROLES[0].length; // arranca mostrando el rol completo
  let deleting = false;

  const tick = () => {
    const current = ROLES[roleIndex];
    typedEl.textContent = current.slice(0, charIndex);

    let delay = deleting ? 32 : 62;

    if (!deleting && charIndex >= current.length) {
      delay = 2100; // pausa con el rol completo
      deleting = true;
    } else if (deleting && charIndex <= 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % ROLES.length;
      charIndex = 0;
      delay = 300;
    } else {
      charIndex += deleting ? -1 : 1;
    }

    window.setTimeout(tick, delay);
  };

  window.setTimeout(tick, 2100);
} else if (typedEl && !typedEl.textContent.trim()) {
  typedEl.textContent = ROLES[0];
}
