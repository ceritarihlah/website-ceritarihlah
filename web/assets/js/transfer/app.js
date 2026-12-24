// Tampilan Sebelum Transfer. Isian tidak disimpan, tidak masuk URL, dan tidak dikirim ke mana pun.
(() => {
  "use strict";
  const B = window.CrBiaya, T = window.CrTransfer;
  const $ = (id) => document.getElementById(id);
  if (!$("transfer")) return;

  const rp = (n) => "Rp" + n.toLocaleString("id-ID");
  const buat = (tag, kelas, teks) => {
    const e = document.createElement(tag);
    if (kelas) e.className = kelas;
    if (teks !== undefined) e.textContent = teks;
    return e;
  };
  const input = (id, maks, angka) => {
    const e = buat("input");
    e.id = id; e.type = "text"; e.autocomplete = "off"; e.maxLength = maks;
    if (angka) e.inputMode = "numeric";
    return e;
  };
  const pilih = (id, daftar) => {
    const e = buat("select");
    e.id = id;
    daftar.forEach(([v, t]) => e.add(new Option(t, v)));
    return e;
  };
  const field = (label, el) => {
    const div = buat("div", "field");
    const l = buat("label", "", label);
    l.htmlFor = el.id;
    div.append(l, el);
    return div;
  };
  const SISI = [["a", "Penawaran A"], ["b", "Penawaran B"]];

  SISI.forEach(([s, judul]) => {
    const k = buat("details", "kategori");
    k.open = s === "a";
    const sum = buat("summary");
    sum.append(buat("span", "", judul));
    const rinci = buat("div");
    rinci.id = s + "-rinci-tambahan";
    rinci.append(field("Jumlahnya per orang (Rp)", input(s + "-tambahan", 16, true)));
    k.append(sum,
      field("Nama singkat penawaran", input(s + "-nama", 30)),
      field("Harga paket per orang (Rp)", input(s + "-paket", 16, true)),
      field("Biaya wajib di luar paket", pilih(s + "-mode", [["unknown", "Belum tahu"], ["included", "Tidak ada, sudah termasuk"], ["extra", "Ada biaya tambahan"]])),
      rinci,
      ...T.KOLOM.map(([id, nama, jenis, opsi]) => field(nama, jenis === "pilih" ? pilih(`${s}-${id}`, opsi) : input(`${s}-${id}`, 60))));
    $("tawaran").append(k);
  });

  T.BUKTI.forEach(([id, teks]) => {
    $("bukti").append(field(teks, pilih("bukti-" + id, [["belum", "Belum diperiksa"], ["tanya", "Perlu konfirmasi"], ["dicatat", "Sudah dicatat"]])));
  });

  let teksTanya = "";

  function periksa(el, nilai, pesan) {
    const salah = nilai === undefined;
    el.setAttribute("aria-invalid", salah);
    if (salah) $("galat").textContent = pesan;
    return !salah;
  }

  function baca() {
    $("galat").textContent = "";
    const orang = B.bacaOrang($("orang").value);
    let sah = periksa($("orang"), orang, `Jumlah jemaah diisi angka 1 sampai ${B.MAKS_ORANG}.`);
    const tawaran = SISI.map(([s, judul]) => {
      const mode = $(s + "-mode").value;
      $(s + "-rinci-tambahan").hidden = mode !== "extra";
      const paket = B.bacaRupiah($(s + "-paket").value);
      const tambahan = mode === "extra" ? B.bacaRupiah($(s + "-tambahan").value) : null;
      const pesan = `${judul}: masukkan angka rupiah bulat, tanpa nilai negatif.`;
      sah = periksa($(s + "-paket"), paket, pesan) && sah;
      sah = periksa($(s + "-tambahan"), tambahan, pesan) && sah;
      const kolom = Object.fromEntries(T.KOLOM.map(([id]) => [id, $(`${s}-${id}`).value.trim()]));
      return { nama: $(s + "-nama").value.trim() || judul, paket, mode, tambahan, kolom };
    });
    return { sah, orang, tawaran };
  }

  const terisi = (t) => t.paket !== null || t.mode !== "unknown" || Object.values(t.kolom).some(Boolean);
  const tampil = (id, v) => {
    const k = T.KOLOM.find((x) => x[0] === id);
    if (!v) return "Belum dikonfirmasi";
    return k[2] === "pilih" ? k[3].find((o) => o[0] === v)[1] : v;
  };

  function hitung() {
    const { sah, orang, tawaran } = baca();
    const [a, b] = tawaran;
    $("tabel-banding").hidden = !sah;
    $("salin").disabled = !sah;
    $("cetak-tombol").disabled = !sah;
    if (!sah) {
      $("status-banding").textContent = "Periksa isianmu";
      $("alasan").replaceChildren(buat("li", "", $("galat").textContent));
      $("tanya-daftar").textContent = "";
      teksTanya = "";
      return;
    }
    const h = T.banding(orang, a, b);
    const biaya = (x) => (x ? rp(x.total) + (x.belum.length ? " (belum lengkap)" : "") : "Belum dikonfirmasi");
    const baris = [["Total rombongan yang diketahui", biaya(h.a), biaya(h.b)]]
      .concat(T.KOLOM.map(([id, nama]) => [nama, tampil(id, a.kolom[id]), tampil(id, b.kolom[id])]));
    $("th-a").textContent = a.nama;
    $("th-b").textContent = b.nama;
    $("isi-banding").replaceChildren(...baris.map(([nama, x, y]) => {
      const tr = buat("tr");
      const th = buat("th", "", nama);
      th.scope = "row";
      tr.append(th, buat("td", "", x), buat("td", "", y));
      return tr;
    }));
    $("status-banding").textContent = h.bisa
      ? (h.selisih ? `Selisih total ${rp(h.selisih)}` : "Total keduanya sama")
      : "Belum bisa disandingkan";
    $("alasan").replaceChildren(...(h.bisa
      ? ["Dasar biayanya sama. Harga lebih rendah belum tentu lebih sesuai, jadi cek juga hotel, jadwal, dan perjanjian."]
      : h.alasan).map((t) => buat("li", "", t)));

    // Penawaran B baru ikut ditanyakan kalau sudah diisi
    const bukti = Object.fromEntries(T.BUKTI.map(([id]) => [id, $("bukti-" + id).value]));
    teksTanya = tawaran.filter((t, i) => i === 0 || terisi(t)).map((t) => T.pertanyaan(t.nama, t, bukti)).filter(Boolean).join("\n\n");
    $("tanya-daftar").textContent = teksTanya || "Tidak ada pertanyaan tersisa dari daftar ini.";
  }

  function salin() {
    const manual = () => {
      $("manual").hidden = false;
      $("manual-teks").value = teksTanya;
      $("manual-teks").select();
      $("pesan-salin").textContent = "Pilih teks di bawah, lalu salin.";
    };
    if (!navigator.clipboard) return manual();
    navigator.clipboard.writeText(teksTanya).then(() => {
      $("manual").hidden = true;
      $("pesan-salin").textContent = "Sudah disalin. Periksa isinya sebelum kamu kirim.";
    }, manual);
  }

  // Cetak: hanya pertanyaan
  function isiCetak() {
    $("cetak").replaceChildren(buat("h1", "", "Pertanyaan untuk Travel"), buat("pre", "", teksTanya),
      buat("p", "", "Daftar bantu dari ceritarihlah.com, bukan bukti izin aktif atau jaminan keamanan."));
  }

  $("transfer").addEventListener("input", (e) => { if (e.target.id !== "manual-teks") hitung(); });
  $("transfer").addEventListener("change", (e) => {
    if (e.target.inputMode === "numeric" && e.target.id !== "orang") {
      const n = B.bacaRupiah(e.target.value);
      if (typeof n === "number") e.target.value = n.toLocaleString("id-ID");
    }
    hitung();
  });
  $("salin").addEventListener("click", salin);
  $("cetak-tombol").addEventListener("click", () => window.print());
  window.addEventListener("beforeprint", isiCetak);

  $("transfer").hidden = false;
  hitung();
})();
