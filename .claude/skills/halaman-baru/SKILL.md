---
name: halaman-baru
description: Pakai saat membuat halaman atau artikel baru di situs ceritarihlah.com (folder web/), misalnya halaman SEO/AEO "umroh ...", halaman cerita, atau landing baru: struktur HTML, suara situs, FAQ + JSON-LD, tag GA4, lalu disambungkan ke sitemap, llms.txt, dan halaman terkait.
---

# Bikin halaman baru

## Sebelum menulis
1. Cek `riset/` (keyword, product knowledge Khazzanah, verifikasi regulasi) dan aturan suara di `CLAUDE.md`.
2. Pilih halaman contoh yang paling mirip lalu salin strukturnya:
   - Halaman informasi/SEO: misalnya `web/syarat-umroh/index.html`
   - Artikel cerita: `web/cerita/_template/` (hapus `noindex` saat tayang)
3. Folder baru: `web/<slug>/index.html`, slug huruf kecil pakai `-`, path aset pakai `../assets/...`.

## Isi `<head>` (wajib)
- Tag GA4 `G-V214B8WJC1` (salin persis dari halaman lain).
- `<title>`, meta description, `canonical`, `og:*` dengan URL final `https://ceritarihlah.com/<slug>/`.
- `og:image` (URL absolut ke foto asli di `assets/img/`, sejak 12 Des 2026 semua halaman punya) dan menu atas disalin dari halaman lain: Cerita, Panduan (`../panduan/`), Tentang, Umroh, Kalkulator, tombol Celengan Rindu.
- JSON-LD: author/publisher = Organization **Cerita Rihlah** (bukan nama orang), plus `FAQPage`.
- `style.css?v=` dan `main.js?v=` = versi yang sama dengan halaman lain (jangan bikin versi baru kalau CSS/JS tidak berubah).

## Pola isi
1. **Jawaban dulu** (paragraf pertama langsung menjawab pertanyaan utama).
2. Tabel ringkas kalau ada angka/perbandingan.
3. Seksi pengalaman kami: hanya kalau sudah ada cerita asli dari Deru/Desi. Kalau belum, **jangan tampilkan placeholder**: simpan sebagai komentar HTML berisi judul + petunjuk isi.
4. FAQ: teks di halaman = teks di JSON-LD **persis sama**.
5. Sumber (link resmi: Kemenhaj/Kemenag, Kemenkes, NU Online, dll.).
6. CTA ganda: WhatsApp (`data-wa="..."`, pakai "saya", semi formal) + tombol ke halaman/template yang relevan.

## Aturan suara
- Suara situs = "kami" sebagai institusi Cerita Rihlah. Byline "Oleh Cerita Rihlah".
- Nama Deru/Desi hanya di halaman cerita (POV "Cerita Desi" / "Cerita Deru" / "Cerita kami berdua"). Pengecualian: `/bekal-pulang/`.
- Status dengan Khazzanah = "mitra"/"mitra referral", bukan "agen". Tidak pakai "gw".
- Paket travel: sebut PT penyelenggara + nomor izin (lihat `CLAUDE.md`), dan pasang link "+ Bonus Bekal Pulang".
- Rekening: tiap PT punya rekening sendiri (paket Khazzanah ke rekening Khazzanah, paket Medina ke rekening Medina). Catatan di CTA: "Pembayaran langsung ke rekening resmi PT yang menyelenggarakan paketmu, bukan ke kami." Jangan tulis "rekening resmi Khazzanah" saja.
- Sorotan Bekal Pulang (`.bp-sorot`) hanya di halaman "siap berangkat". JANGAN di halaman nabung (celengan, kalkulator, cara menabung, nabung-atau-cicilan) dan halaman ibadah (manasik, doa, ziarah, cerita duka).
- Fikih (manasik, doa, ziarah): tandai untuk direview ustaz.

## Standar bahasa (wajib)
Tulis dengan skill `bahasa-indonesia-plain`, lalu `humanizer`, lalu review akhir RASA, sesuai `panduan/standar-editorial-bahasa.md`.
Yang paling sering bertabrakan dengan skill itu: FAQ tetap dipakai, tanpa em/en dash, `<title>`/H1 pakai kapital judul EYD (H2 ke bawah sentence case), rentang angka di teks baru pakai "sampai", "dan" bukan "&", ejaan kata kunci "umroh" tetap di judul/meta.
Laporkan catatan RASA singkat ke Deru saat halaman selesai.

## Gaya tulisan (anti "AI banget")
Setelah draf jadi, jalankan skill `humanizer` (mode file) untuk teks yang tampil saja; jangan ubah kode, link, angka, sumber, atau teks Arab. Pola yang sering muncul di situs ini:
- Kontras "bukan X, tapi Y" / "Bukan cuma X, tapi juga Y": pakai hanya kalau bagian "bukan"-nya meluruskan anggapan yang memang dipegang pembaca (misal "kami bukan travel"). Selain itu, langsung tulis Y.
- Pembuka basa-basi: "Intinya:", "Kuncinya:", "Satu hal:", "Yang saya bisa adalah". Hapus, langsung ke isinya.
- Tiga fragmen berirama ("Yang indah, yang capek, yang bikin nangis.") dan frasa yang diulang di banyak halaman ("gambaran jujur sebelum berangkat", "bingung mulai dari mana"). Cek dulu dengan grep sebelum memakai frasa yang sama.
- Kata jualan kosong: "transparan", "lahir", "kompeten dan profesional". Ganti dengan fakta (misal "bayarnya langsung ke Khazzanah").
- Isi kartu yang mengulang judulnya. Kalimat pertama harus menambah informasi.
- Tanpa em dash (—) dan en dash (–) di teks: rentang angka pakai "-" (9-12 hari), rentang kata pakai "sampai".
- Kalimat yang menyelipkan keyword SEO secara kaku ("Ini cara menabung untuk umroh yang...").
Yang dipertahankan: format "Jawaban singkat:", label tebal di daftar yang labelnya membawa informasi, CTA standar, tagline brand, dan kalimat disclosure/legal.

## Sambungkan
- `web/sitemap.xml`: tambah `<url>` + `<lastmod>` hari ini.
- `web/llms.txt`: satu baris berisi link + fakta kunci halaman itu.
- Link masuk dari halaman terkait (minimal `/umroh/` atau halaman satu topik), supaya tidak jadi halaman yatim.
- Tambahkan halaman panduan baru sebagai kartu di tahapnya di `web/panduan/index.html` (salin satu `<div class="kartu">`: `kartu__meta` = label halaman itu, `<h3><a ... class="lanjut">` judul deskriptif + panah, satu kalimat isi yang menambah informasi). Wajib, karena menu "Panduan" semua halaman mengarah ke sana.
- Kalau halamannya cocok dengan salah satu tahap di seksi `#jalur` beranda (niat dan menabung, persiapan, keberangkatan, ibadah, pulang), boleh ditambahkan ke kartu tahap itu (paling banyak 4 link per kartu). Cerita baru: masuk blok "Sudah bisa dibaca" di /cerita/. Aturan lengkap: `panduan/storytelling-engine.md` bagian 4.

## Cek
1. Preview: `powershell -ExecutionPolicy Bypass -File .\preview.ps1` → http://localhost:8080/<slug>/ (cek juga tampilan HP).
2. Tidak ada teks `GANTI` yang tampil (`siapkan-upload.ps1` juga mengecek ini).
3. Validasi JSON-LD (tidak ada koma nyasar; FAQ sama dengan teks).
4. Jalankan `powershell -ExecutionPolicy Bypass -File .\cek-situs.ps1` sampai **LULUS** (poin 2 dan 3 ikut dicek otomatis, plus H1, canonical, link internal, dan sitemap).
5. Nilai halaman dengan rubrik storytelling (`panduan/storytelling-engine.md` bagian 6): target total 85, Trust minimal 14, tanpa pemblokir.

## Setelah selesai
1. Update `CLAUDE.md` (daftar halaman di "Progress web", total URL sitemap).
2. Commit pakai `git commit -F <file>`.
3. Lanjut skill `upload-situs`, lalu `request-indexing` untuk URL baru.
