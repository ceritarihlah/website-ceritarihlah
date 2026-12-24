// Tampilan Biaya Nyata. Isian tidak disimpan, tidak masuk URL, dan tidak dikirim ke mana pun.
(() => {
  "use strict";
  const M = window.CrBiaya;
  const $ = (id) => document.getElementById(id);
  if (!$("biaya")) return;

  // [id, nama, pertanyaan untuk travel, cara hitung awal]
  const BIAYA = [
    ["perlengkapan", "Handling dan perlengkapan", "Apakah biaya handling dan perlengkapan sudah termasuk? Kalau belum, berapa?"],
    ["dokumen", "Paspor, vaksin, dan dokumen", "Apakah paspor, vaksin, visa, dan dokumen lain sudah termasuk? Kalau belum, berapa perkiraannya?"],
    ["lain", "Biaya lain dari travel", "Apakah ada biaya lain yang wajib dibayar di luar harga paket?"],
    ["transport", "Transportasi ke bandara keberangkatan", "Dari bandara mana berangkat, dan apakah transportasi ke sana termasuk?"],
    ["saku", "Uang saku", "Keperluan apa saja yang perlu dibayar sendiri selama di sana?"]
  ];
  const MODE = [["unknown", "Belum tahu"], ["included", "Sudah termasuk paket"], ["extra", "Di luar paket"]];
  const rp = (n) => "Rp" + n.toLocaleString("id-ID");
  const buat = (tag, kelas, teks) => {
    const e = document.createElement(tag);
    if (kelas) e.className = kelas;
    if (teks !== undefined) e.textContent = teks;
    return e;
  };
  const pilihan = (id, daftar) => {
    const sel = buat("select");
    sel.id = id;
    daftar.forEach(([v, t]) => sel.add(new Option(t, v)));
    return sel;
  };
  const field = (label, input) => {
    const div = buat("div", "field");
    const l = buat("label", "", label);
    l.htmlFor = input.id;
    div.append(l, input);
    return div;
  };

  BIAYA.forEach(([id, nama]) => {
    const kotak = buat("fieldset", "biaya__item");
    kotak.append(buat("legend", "", nama));
    const nilai = buat("input");
    nilai.id = "nilai-" + id; nilai.type = "text"; nilai.inputMode = "numeric"; nilai.autocomplete = "off";
    const rinci = buat("div", "biaya__rinci");
    rinci.id = "rinci-" + id;
    rinci.append(
      field("Jumlah (Rp)", nilai),
      field("Berlaku untuk", pilihan("cakupan-" + id, [["individual", "Per orang"], ["group", "Satu rombongan"]]))
    );
    kotak.append(field("Status", pilihan("mode-" + id, MODE)), rinci);
    $("daftar-biaya").append(kotak);
  });

  let ringkasan = "", pertanyaan = "";

  // Tandai isian salah tanpa menghapus apa yang sudah diketik
  function periksa(el, hasil, pesan) {
    const salah = hasil === undefined;
    el.setAttribute("aria-invalid", salah);
    if (salah) $("galat").textContent = pesan;
    return !salah;
  }

  function hitung() {
    $("galat").textContent = "";
    const pesanRupiah = "Masukkan angka rupiah bulat, tanpa nilai negatif, paling besar Rp10 miliar.";
    const orang = M.bacaOrang($("orang").value);
    const paket = M.bacaRupiah($("paket").value);
    let sah = periksa($("orang"), orang, `Jumlah jemaah diisi angka 1 sampai ${M.MAKS_ORANG}.`);
    sah = periksa($("paket"), paket, pesanRupiah) && sah;
    const items = BIAYA.map(([id]) => {
      const mode = $("mode-" + id).value;
      $("rinci-" + id).hidden = mode !== "extra";
      const amount = mode === "extra" ? M.bacaRupiah($("nilai-" + id).value) : null;
      sah = periksa($("nilai-" + id), amount, pesanRupiah) && sah;
      return { id, mode, scope: $("cakupan-" + id).value, amount };
    });

    const h = sah && paket !== null ? M.hitung(orang, paket, items, Number($("cadangan").value)) : null;
    $("hasil-rinci").hidden = !h;
    $("tanya").hidden = !sah;
    $("salin-ringkasan").disabled = !h;
    if (!sah) {
      $("hasil-total").textContent = "Periksa isianmu";
      $("hasil-status").textContent = $("galat").textContent;
      $("pindah").textContent = "";
      ringkasan = "";
      return;
    }

    const belum = items.filter((it) => it.mode === "unknown" || (it.mode === "extra" && it.amount === null));
    const daftar = belum.map((it) => BIAYA.find(([id]) => id === it.id)[2]);
    if (paket === null) daftar.unshift("Berapa harga paket per orang, dan untuk kamar isi berapa?");
    pertanyaan = daftar.join("\n");
    $("tanya-daftar").replaceChildren(...daftar.map((t) => buat("li", "", t)));
    $("tanya").hidden = daftar.length === 0;

    if (!h) {
      $("hasil-total").textContent = "Isi harga paket";
      $("hasil-status").textContent = "Total muncul setelah harga paket per orang diisi.";
      $("pindah").textContent = "";
      ringkasan = "";
      return;
    }

    $("hasil-total").textContent = rp(h.total);
    $("hasil-status").textContent = h.belum.length
      ? `Belum lengkap: ${h.belum.length} biaya belum diketahui dan belum ikut dihitung.`
      : "Semua rincian di daftar sudah kamu isi. Tetap cocokkan dengan penawaran tertulis.";
    $("r-paket").textContent = rp(h.paketTotal);
    $("r-tambahan").textContent = rp(h.tambahanTotal);
    $("r-subtotal").textContent = rp(h.subtotal);
    $("r-cadangan").textContent = rp(h.cadangan);
    $("r-orang").textContent = rp(h.perOrang);

    const k = M.untukKalkulator(orang, paket, h);
    $("pindah").textContent = k.bisa
      ? `Isi di kalkulator: jemaah ${k.jemaah}, paket per orang ${rp(k.paket)}, tambahan per orang ${rp(k.tambahan)}, dana cadangan ${$("cadangan").value}%.`
      : `${k.alasan} Salin ringkasan, lalu sesuaikan sendiri di kalkulator.`;
    ringkasan = [
      "Perkiraan biaya umroh (isian sendiri, bukan penawaran harga)",
      `Jumlah jemaah: ${orang}`,
      `Paket: ${rp(h.paketTotal)}`,
      `Tambahan di luar paket yang diketahui: ${rp(h.tambahanTotal)}`,
      `Cadangan ${$("cadangan").value}%: ${rp(h.cadangan)}`,
      `Total: ${rp(h.total)} (rata-rata ${rp(h.perOrang)} per orang)`,
      h.belum.length ? `Belum lengkap: ${h.belum.length} biaya belum diketahui.` : "",
      $("pindah").textContent
    ].filter(Boolean).join("\n");
  }

  // Salin; kalau browser menolak, tampilkan teksnya untuk disalin manual
  function salin(teks) {
    const manual = () => {
      $("manual").hidden = false;
      $("manual-teks").value = teks;
      $("manual-teks").select();
      $("pesan-salin").textContent = "Pilih teks di bawah, lalu salin.";
    };
    if (!navigator.clipboard) return manual();
    navigator.clipboard.writeText(teks).then(() => {
      $("manual").hidden = true;
      $("pesan-salin").textContent = "Sudah disalin. Periksa isinya sebelum kamu kirim.";
    }, manual);
  }

  $("biaya").addEventListener("input", (e) => { if (e.target.id !== "manual-teks") hitung(); });
  $("biaya").addEventListener("change", (e) => {
    // Rapikan titik ribuan setelah selesai mengetik, hanya kalau angkanya sah
    if (e.target.inputMode === "numeric" && e.target.id !== "orang") {
      const n = M.bacaRupiah(e.target.value);
      if (typeof n === "number") e.target.value = n.toLocaleString("id-ID");
    }
    hitung();
  });
  $("salin-ringkasan").addEventListener("click", () => salin(ringkasan));
  $("salin-tanya").addEventListener("click", () => salin(pertanyaan));

  $("biaya").hidden = false;
  hitung();
})();
