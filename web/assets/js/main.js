// Cerita Rihlah — JS kecil untuk menu mobile, tahun footer, dan form Celengan Rindu

// ====== PENGATURAN (ganti sebelum go-live) ======
// Nomor WA bisnis format internasional tanpa "+" / "0" depan, contoh: 6281234567890
const NOMOR_WA = "6285721040605"; // 0857-2104-0605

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
    const pesan = a.dataset.wa || "Assalamualaikum, gw dapet info dari ceritarihlah.com";
    a.href = `https://wa.me/${NOMOR_WA}?text=${encodeURIComponent(pesan)}`;
    a.target = "_blank";
    a.rel = "noopener";
  });

  // 4. Form Celengan Rindu
  const form = document.querySelector("#form-celengan");
  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const tombol = form.querySelector("button[type=submit]");
      const sukses = document.querySelector(".form-sukses");

      // Mode prototype: action MailerLite belum diisi → langsung tampilkan "berhasil"
      const modeDemo = form.action.includes("GANTI");

      tombol.disabled = true;
      tombol.textContent = "Mengirim...";
      try {
        if (!modeDemo) {
          // MailerLite menerima POST form biasa; mode no-cors karena beda domain
          await fetch(form.action, { method: "POST", body: new FormData(form), mode: "no-cors" });
        }
        form.style.display = "none";
        sukses.classList.add("tampil");
      } catch (err) {
        tombol.disabled = false;
        tombol.textContent = "Coba kirim lagi";
        alert("Maaf, gagal terkirim. Cek koneksi lalu coba lagi ya.");
      }
    });
  }
});
