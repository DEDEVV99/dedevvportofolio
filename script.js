// Tahun otomatis di footer
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Toggle tema Light / Dark (tersimpan di localStorage)
const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "dark" || savedTheme === "light") {
  root.setAttribute("data-theme", savedTheme);
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", nextTheme);
    localStorage.setItem("portfolio-theme", nextTheme);
  });
}

// Menu navigasi mobile
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// =========================================================
// 1. Efek Loading Awal (Preloader) — cepat & elegan
// =========================================================
const pageLoader = document.getElementById("pageLoader");
const loaderBar = document.getElementById("loaderBar");

if (pageLoader && loaderBar) {
  let progress = 18;
  loaderBar.style.width = `${progress}%`;

  const timer = setInterval(() => {
    progress = Math.min(progress + 22, 92);
    loaderBar.style.width = `${progress}%`;
  }, 90);

  const finishLoader = () => {
    clearInterval(timer);
    loaderBar.style.width = "100%";
    setTimeout(() => {
      pageLoader.classList.add("is-done");
    }, 180);
  };

  if (document.readyState === "complete") {
    setTimeout(finishLoader, 240);
  } else {
    window.addEventListener("load", () => setTimeout(finishLoader, 200));
    // Fallback agar loader tidak pernah nyangkut
    setTimeout(finishLoader, 1600);
  }
}

// =========================================================
// 2. Efek Transisi Halus Antar Halaman
// =========================================================
document.querySelectorAll('a[href$=".html"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    const href = link.getAttribute("href");
    if (!href || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (link.target === "_blank") return;

    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    if (href === currentPage) return;

    e.preventDefault();
    document.body.classList.add("page-leaving");
    setTimeout(() => {
      window.location.href = href;
    }, 200);
  });
});

// =========================================================
// 3. Top Scroll Progress Bar
// =========================================================
const scrollProgress = document.getElementById("scrollProgress");
if (scrollProgress) {
  const updateScrollProgress = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgress.style.width = `${pct}%`;
  };
  window.addEventListener("scroll", updateScrollProgress, { passive: true });
  updateScrollProgress();
}

// =========================================================
// 4. Efek Riak Sentuh (Ripple) pada Tombol & Kartu
// =========================================================
const rippleSelectors = ".btn, .filter-btn, .icon-btn, .quick-card, .project-card";

function createRipple(target, clientX, clientY) {
  const rect = target.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height) * 0.6;
  const ripple = document.createElement("span");
  ripple.className = "touch-ripple";
  ripple.style.width = `${size}px`;
  ripple.style.height = `${size}px`;
  ripple.style.left = `${clientX - rect.left - size / 2}px`;
  ripple.style.top = `${clientY - rect.top - size / 2}px`;
  target.appendChild(ripple);
  ripple.addEventListener("animationend", () => ripple.remove());
}

document.addEventListener("pointerdown", (e) => {
  // Efek riak di dalam tombol/kartu
  const target = e.target.closest(rippleSelectors);
  if (target) {
    createRipple(target, e.clientX, e.clientY);
  }

  // Efek cincin sentuh halus di titik klik/tap layar
  const ring = document.createElement("span");
  ring.className = "tap-ring";
  ring.style.left = `${e.clientX}px`;
  ring.style.top = `${e.clientY}px`;
  document.body.appendChild(ring);
  ring.addEventListener("animationend", () => ring.remove());
});

// =========================================================
// 5. Spotlight Hover Glow pada Kartu (Desktop)
// =========================================================
const cardSelectors = ".quick-card, .project-card, .cert-card, .skill-group-card";
document.querySelectorAll(cardSelectors).forEach((card) => {
  card.classList.add("spotlight-card");
  card.addEventListener("pointermove", (e) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    card.style.setProperty("--my", `${e.clientY - rect.top}px`);
  });
});

// =========================================================
// 6. Scroll Reveal & Animasi Skill Bar
// =========================================================
const revealTargets = document.querySelectorAll(
  ".metric-item, .quick-card, .project-card, .timeline-item, .cert-card, .skill-group-card, .info-card, .contact-form, .skill-bar"
);

revealTargets.forEach((el, idx) => {
  el.classList.add("reveal");
  // Delay ringan bertahap agar terasa mengalir
  const delay = (idx % 4) * 55;
  el.style.transitionDelay = `${delay}ms`;
});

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
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
  );

  revealTargets.forEach((el) => observer.observe(el));
} else {
  revealTargets.forEach((el) => el.classList.add("is-visible"));
}

// =========================================================
// 7. Filter Kategori Proyek (proyek.html)
// =========================================================
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

if (filterButtons.length > 0 && projectCards.length > 0) {
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;

      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      projectCards.forEach((card) => {
        const categories = (card.dataset.category || "").split(" ");
        const shouldShow = filter === "all" || categories.includes(filter);
        card.classList.toggle("hidden", !shouldShow);
        if (shouldShow) {
          card.classList.add("is-visible");
        }
      });
    });
  });
}

// =========================================================
// 8. Form Kontak Langsung ke WhatsApp / Email (kontak.html)
// =========================================================
function getContactValues() {
  const name = document.getElementById("senderName").value.trim();
  const subject = document.getElementById("senderSubject").value.trim();
  const message = document.getElementById("senderMessage").value.trim();

  if (!name || !subject || !message) {
    alert("Mohon lengkapi nama, topik, dan pesan terlebih dahulu.");
    return null;
  }
  return { name, subject, message };
}

const sendWaBtn = document.getElementById("sendWaBtn");
if (sendWaBtn) {
  sendWaBtn.addEventListener("click", () => {
    const data = getContactValues();
    if (!data) return;

    const text = `Halo Delon,\n\nSaya *${data.name}*\nTopik: ${data.subject}\n\n${data.message}`;
    const url = `https://wa.me/6282161606812?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  });
}

const sendEmailBtn = document.getElementById("sendEmailBtn");
if (sendEmailBtn) {
  sendEmailBtn.addEventListener("click", () => {
    const data = getContactValues();
    if (!data) return;

    const body = `Halo Delon,\n\nSaya ${data.name}.\n\n${data.message}`;
    const mailto = `mailto:delondede94@gmail.com?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
  });
}
