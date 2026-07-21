/**
 * main.js
 * Logika inti situs: navigasi mobile, status toolbar saat scroll,
 * tahun footer otomatis, dan validasi form kontak sederhana.
 */
(function () {
  "use strict";

  /* ---------- Tahun footer ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Menu mobile ---------- */
  const navToggle = document.getElementById("navToggle");
  const toolbarNav = document.getElementById("toolbarNav");

  if (navToggle && toolbarNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = toolbarNav.classList.toggle("is-open");
      navToggle.classList.toggle("navToggle-open", isOpen);
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    toolbarNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        toolbarNav.classList.remove("is-open");
        navToggle.classList.remove("navToggle-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- Toolbar menyusut saat scroll ---------- */
  const toolbar = document.getElementById("toolbar");
  let lastScrollY = window.scrollY;

  window.addEventListener(
    "scroll",
    () => {
      if (!toolbar) return;
      const currentY = window.scrollY;
      toolbar.style.boxShadow =
        currentY > 12 ? "0 1px 0 rgba(0,0,0,0.25)" : "none";
      lastScrollY = currentY;
    },
    { passive: true }
  );

  /* ---------- Validasi & submit form kontak ---------- */
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");

  if (form && status) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!name || !email || !message) {
        status.textContent = "Mohon lengkapi semua kolom sebelum mengirim.";
        return;
      }
      if (!emailPattern.test(email)) {
        status.textContent = "Format email belum valid.";
        return;
      }

      // Tidak ada backend terpasang: tampilkan konfirmasi lokal.
      status.textContent = `Terima kasih, ${name}. Pesan Anda telah dicatat.`;
      form.reset();
    });
  }
})();
