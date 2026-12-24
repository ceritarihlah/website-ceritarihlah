// Logika murni Biaya Nyata (tanpa DOM, tanpa jaringan). Diuji lewat tes/biaya.html.
(function (root) {
  "use strict";
  const MAKS_ORANG = 50;
  const MAKS_RUPIAH = 10000000000; // batas wajar per isian: Rp10 miliar

  // Kosong = null (belum diketahui). Tidak valid = undefined. "0" tetap 0.
  function bacaRupiah(teks) {
    const s = String(teks).trim();
    if (s === "") return null;
    if (!/^(\d+|\d{1,3}(\.\d{3})+)$/.test(s)) return undefined;
    const n = Number(s.replace(/\./g, ""));
    return n <= MAKS_RUPIAH ? n : undefined;
  }
  function bacaOrang(teks) {
    const s = String(teks).trim();
    const n = Number(s);
    return /^\d+$/.test(s) && n >= 1 && n <= MAKS_ORANG ? n : undefined;
  }

  // items: [{ id, mode: "included"|"extra"|"unknown", scope: "individual"|"group", amount: number|null }]
  function hitung(orang, paket, items, persen) {
    const paketTotal = paket === null ? 0 : paket * orang;
    let tambahanOrang = 0, tambahanGrup = 0;
    const belum = paket === null ? ["paket"] : [];
    items.forEach((it) => {
      if (it.mode === "included") return;                       // sudah di harga paket, jangan dijumlah lagi
      if (it.mode !== "extra" || it.amount === null) { belum.push(it.id); return; } // belum diketahui ≠ nol
      if (it.scope === "group") tambahanGrup += it.amount; else tambahanOrang += it.amount;
    });
    const tambahanTotal = tambahanOrang * orang + tambahanGrup;
    const subtotal = paketTotal + tambahanTotal;
    const cadangan = Math.round(subtotal * persen / 100);
    const total = subtotal + cadangan;
    return { paketTotal, tambahanOrang, tambahanGrup, tambahanTotal, subtotal, cadangan, total, perOrang: Math.round(total / orang), belum };
  }

  // Angka untuk diketik ulang di kalkulator tabungan (per orang). Tidak membulatkan diam-diam.
  function untukKalkulator(orang, paket, hasil) {
    if (paket === null) return { bisa: false, alasan: "Harga paket belum diisi." };
    if (orang > 20) return { bisa: false, alasan: "Kalkulator tabungan hanya sampai 20 jemaah." };
    if (hasil.tambahanTotal % orang !== 0) return { bisa: false, alasan: "Biaya rombongan tidak habis dibagi rata per orang." };
    return { bisa: true, jemaah: orang, paket, tambahan: hasil.tambahanTotal / orang };
  }

  root.CrBiaya = { MAKS_ORANG, MAKS_RUPIAH, bacaRupiah, bacaOrang, hitung, untukKalkulator };
})(window);
