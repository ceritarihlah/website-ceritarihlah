// Tampilan Rencana Umroh. Tidak mengirim isian ke server maupun Google Analytics.
(() => {
  "use strict";
  const { KATALOG, SUMBER, TAHAP, PROFIL } = window.CrKatalog;
  const M = window.CrModel;
  const $ = (id) => document.getElementById(id);
  if (!$("rencana")) return;

  const LABEL = { todo: "Belum", ask: "Perlu konfirmasi", done: "Selesai", na: "Tidak berlaku" };
  const BULAN = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
  const tanggalId = (iso) => { const [y, m, d] = iso.split("-").map(Number); return `${d} ${BULAN[m - 1]} ${y}`; };
  const href = (slug) => (slug.startsWith("#") ? slug : `../${slug}/`);
  const buat = (tag, kelas, teks) => {
    const e = document.createElement(tag);
    if (kelas) e.className = kelas;
    if (teks !== undefined) e.textContent = teks;
    return e;
  };

  let s = M.kosong();
  let simpanAktif = false;
  const terbuka = new Set(["docs"]); // kategori yang sedang dibuka

  // ---------- Simpan di perangkat (hanya kalau dipilih) ----------
  const pesan = (teks) => { $("pesan-simpan").textContent = teks; };
  try {
    const lama = window.localStorage.getItem(M.KUNCI);
    if (lama !== null) {
      const hasil = M.restore(KATALOG, TAHAP, PROFIL, lama);
      // simpan() setelah muat: menulis ulang data lama supaya status kesehatan yang pernah tersimpan ikut hilang
      if (hasil) { s = hasil; simpanAktif = true; pesan("Rencana tersimpanmu sudah dimuat."); simpan(); }
      else pesan("Rencana tersimpan tidak terbaca, jadi kami mulai dari awal.");
    }
  } catch (e) { pesan("Browser ini tidak mengizinkan penyimpanan. Rencana tetap bisa dipakai dan dicetak."); }

  function simpan() {
    if (!simpanAktif) return;
    try { window.localStorage.setItem(M.KUNCI, M.serialize(KATALOG, TAHAP, s)); }
    catch (e) {
      simpanAktif = false; $("simpan").checked = false;
      pesan("Perangkat tidak bisa menyimpan rencana. Kamu masih bisa melihat dan mencetaknya.");
    }
  }
  function hapusData() { try { window.localStorage.removeItem(M.KUNCI); } catch (e) { /* tidak ada yang perlu dihapus */ } }

  // ---------- Pilihan awal ----------
  const isiSelect = (el, daftar) => daftar.forEach(([v, t]) => el.add(new Option(t, v)));
  isiSelect($("tahap"), Object.entries(TAHAP).map(([k, v]) => [k, v.nama]));
  isiSelect($("profil"), Object.entries(PROFIL));
  const [thn, bln] = M.todayWib().split("-").map(Number);
  isiSelect($("bulan"), [["", "Belum tahu"]].concat(Array.from({ length: 36 }, (_, i) => {
    const n = bln - 1 + i, y = thn + Math.floor(n / 12), m = n % 12;
    return [`${y}-${String(m + 1).padStart(2, "0")}`, `${BULAN[m]} ${y}`];
  })));

  // ---------- Kartu langkah berikutnya + tugas tahap ----------
  function pilihStatus(task, onUbah) {
    const sel = buat("select");
    sel.id = "st-" + task.id;
    M.STATUSES.forEach((v) => { if (!(task.critical && v === "na")) sel.add(new Option(LABEL[v], v)); });
    sel.value = M.status(task, s.statuses[task.id]);
    sel.addEventListener("change", () => { s.statuses[task.id] = sel.value; onUbah(); simpan(); });
    return sel;
  }
  function baris(task, onUbah) {
    const div = buat("div", "tugas field");
    const label = buat("label", "", task.label);
    label.htmlFor = "st-" + task.id;
    div.append(label, pilihStatus(task, onUbah));
    return div;
  }
  const tugasTahap = () => TAHAP[s.stage].tugas.map((label, i) => ({ id: `${s.stage}-${i}`, label, critical: false }));

  function hitungTahap() {
    const p = M.progress(tugasTahap(), s.statuses);
    $("tahap-hitung").textContent = p.total ? `${p.done} dari ${p.total} selesai` : "Belum ada tugas";
  }
  function gambarTahap() {
    const t = TAHAP[s.stage];
    $("langkah-judul").textContent = t.judul;
    $("langkah-alasan").textContent = t.alasan;
    $("langkah-tombol").textContent = t.tombol;
    $("langkah-tombol").setAttribute("href", href(t.link));
    $("tahap-tugas").replaceChildren(...tugasTahap().map((task) => baris(task, hitungTahap)));
    hitungTahap();
  }

  // ---------- Checklist persiapan ----------
  const kelompok = () => M.groups(KATALOG, s.profile);

  function hitungChecklist() {
    const semua = kelompok();
    const p = M.progress(semua.flatMap((g) => g.tasks), s.statuses);
    $("cek-hitung").textContent = p.total ? `${p.done} dari ${p.total} selesai` : "Belum ada tugas";
    $("cek-bar").max = p.total || 1;
    $("cek-bar").value = p.done;
    $("cek-penting").textContent = p.critical ? `${p.critical} tugas penting belum ditandai selesai.` : "Semua tugas penting sudah kamu tandai selesai. Tetap cek ulang ke pihak resmi sebelum berangkat.";
    semua.forEach((g) => {
      const q = M.progress(g.tasks, s.statuses);
      $("hit-" + g.id).textContent = `${q.done}/${q.total}`;
    });
    gambarTimeline();
  }
  function gambarChecklist() {
    $("kategori").replaceChildren(...kelompok().map((g) => {
      const det = buat("details", "kategori");
      det.open = terbuka.has(g.id);
      det.addEventListener("toggle", () => (det.open ? terbuka.add(g.id) : terbuka.delete(g.id)));
      const sum = buat("summary");
      const hit = buat("span", "kategori__hitung");
      hit.id = "hit-" + g.id;
      sum.append(buat("span", "", g.label), hit);
      det.append(sum);
      if (g.id === "health") det.append(buat("p", "kategori__catatan", "Status kesehatan hanya berlaku selama halaman ini terbuka. Tidak disimpan, tidak dicetak, dan tidak dikirim."));
      g.tasks.forEach((task) => {
        const div = baris(task, hitungChecklist);
        const info = buat("p", "tugas__info");
        const panduan = buat("a", "", "Baca panduan");
        panduan.href = href(task.guide);
        info.append(panduan);
        if (task.source) {
          const [nama, url] = SUMBER[task.source];
          const a = buat("a", "", nama);
          a.href = url; a.target = "_blank"; a.rel = "noopener";
          info.append(a);
        }
        if (task.critical) info.append(buat("span", "tugas__penting", "Penting"));
        div.append(info);
        det.append(div);
      });
      return det;
    }));
    hitungChecklist();
  }

  // ---------- Timeline H-90 sampai H-1 ----------
  function gambarTimeline() {
    const tl = M.timeline(KATALOG, s.date, s.confirmed);
    const tugas = kelompok().flatMap((g) => g.tasks);
    $("tl-status").textContent =
      tl.mode === "dated" ? `Dihitung dari tanggal berangkat ${tanggalId(s.date)}.` :
      tl.mode === "past" ? "Tanggal itu sudah lewat. Perbarui tanggal berangkatmu." :
      s.date ? "Centang konfirmasi kalau tanggal itu sudah pasti." :
      "Tanggal belum pasti. Mulai dari yang bisa dilakukan sekarang.";
    $("tl-daftar").replaceChildren(...tl.rows.map((r) => {
      const li = buat("li");
      const kepala = buat("p", "tl__kepala");
      kepala.append(buat("strong", "", "H-" + r.days), buat("span", "", r.label));
      if (r.date) kepala.append(buat("span", "tl__tanggal", tanggalId(r.date)));
      li.append(kepala);
      const sisa = tugas.filter((t) => t.slot === r.days && !["done", "na"].includes(M.status(t, s.statuses[t.id])));
      if (r.elapsed && sisa.length) li.append(buat("p", "tl__lewat", "Waktu rencana sudah lewat. Konfirmasi ulang tugas di bawah ini."));
      if (sisa.length) {
        const ul = buat("ul");
        sisa.forEach((t) => ul.append(buat("li", "", t.label)));
        li.append(ul);
      } else li.append(buat("p", "tl__beres", "Tidak ada tugas tersisa di titik ini."));
      return li;
    }));
  }

  // ---------- Cetak: ringkasan umum, tanpa status kesehatan ----------
  function isiCetak() {
    const c = $("cetak");
    c.replaceChildren(buat("h1", "", "Rencana Umroh Saya"));
    c.append(buat("p", "", `Tahap: ${TAHAP[s.stage].nama}. Berangkat: ${PROFIL[s.profile].toLowerCase()}.`));
    if (s.confirmed && M.timeline(KATALOG, s.date, true).mode === "dated") c.append(buat("p", "", "Tanggal berangkat: " + tanggalId(s.date)));
    kelompok().forEach((g) => {
      c.append(buat("h2", "", g.label));
      const ul = buat("ul");
      g.tasks.forEach((t) => ul.append(buat("li", "", g.id === "health" ? t.label : `${t.label} (${LABEL[M.status(t, s.statuses[t.id])]})`)));
      c.append(ul);
    });
    c.append(buat("p", "", "Daftar bantu dari ceritarihlah.com, bukan bukti kelayakan berangkat. Cek ulang syarat terbaru ke pihak resmi."));
  }

  // ---------- Peristiwa ----------
  function tampilkanIsian() {
    $("tahap").value = s.stage;
    $("profil").value = s.profile;
    $("bulan").value = s.month;
    $("tanggal").value = s.date;
    $("yakin").checked = s.confirmed;
    $("yakin").disabled = !s.date;
    $("simpan").checked = simpanAktif;
  }
  function semuaGambar() { tampilkanIsian(); gambarTahap(); gambarChecklist(); }

  $("tahap").addEventListener("change", (e) => { s.stage = e.target.value; gambarTahap(); simpan(); });
  $("profil").addEventListener("change", (e) => { s.profile = e.target.value; gambarChecklist(); simpan(); });
  $("bulan").addEventListener("change", (e) => {
    s.month = e.target.value;
    $("pesan-tanggal").textContent = "";
    if (s.month && s.date && !s.date.startsWith(s.month)) {
      s.date = ""; s.confirmed = false;
      $("pesan-tanggal").textContent = "Tanggal pasti dikosongkan karena tidak sesuai dengan bulan yang baru. Status tugasmu tetap ada.";
    }
    tampilkanIsian(); gambarTimeline(); simpan();
  });
  $("tanggal").addEventListener("change", (e) => {
    s.date = M.dateMs(e.target.value) !== null ? e.target.value : "";
    s.confirmed = false; // tanggal berubah = konfirmasi diulang
    if (s.date) s.month = [...$("bulan").options].some((o) => o.value === s.date.slice(0, 7)) ? s.date.slice(0, 7) : "";
    $("pesan-tanggal").textContent = "";
    tampilkanIsian(); gambarTimeline(); simpan();
  });
  $("yakin").addEventListener("change", (e) => { s.confirmed = e.target.checked; gambarTimeline(); simpan(); });

  $("simpan").addEventListener("change", (e) => {
    simpanAktif = e.target.checked;
    if (simpanAktif) { pesan("Rencana tersimpan di browser ini. Kalau ganti perangkat, rencana tidak ikut terbawa."); simpan(); }
    else { hapusData(); pesan("Simpanan di perangkat ini sudah dihapus."); }
  });
  // Hapus dua langkah (tanpa dialog browser)
  const yakinHapus = (tampil) => { $("hapus-yakin").hidden = !tampil; $("hapus").hidden = tampil; };
  $("hapus").addEventListener("click", () => yakinHapus(true));
  $("hapus-batal").addEventListener("click", () => yakinHapus(false));
  $("hapus-ya").addEventListener("click", () => {
    hapusData(); simpanAktif = false; s = M.kosong(); terbuka.clear(); terbuka.add("docs");
    yakinHapus(false); semuaGambar(); pesan("Rencana sudah dihapus.");
  });
  $("cetak-tombol").addEventListener("click", () => window.print());
  window.addEventListener("beforeprint", isiCetak);

  $("rencana").hidden = false;
  semuaGambar();
})();
