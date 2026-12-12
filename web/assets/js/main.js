// Cerita Rihlah — JS kecil untuk menu mobile, tahun footer, link WhatsApp, dan link template

// ====== PENGATURAN ======
// Nomor WA bisnis format internasional tanpa "+" / "0" depan, contoh: 6281234567890
const NOMOR_WA = "6285721040605"; // 0857-2104-0605

// Link template Celengan Rindu di lynk.id (dipakai semua tombol [data-template]).
const LINK_TEMPLATE = "https://lynk.id/ceritarihlah/wz2d8g0gxer2"; // produk "Celengan Rindu: Template Tabungan Umroh"

document.addEventListener("DOMContentLoaded", () => {
  // 1. Menu mobile buka/tutup
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const buka = nav.classList.toggle("terbuka");
      toggle.setAttribute("aria-expanded", buka);
    });
    // Tutup menu setelah link diklik
    nav.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => nav.classList.remove("terbuka"))
    );
  }

  // 2. Tahun otomatis di footer (biar nggak nyangkut di 2023 lagi)
  document.querySelectorAll("[data-tahun]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });

  // 3. Semua link WhatsApp: isi nomor + pesan pembuka otomatis
  document.querySelectorAll("[data-wa]").forEach((a) => {
    const pesan = a.dataset.wa || "Assalamualaikum, saya dapat info dari ceritarihlah.com";
    a.href = `https://wa.me/${NOMOR_WA}?text=${encodeURIComponent(pesan)}`;
    a.target = "_blank";
    a.rel = "noopener";
  });

  // 4. Tombol unduh template: arahkan ke lynk.id kalau LINK_TEMPLATE sudah diisi
  if (LINK_TEMPLATE) {
    document.querySelectorAll("[data-template]").forEach((a) => {
      a.href = LINK_TEMPLATE;
      a.target = "_blank";
      a.rel = "noopener";
    });
  }

  // 5. Catat klik penting ke Google Analytics 4 (event: klik_whatsapp, unduh_template, klik_jalur)
  const catat = (namaEvent, tambahan = {}) => {
    if (typeof gtag === "function") {
      gtag("event", namaEvent, { halaman: location.pathname, ...tambahan });
    }
  };
  document.querySelectorAll("[data-wa]").forEach((a) =>
    a.addEventListener("click", () => catat("klik_whatsapp"))
  );
  document.querySelectorAll("[data-template]").forEach((a) =>
    a.addEventListener("click", () => catat("unduh_template"))
  );

  // 6. KPI "klik panduan" (Storytelling Engine v1.0): link di seksi #jalur beranda dan kartu
  //    tahap di /panduan/ (section dengan atribut data-jalur). Param halaman membedakan asalnya.
  //    Link WhatsApp di seksi itu sudah tercatat sebagai klik_whatsapp, jadi dilewati.
  document.querySelectorAll("#jalur a:not([data-wa]), [data-jalur] a:not([data-wa])").forEach((a) =>
    a.addEventListener("click", () => catat("klik_jalur", { tujuan: a.getAttribute("href") }))
  );
});
