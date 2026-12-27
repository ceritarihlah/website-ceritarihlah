// Katalog Rencana Umroh (CR-PREP-1.2, ditinjau 23-24 Des 2026).
// Daftar bantu rencana, BUKAN bukti syarat wajib. Tugas: [id, label, penting, H-, slug panduan, kode sumber]
(function (root) {
  "use strict";
  const t = (id, label, penting, slot, panduan, sumber) => ({ id, label, critical: !!penting, slot, guide: panduan, source: sumber || null });

  const SUMBER = {
    "SA-MOH-PORTAL": ["Kemenkes Arab Saudi", "https://www.moh.gov.sa/en/healthawareness/pilgrims-health/pages/default.aspx"],
    "SA-MOH-2026": ["Syarat umrah 1447 H (2026)", "https://www.moh.gov.sa/en/HealthAwareness/Pilgrims-Health/Documents/Health-Regulations-Umrah-EN.pdf"],
    "SA-NUSUK-VISA": ["Nusuk: visa dan izin", "https://www.nusuk.sa/id/coming-for-umrah/visa-and-permit/"],
    "SA-NUSUK-PERMIT": ["Nusuk: izin umrah", "https://www.nusuk.sa/id/service/umrah-permit/"],
    "ID-IMIG-ADULT": ["Imigrasi: paspor baru", "https://jakartabarat.imigrasi.go.id/paspor-baru/"],
    "ID-IMIG-EXIST": ["Imigrasi: paspor untuk umrah", "https://jogja.imigrasi.go.id/masyarakat-yang-sudah-punya-paspor-biasa-elektronik-atau-non-elektronik-bisa-menggunakannya-untuk-haji-dan-umrah/"],
    "ID-HEALTH": ["Kemenkes RI: meningokokus", "https://infeksiemerging.kemkes.go.id/faq-meningokokus/frequently-asked-questions-faq-meningokokus"],
    "ID-ICV": ["SATUSEHAT: sertifikat vaksin", "https://satusehat.kemkes.go.id/mobile/faq/topic/7366eef2-5028-429d-a34a-d57dd34ddc8a"],
    "ID-PPIU": ["Kemenhaj: cek izin di Satu Haji", "https://kepri.haji.go.id/berita/cek-satu-haji-tenaga-ahli-menteri-temukan-travel-belum-berizin-ppiu-1791527870749"]
  };

  const KATALOG = {
    groups: [
      { id: "docs", label: "Dokumen dan administrasi", tasks: [
        t("passport", "Periksa paspor dan masa berlakunya sesuai syarat visa", 1, 90, "paspor-umroh", "ID-IMIG-EXIST"),
        t("newpassport", "Kalau perlu mengurus paspor, cek KTP, KK, akta atau buku nikah, dan berkas penggantian", 0, 90, "paspor-umroh", "ID-IMIG-ADULT"),
        t("visa", "Konfirmasi visa dan izin umroh yang berlaku", 1, 30, "visa-umroh", "SA-NUSUK-VISA"),
        t("nusuk", "Konfirmasi cara memperoleh izin lewat Nusuk", 1, 30, "nusuk-umroh", "SA-NUSUK-PERMIT"),
        t("insurance", "Konfirmasi dokumen dan cakupan asuransi perjalanan", 1, 30, "asuransi-umroh", "SA-NUSUK-VISA")
      ]},
      { id: "health", label: "Kesehatan dan vaksinasi", tasks: [
        t("healthrules", "Periksa ketentuan vaksin dan sertifikat terbaru", 1, 60, "vaksin-umroh", "SA-MOH-PORTAL"),
        t("vaccines", "Konfirmasi vaksin meningitis, polio, dan syarat tambahan dengan tenaga kesehatan", 1, 60, "vaksin-umroh", "SA-MOH-2026"),
        t("icv", "Konfirmasi bukti vaksinasi (ICV atau e-ICV) dan cara mengaksesnya", 1, 30, "vaksin-umroh", "ID-ICV"),
        t("healthconsult", "Rencanakan konsultasi kesehatan dan obat pribadi", 0, 60, "obat-umroh", "ID-HEALTH")
      ]},
      { id: "worship", label: "Persiapan ibadah", tasks: [
        t("manasik", "Konfirmasi jadwal dan ikuti manasik", 0, 30, "manasik-umroh"),
        t("ihram", "Siapkan perlengkapan ihram", 0, 30, "pakaian-ihram"),
        t("prayers", "Simpan panduan doa dan kontak pembimbing", 0, 7, "doa-umroh")
      ]},
      { id: "travel", label: "Kebutuhan perjalanan", tasks: [
        t("ppiu", "Periksa izin travel (PPIU) lewat kanal pemerintah", 1, 90, "cek-travel-umroh-resmi", "ID-PPIU"),
        t("booking", "Minta jadwal penerbangan, hotel, itinerary, dan rincian biaya secara tertulis", 1, 30, "itinerary-umroh"),
        t("packing", "Siapkan koper dan perlengkapan, lalu tanyakan batas bagasi", 0, 7, "perlengkapan-umroh"),
        t("budget", "Siapkan uang saku dan cara bayar selama di sana", 0, 7, "uang-saku-umroh"),
        t("internet", "Siapkan komunikasi dan akses internet", 0, 7, "internet-umroh")
      ]},
      { id: "final", label: "Pemeriksaan akhir", tasks: [
        t("recheck", "Periksa ulang aturan yang berlaku saat berangkat", 1, 7, "syarat-umroh", "SA-MOH-PORTAL"),
        t("contacts", "Simpan kontak rombongan, alamat hotel, dan nomor darurat", 0, 1, "umroh-pertama-kali"),
        t("carry", "Periksa dokumen yang dibawa dan titik kumpul keberangkatan", 1, 1, "umroh-pertama-kali")
      ]}
    ],
    profileTasks: [
      Object.assign(t("pair", "Pastikan persiapan tiap jemaah sudah dicek", 0, 60, "umroh-rombongan"), { group: "docs", profiles: ["pasangan", "keluarga"] }),
      Object.assign(t("child", "Kalau membawa anak, cek paspor dan dokumen anak", 0, 90, "umroh-bawa-anak"), { group: "docs", profiles: ["keluarga"] }),
      Object.assign(t("mobility", "Atur akses hotel, transportasi, dan bantuan mobilitas untuk orang tua", 0, 60, "umroh-lansia"), { group: "travel", profiles: ["ortu"] }),
      Object.assign(t("companion", "Sepakati pendamping, waktu istirahat, dan kontak rombongan", 0, 30, "umroh-lansia"), { group: "travel", profiles: ["ortu", "keluarga"] })
    ],
    timeline: [
      { days: 90, label: "Awal persiapan" },
      { days: 60, label: "Konfirmasi lebih awal" },
      { days: 30, label: "Cocokkan rencana perjalanan" },
      { days: 7, label: "Siapkan barang dan cek ulang" },
      { days: 1, label: "Pemeriksaan akhir" }
    ]
  };

  // Enam tahap: kartu "Langkah berikutnya" + daftar tugas singkat per tahap
  const TAHAP = {
    niat: { nama: "Baru niat", judul: "Cari tahu dulu biaya umrohmu", alasan: "Angka yang jelas membuat niat lebih mudah direncanakan.", tombol: "Lihat biaya umroh", link: "biaya-umroh",
      tugas: ["Cari tahu kisaran biaya paket dan tambahannya", "Sepakati siapa saja yang berangkat", "Pilih perkiraan waktu berangkat"] },
    menabung: { nama: "Sedang menabung", judul: "Tentukan target biaya, lalu setoran", alasan: "Harga paket belum tentu mencakup semua kebutuhan.", tombol: "Hitung biaya nyata", link: "biaya-nyata-umroh",
      tugas: ["Hitung total biaya, termasuk yang di luar paket", "Tentukan setoran per bulan", "Catat setoran pertama"] },
    memilih: { nama: "Memilih travel", judul: "Cek izin dan rincian sebelum bayar", alasan: "Sebelum membayar DP, minta rincian biaya, jadwal, dan penyelenggara secara tertulis.", tombol: "Cek sebelum transfer", link: "sebelum-transfer-umroh",
      tugas: ["Cek izin penyelenggara di kanal resmi", "Minta rincian biaya dan jadwal tertulis", "Baca perjanjian dan aturan pembatalan", "Cocokkan nama rekening dengan nama perusahaan"] },
    persiapan: { nama: "Persiapan berangkat", judul: "Mulai dari yang belum selesai", alasan: "Cek ulang syarat terbaru bersama travel atau otoritas resmi.", tombol: "Buka checklist persiapan", link: "#checklist",
      tugas: ["Kumpulkan dokumen", "Jadwalkan konsultasi kesehatan", "Ikuti manasik", "Siapkan koper"],
      kesehatan: [1] }, // urutan tugas (mulai dari 0) yang statusnya tidak boleh disimpan
    ibadah: { nama: "Di Tanah Suci", judul: "Ikuti panduan bersama pembimbing", alasan: "Tanyakan hal yang membingungkan langsung ke pembimbing rombongan.", tombol: "Buka panduan manasik", link: "manasik-umroh",
      tugas: ["Simpan kontak pembimbing dan alamat hotel", "Buka panduan doa", "Atur waktu istirahat"] },
    pulang: { nama: "Sudah pulang", judul: "Beri waktu untuk merenung", alasan: "Pilih satu kebiasaan kecil yang ingin dijaga setelah pulang.", tombol: "Lihat Bekal Pulang", link: "bekal-pulang",
      tugas: ["Tulis hal yang paling membekas", "Pilih satu kebiasaan yang ingin dijaga", "Cek kesehatan kalau ada keluhan"],
      kesehatan: [2] }
  };

  const PROFIL = { sendiri: "Sendiri", pasangan: "Bersama pasangan", keluarga: "Bersama keluarga", ortu: "Mendampingi orang tua" };

  root.CrKatalog = { KATALOG, SUMBER, TAHAP, PROFIL };
})(window);
