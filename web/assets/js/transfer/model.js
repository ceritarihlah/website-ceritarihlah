// Logika murni Sebelum Transfer (tanpa DOM, tanpa jaringan). Memakai CrBiaya. Diuji lewat tes/transfer.html.
(function (root) {
  "use strict";
  const B = root.CrBiaya;

  // [id, nama, jenis, pilihan, pertanyaan]. Jenis: teks | pilih
  const YA_TIDAK = [["", "Belum dikonfirmasi"], ["ya", "Sudah termasuk"], ["tidak", "Tidak termasuk"]];
  const KOLOM = [
    ["durasi", "Lama perjalanan (hari)", "teks", null, "Berapa hari perjalanannya, dan kapan tanggal berangkat serta pulang?"],
    ["kamar", "Tipe kamar", "pilih", [["", "Belum dikonfirmasi"], ["quad", "Quad (berempat)"], ["triple", "Triple (bertiga)"], ["double", "Double (berdua)"]], "Harga itu untuk kamar isi berapa?"],
    ["maskapai", "Maskapai", "teks", null, "Maskapai apa yang dipakai?"],
    ["transit", "Penerbangan", "pilih", [["", "Belum dikonfirmasi"], ["langsung", "Langsung"], ["transit", "Transit"]], "Penerbangannya langsung atau transit? Kalau transit, di mana dan berapa lama?"],
    ["hotelMakkah", "Hotel Makkah dan jaraknya", "teks", null, "Apa nama hotel di Makkah dan berapa jaraknya ke Masjidil Haram?"],
    ["hotelMadinah", "Hotel Madinah dan jaraknya", "teks", null, "Apa nama hotel di Madinah dan berapa jaraknya ke Masjid Nabawi?"],
    ["makan", "Makan", "pilih", YA_TIDAK, "Apakah makan sudah termasuk, dan berapa kali sehari?"],
    ["transport", "Transportasi di Arab Saudi", "pilih", YA_TIDAK, "Apakah transportasi di Arab Saudi sudah termasuk?"],
    ["visa", "Visa dan izin", "pilih", YA_TIDAK, "Apakah visa dan izin umroh sudah termasuk? Siapa yang mengurus?"],
    ["batal", "Aturan pembatalan", "teks", null, "Bagaimana aturan pembatalan dan pengembalian uang?"]
  ];
  // Yang harus sama supaya dua total layak disandingkan
  const DASAR = ["durasi", "kamar", "makan", "transport", "visa"];

  // Bukti yang perlu dicek sebelum transfer: [id, teks, pertanyaan]
  const BUKTI = [
    ["izin", "Izin penyelenggara dicek di kanal resmi", "Apa nama PT penyelenggara dan nomor izin PPIU-nya?"],
    ["rekening", "Nama rekening tujuan sama dengan nama perusahaan", "Pembayaran ke rekening atas nama siapa?"],
    ["rincian", "Rincian harga dan layanan tertulis", "Boleh minta rincian harga dan layanan secara tertulis?"],
    ["jadwal", "Jadwal dan maskapai tertulis", "Boleh minta jadwal dan maskapai secara tertulis?"],
    ["hotel", "Nama hotel tertulis", "Boleh minta nama hotel secara tertulis?"],
    ["visadok", "Cara pengurusan visa dan izin jelas", "Bagaimana visa dan izin diurus, dan kapan jadinya?"],
    ["janji", "Perjanjian, aturan pembatalan, dan kuitansi", "Apakah ada perjanjian tertulis dan kuitansi untuk setiap pembayaran?"]
  ];

  // tawaran: { paket, mode: "included"|"extra"|"unknown", tambahan, kolom: {} }
  function hitungTawaran(orang, t) {
    return t.paket === null ? null : B.hitung(orang, t.paket, [{ id: "wajib", mode: t.mode, scope: "individual", amount: t.tambahan }], 0);
  }
  // Tidak pernah memilih pemenang: hanya bisa disandingkan atau tidak, beserta alasannya
  function banding(orang, a, b) {
    const ha = hitungTawaran(orang, a), hb = hitungTawaran(orang, b), alasan = [];
    if (!ha || !hb) alasan.push("Harga paket kedua penawaran belum terisi.");
    else if (ha.belum.length || hb.belum.length) alasan.push("Biaya wajib di luar paket belum jelas.");
    DASAR.forEach((id) => {
      const nama = KOLOM.find((k) => k[0] === id)[1];
      const x = String(a.kolom[id] || "").trim().toLowerCase(), y = String(b.kolom[id] || "").trim().toLowerCase();
      if (!x || !y) alasan.push(`${nama} belum dikonfirmasi.`);
      else if (x !== y) alasan.push(`${nama} berbeda.`);
    });
    const bisa = alasan.length === 0;
    return { a: ha, b: hb, bisa, alasan, selisih: bisa ? Math.abs(ha.total - hb.total) : null };
  }
  // Pertanyaan dari isian yang kosong dan bukti yang belum dicatat
  function pertanyaan(nama, t, bukti) {
    const q = [];
    if (t.paket === null) q.push("Berapa harga paket per orang?");
    if (t.mode === "unknown" || (t.mode === "extra" && t.tambahan === null)) q.push("Biaya wajib apa saja di luar harga paket, dan berapa?");
    KOLOM.forEach(([id, , , , tanya]) => { if (!String(t.kolom[id] || "").trim()) q.push(tanya); });
    BUKTI.forEach(([id, , tanya]) => { if (bukti[id] !== "dicatat" && !q.includes(tanya)) q.push(tanya); });
    return q.length ? [`Untuk ${nama}:`].concat(q.map((x, i) => `${i + 1}. ${x}`)).join("\n") : "";
  }

  root.CrTransfer = { KOLOM, BUKTI, hitungTawaran, banding, pertanyaan };
})(window);
