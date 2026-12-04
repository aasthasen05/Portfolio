// =========================================================
// 1. Theme Switcher (System -> Light -> Dark)
// =========================================================
const themeToggle = document.getElementById("theme-toggle");
const root = document.documentElement;
const systemQuery = window.matchMedia("(prefers-color-scheme: dark)");

const icons = {
  system: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`,
  light: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`,
  dark: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`
};

const modes = ["system", "light", "dark"];
let currentMode = localStorage.getItem("theme-mode") || "system";

function applyTheme(mode) {
  const effectiveTheme = mode === "system" ? (systemQuery.matches ? "dark" : "light") : mode;
  root.setAttribute("data-theme", effectiveTheme);
  themeToggle.innerHTML = icons[mode];
  themeToggle.title = `Theme: ${mode.charAt(0).toUpperCase() + mode.slice(1)}`;
}

themeToggle.addEventListener("click", () => {
  currentMode = modes[(modes.indexOf(currentMode) + 1) % modes.length];
  localStorage.setItem("theme-mode", currentMode);
  applyTheme(currentMode);
});

systemQuery.addEventListener("change", () => {
  if (currentMode === "system") applyTheme("system");
});

applyTheme(currentMode);

// =========================================================
// 2. Smooth Staggered Scroll-Reveal & Active Nav Highlight
// =========================================================
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

document.querySelectorAll("section, .card").forEach((el) => {
  el.classList.add("reveal");
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
);

document.querySelectorAll(".reveal").forEach((el, index) => {
  el.style.transitionDelay = `${(index % 4) * 60}ms`;
  revealObserver.observe(el);
});

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      }
    });
  },
  { rootMargin: "-35% 0px -55% 0px" }
);

sections.forEach((section) => navObserver.observe(section));

// =========================================================
// 3. Card-Only Cursor Spotlight
// =========================================================
document.querySelectorAll(".card").forEach((card) => {
  card.addEventListener("pointermove", (e) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  });
});

// =========================================================
// 4. One-Click Email Copy with Checkmark Feedback
// =========================================================
const copyBtn = document.getElementById("copy-email");
const copyIcon = copyBtn.innerHTML;
const checkIcon = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>`;

copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText("aastha.sen05@gmail.com");
    copyBtn.innerHTML = checkIcon;
    copyBtn.style.color = "var(--accent)";
    copyBtn.style.borderColor = "var(--accent)";
    setTimeout(() => {
      copyBtn.innerHTML = copyIcon;
      copyBtn.style.color = "";
      copyBtn.style.borderColor = "";
    }, 1800);
  } catch {
    window.location.href = "mailto:aastha.sen05@gmail.com";
  }
});

// =========================================================
// 5. Contact Form Mailto Handler
// =========================================================
const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("sender-name").value.trim();
  const email = document.getElementById("sender-email").value.trim();
  const message = document.getElementById("sender-message").value.trim();

  const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
  window.location.href = `mailto:aastha.sen05@gmail.com?subject=${subject}&body=${body}`;
});