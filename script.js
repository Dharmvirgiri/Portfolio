const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
const links = [...document.querySelectorAll(".nav-links a")];
const sections = [...document.querySelectorAll("main section[id]")];
const revealItems = document.querySelectorAll(".reveal");
const progressBar = document.querySelector(".progress-bar");
const cursorGlow = document.querySelector(".cursor-glow");
const themeCycleBtn = document.querySelector(".theme-cycle");
const typingText = document.querySelector(".typing-text");
const surpriseBtn = document.querySelector("#surpriseBtn");
const promptBtn = document.querySelector("#promptBtn");
const promptText = document.querySelector("#promptText");
const pulseBtn = document.querySelector("#pulseBtn");
const root = document.documentElement;

const themes = [
  {
    name: "Ocean Pop",
    bg: "#eef2ff",
    bg2: "#fff1f2",
    bg3: "#ecfeff",
    brand: "#2563eb",
    brandDark: "#1d4ed8",
    accent: "#ec4899",
    accent2: "#f59e0b"
  },
  {
    name: "Neon Mint",
    bg: "#ecfeff",
    bg2: "#f0fdf4",
    bg3: "#fdf4ff",
    brand: "#0ea5e9",
    brandDark: "#0284c7",
    accent: "#22c55e",
    accent2: "#eab308"
  },
  {
    name: "Sunset Vibe",
    bg: "#fff7ed",
    bg2: "#fef2f2",
    bg3: "#f5f3ff",
    brand: "#f97316",
    brandDark: "#ea580c",
    accent: "#8b5cf6",
    accent2: "#ec4899"
  }
];

let themeIndex = Number(localStorage.getItem("portfolio_theme") || 0);
if (Number.isNaN(themeIndex) || themeIndex < 0 || themeIndex >= themes.length) {
  themeIndex = 0;
}

const applyTheme = (theme) => {
  root.style.setProperty("--bg", theme.bg);
  root.style.setProperty("--bg2", theme.bg2);
  root.style.setProperty("--bg3", theme.bg3);
  root.style.setProperty("--brand", theme.brand);
  root.style.setProperty("--brand-dark", theme.brandDark);
  root.style.setProperty("--accent", theme.accent);
  root.style.setProperty("--accent-2", theme.accent2);
  if (themeCycleBtn) themeCycleBtn.textContent = theme.name;
};

applyTheme(themes[themeIndex]);

themeCycleBtn?.addEventListener("click", () => {
  themeIndex = (themeIndex + 1) % themes.length;
  applyTheme(themes[themeIndex]);
  localStorage.setItem("portfolio_theme", String(themeIndex));
});

revealItems.forEach((item) => {
  const delay = item.dataset.delay || "0";
  item.style.setProperty("--delay", `${delay}ms`);
});

menuToggle?.addEventListener("click", () => {
  nav?.classList.toggle("open");
  const isOpen = nav?.classList.contains("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

links.forEach((link) => {
  link.addEventListener("click", () => {
    nav?.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

const setActiveLink = () => {
  const scrollY = window.scrollY + 140;

  sections.forEach((section) => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute("id");
    const isActive = scrollY >= top && scrollY < top + height;

    if (isActive) {
      links.forEach((l) => l.classList.remove("active"));
      const activeLink = document.querySelector(`.nav-links a[href="#${id}"]`);
      activeLink?.classList.add("active");
    }
  });
};

window.addEventListener("scroll", setActiveLink);
window.addEventListener("load", setActiveLink);

const updateProgress = () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  if (progressBar) progressBar.style.width = `${progress}%`;
};

window.addEventListener("scroll", updateProgress);
window.addEventListener("load", updateProgress);

window.addEventListener("mousemove", (event) => {
  if (!cursorGlow) return;
  cursorGlow.style.left = `${event.clientX}px`;
  cursorGlow.style.top = `${event.clientY}px`;
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealItems.forEach((item) => observer.observe(item));

const words = ["Colorful Interfaces", "Animated Experiences", "Creative Frontend Magic"];
let wordIndex = 0;
let charIndex = 0;
let deleting = false;

const typeWriter = () => {
  if (!typingText) return;

  const currentWord = words[wordIndex];
  typingText.textContent = deleting
    ? currentWord.slice(0, charIndex--)
    : currentWord.slice(0, charIndex++);

  if (!deleting && charIndex > currentWord.length) {
    deleting = true;
    setTimeout(typeWriter, 1100);
    return;
  }

  if (deleting && charIndex < 0) {
    deleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    charIndex = 0;
  }

  setTimeout(typeWriter, deleting ? 45 : 85);
};

typeWriter();

const colors = ["#60a5fa", "#ec4899", "#22c55e", "#f59e0b", "#8b5cf6"];

const createSparkles = (originX, originY) => {
  for (let i = 0; i < 28; i += 1) {
    const dot = document.createElement("span");
    dot.className = "sparkle";
    dot.style.left = `${originX}px`;
    dot.style.top = `${originY}px`;
    dot.style.background = colors[i % colors.length];

    const angle = (Math.PI * 2 * i) / 28;
    const radius = 75 + Math.random() * 80;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;

    dot.style.setProperty("--x", `${x}px`);
    dot.style.setProperty("--y", `${y}px`);

    document.body.appendChild(dot);
    setTimeout(() => dot.remove(), 320);
  }
};

surpriseBtn?.addEventListener("click", (event) => {
  const rect = event.currentTarget.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;
  createSparkles(x, y);
  surpriseBtn.blur();

  const cards = document.querySelectorAll(".card");
  cards.forEach((card, i) => {
    card.animate(
      [
        { transform: "translateY(0) rotate(0deg)" },
        { transform: "translateY(-8px) rotate(1deg)" },
        { transform: "translateY(0) rotate(0deg)" }
      ],
      { duration: 460, delay: i * 30, easing: "ease-out" }
    );
  });
});

window.addEventListener("scroll", () => {
  document.querySelectorAll(".sparkle").forEach((dot) => dot.remove());
});

const prompts = [
  "Build a neon music player interface with animated equalizer bars.",
  "Create a weather card that morphs colors by temperature.",
  "Design a task board with drag-style hover effects and gradients.",
  "Prototype a startup homepage with split-screen storytelling.",
  "Make a portfolio section that reveals projects like trading cards."
];

promptBtn?.addEventListener("click", () => {
  const random = prompts[Math.floor(Math.random() * prompts.length)];
  if (promptText) promptText.textContent = random;
});

pulseBtn?.addEventListener("click", () => {
  document.body.classList.toggle("pulse-mode");
  pulseBtn.textContent = document.body.classList.contains("pulse-mode")
    ? "Disable Pulse"
    : "Toggle Pulse";
});
