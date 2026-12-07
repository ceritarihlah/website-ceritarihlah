// Kalkulator Tabungan Umroh — Cerita Rihlah
// Semua hitungan jalan di browser. Angka yang diisi TIDAK dikirim ke mana pun
// (event GA4 "pakai_kalkulator" hanya mencatat bahwa kalkulator dipakai, tanpa angka).

(() => {
  const $ = (id) => document.getElementById(id);
  const form = $("kalk");
  if (!form) return;

  // ---------- Format angka Rupiah ----------
  const rp = (n) => "Rp" + Math.round(n).toLocaleString("id-ID");
  const angka = (el) => Number(String(el.value).replace(/[^\d]/g, "")) || 0;
  const bulanTahun = (tambahBulan) => {
    const d = new Date();
    d.setDate(1);
    d.setMonth(d.getMonth() + tambahBulan);
    return d.toLocaleDateString("id-ID", { month: "long", year: "numeric" });
  };
  // Bulatkan setoran ke atas ke ribuan terdekat (biar gampang ditransfer)
  const bulatAtas = (n) => Math.ceil(n / 1000) * 1000;

  // Input Rupiah: tampilkan titik ribuan saat diketik
  form.querySelectorAll("[data-rupiah]").forEach((el) => {
    el.addEventListener("input", () => {
      const n = angka(el);
      el.value = n ? n.toLocaleString("id-ID") : "";
    });
  });

  // ---------- Mode: target waktu vs kemampuan nabung ----------
  let mode = "waktu";
  form.querySelectorAll("[data-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      mode = btn.dataset.mode;
      form.querySelectorAll("[data-mode]").forEach((b) => b.setAttribute("aria-pressed", b === btn));
      $("grup-waktu").hidden = mode !== "waktu";
      $("grup-mampu").hidden = mode !== "mampu";
      hitung();
    });
  });

  // Slider durasi: tampilkan angka bulannya
  const durasi = $("durasi");
  durasi.addEventListener("input", () => {
    $("durasi-teks").textContent = durasi.value + " bulan";
  });

  // ---------- Hitungan inti ----------
  // Target pada bulan ke-i (kalau ada perkiraan kenaikan harga per tahun)
  const targetDiBulan = (target0, naik, i) => target0 * Math.pow(1 + naik, i / 12);

  function bacaInput() {
    const jamaah = Math.max(1, Math.min(20, Number($("jamaah").value) || 1));
    const paket = angka($("paket"));
    const tambahan = angka($("tambahan"));
    const cadangan = (Number($("cadangan").value) || 0) / 100;
    const ada = angka($("ada"));
    const naik = (Number($("naik").value) || 0) / 100;
    const biaya = jamaah * (paket + tambahan);
    const nilaiCadangan = biaya * cadangan;
    return { jamaah, paket, tambahan, cadangan, ada, naik, biaya, nilaiCadangan, target0: biaya + nilaiCadangan };
  }

  // Mode "waktu": dana lengkap dalam N bulan → setoran per bulan
  function setoranUntuk(d, bulan) {
    const target = targetDiBulan(d.target0, d.naik, bulan);
    const kurang = Math.max(0, target - d.ada);
    return { target, kurang, perBulan: kurang > 0 ? bulatAtas(kurang / bulan) : 0 };
  }

  // Mode "mampu": setoran M per bulan → bulan ke berapa dana lengkap (maks 240 bulan)
  function bulanUntuk(d, perBulan) {
    if (d.ada >= d.target0) return { bulan: 0, target: d.target0 };
    if (perBulan <= 0) return null;
    for (let i = 1; i <= 240; i++) {
      const target = targetDiBulan(d.target0, d.naik, i);
      if (d.ada + perBulan * i >= target) return { bulan: i, target };
    }
    return null;
  }

  // ---------- Tampilkan hasil ----------
  let sudahDicatat = false;
  function hitung() {
    const d = bacaInput();
    let bulan, perBulan, target;

    if (mode === "waktu") {
      bulan = Number(durasi.value);
      const h = setoranUntuk(d, bulan);
      perBulan = h.perBulan; target = h.target;
      $("hasil-label").textContent = "Setoran per bulan";
      $("hasil-utama").textContent = rp(perBulan);
      $("hasil-sub").textContent = perBulan
        ? `selama ${bulan} bulan, dana lengkap sekitar ${bulanTahun(bulan)}`
        : "Tabunganmu sudah cukup untuk target ini. Alhamdulillah.";
    } else {
      perBulan = angka($("mampu"));
      const h = bulanUntuk(d, perBulan);
      $("hasil-label").textContent = "Dana lengkap dalam";
      if (!h) {
        bulan = 0; target = d.target0;
        $("hasil-utama").textContent = perBulan ? "> 20 tahun" : "–";
        $("hasil-sub").textContent = perBulan
          ? "Dengan setoran ini, target belum tercapai dalam 20 tahun. Coba naikkan setoran atau turunkan target."
          : "Isi dulu kemampuan nabung per bulan.";
      } else {
        bulan = h.bulan; target = h.target;
        $("hasil-utama").textContent = bulan === 0 ? "Sudah cukup" : `${bulan} bulan`;
        $("hasil-sub").textContent = bulan === 0
          ? "Tabunganmu sudah cukup untuk target ini. Alhamdulillah."
          : `sekitar ${bulanTahun(bulan)}, kalau setor ${rp(perBulan)} tiap bulan`;
      }
    }

    // Ringkasan
    const kurang = Math.max(0, target - d.ada);
    $("r-biaya").textContent = rp(d.biaya);
    $("r-cadangan").textContent = rp(d.nilaiCadangan);
    $("r-naik-baris").hidden = d.naik === 0;
    $("r-naik").textContent = rp(target - d.target0);
    $("r-target").textContent = rp(target);
    $("r-ada").textContent = "− " + rp(d.ada);
    $("r-kurang").textContent = rp(kurang);
    $("r-minggu").textContent = perBulan ? rp((perBulan * 12) / 52) : "–";
    $("r-hari").textContent = perBulan ? rp((perBulan * 12) / 365) : "–";

    // Tabel rincian per bulan (mirip tabel angsuran, tapi ini tabungan)
    const tb = $("rincian");
    tb.innerHTML = "";
    if (bulan > 0 && perBulan > 0) {
      for (let i = 1; i <= bulan; i++) {
        const terkumpul = d.ada + perBulan * i;
        const sisa = Math.max(0, target - terkumpul);
        const progres = Math.min(100, (terkumpul / target) * 100);
        const tr = document.createElement("tr");
        if (i > 12) tr.className = "baris-lanjut";
        tr.innerHTML = `<td>${i}</td><td>${bulanTahun(i)}</td><td>${rp(perBulan)}</td><td>${rp(terkumpul)}</td><td>${rp(sisa)}</td><td>${progres.toFixed(0)}%</td>`;
        tb.appendChild(tr);
      }
    }
    const adaLanjut = bulan > 12;
    $("tampil-semua").hidden = !adaLanjut;
    $("tabel-rincian").classList.toggle("ringkas", adaLanjut && !semua);
    $("rincian-kosong").hidden = bulan > 0 && perBulan > 0;

    // Perbandingan durasi (selalu dari mode "waktu")
    const tp = $("perbandingan");
    tp.innerHTML = "";
    [12, 18, 24, 36, 48].forEach((n) => {
      const h = setoranUntuk(d, n);
      const tr = document.createElement("tr");
      tr.innerHTML = `<td>${n} bulan</td><td>${bulanTahun(n)}</td><td>${rp(h.perBulan)}</td>`;
      tp.appendChild(tr);
    });

    // Catat ke GA4 sekali per kunjungan, TANPA angka yang diisi
    if (sudahDicatat === false && sudahDiubah && typeof gtag === "function") {
      gtag("event", "pakai_kalkulator", { halaman: location.pathname });
      sudahDicatat = true;
    }
  }

  // Tombol "tampilkan semua bulan"
  let semua = false;
  $("tampil-semua").addEventListener("click", () => {
    semua = !semua;
    $("tabel-rincian").classList.toggle("ringkas", !semua);
    $("tampil-semua").textContent = semua ? "Ringkas lagi" : "Tampilkan semua bulan";
  });

  let sudahDiubah = false;
  form.addEventListener("input", () => { sudahDiubah = true; hitung(); });
  form.addEventListener("submit", (e) => { e.preventDefault(); hitung(); });
  hitung();
})();
