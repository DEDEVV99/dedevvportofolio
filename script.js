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

// Filter kategori proyek (hanya aktif di halaman proyek.html)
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
      });
    });
  });
}

// Form kontak langsung ke WhatsApp / Email (hanya aktif di halaman kontak.html)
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
