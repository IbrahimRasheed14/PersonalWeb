// =========================================================
// Ibrahim Rasheed: personal site interactions
// =========================================================

// ---------- Theme (dark / light), remembered between visits ----------
const root = document.documentElement;
const savedTheme = localStorage.getItem("theme");
if (savedTheme) root.setAttribute("data-theme", savedTheme);

document.querySelector(".theme-toggle")?.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
  root.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
});

// ---------- Mobile menu ----------
const toggle = document.querySelector(".nav__toggle");
const links = document.querySelector(".nav__links");

toggle?.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});

links?.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  })
);

// ---------- Nav border on scroll ----------
const nav = document.querySelector(".nav");
const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 10);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// ---------- Highlight the current section in the nav ----------
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav__links a");
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((a) =>
        a.classList.toggle("active", a.getAttribute("href") === `#${entry.target.id}`)
      );
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);
sections.forEach((s) => sectionObserver.observe(s));

// ---------- Fade-in on scroll ----------
const revealTargets = document.querySelectorAll(
  ".section__title, .about__text, .about__card, .job, .project, .skill-group, .card, .contact__inner"
);
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
revealTargets.forEach((el) => {
  el.classList.add("reveal");
  revealObserver.observe(el);
});

// ---------- Typing effect in the hero ----------
// Edit the phrases in index.html: data-words="phrase one|phrase two|..."
const typed = document.querySelector(".typed");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (typed && !reduceMotion) {
  const words = typed.dataset.words.split("|");
  let w = 0;
  let c = words[0].length;
  let deleting = true;

  const tick = () => {
    const word = words[w];
    typed.textContent = word.slice(0, c);

    let delay = deleting ? 45 : 90;
    if (!deleting && c === word.length) {
      delay = 1800;
      deleting = true;
    } else if (deleting && c === 0) {
      deleting = false;
      w = (w + 1) % words.length;
      delay = 300;
    } else {
      c += deleting ? -1 : 1;
    }
    setTimeout(tick, delay);
  };
  setTimeout(tick, 2200);
}

// ---------- Footer year ----------
document.getElementById("year").textContent = new Date().getFullYear();
