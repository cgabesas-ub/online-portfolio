
// ===== Typing effect =====
const phrases = [
  "embedded systems",
  "robotics projects",
  "clean software",
  "circuits & code",
  "things that work"
];

const typedEl = document.getElementById("typed");

let phraseIdx = 0;
let charIdx = 0;
let deleting = false;

function typeLoop() {
  if (!typedEl) return;

  const current = phrases[phraseIdx];

  if (!deleting) {
    typedEl.textContent = current.substring(0, ++charIdx);

    if (charIdx === current.length) {
      deleting = true;
      setTimeout(typeLoop, 1500);
      return;
    }
  } else {
    typedEl.textContent = current.substring(0, --charIdx);

    if (charIdx === 0) {
      deleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
    }
  }

  setTimeout(typeLoop, deleting ? 40 : 90);
}

typeLoop();

// ===== Mobile menu =====
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

navToggle?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");

  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks?.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle?.setAttribute("aria-expanded", "false");
  });
});

// ===== Reveal on scroll =====
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll(
    ".section, .project-card, .skill-category, .contact-card"
  ).forEach(el => {
    el.classList.add("reveal");
    observer.observe(el);
  });
}

// ===== Current year =====
const yearEl = document.getElementById("year");

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}
