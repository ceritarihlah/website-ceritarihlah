# Project: Cerita Rihlah (ceritarihlah.com)

Konteks lengkap brand, campaign, plan & tracker: lihat `HANDOFF-konteks-project.md` di folder ini.

## Ringkas
- **Suara situs = "kami" sebagai institusi Cerita Rihlah** (keputusan Deru 7 Des 2026). Jangan sebut nama Deru/Desi di halaman informasi, tentang, privasi, disclosure, llms.txt. Byline halaman informasi "Oleh Cerita Rihlah"; JSON-LD author = Organization Cerita Rihlah. Nama hanya boleh di halaman cerita (POV "Cerita Desi" / "Cerita Deru" / "Cerita kami berdua"). Di balik layar: pengelola pasangan suami-istri Deru + Desi (istri, suara utama konten & yang terdaftar sebagai mitra Khazzanah). Status di perjanjian = "mitra": pakai "mitra"/"mitra referral", jangan "agen". Jangan pakai "gw".
- Brand personal Deru. Tagline: "Setiap Rindu Punya Jalan Pulang". Storytelling umroh pribadi + soft selling.
- Khazzanah Group = "travel yang gw pake" (mitra/referral, wajib disclosure komisi). Uang jamaah masuk rekening Khazzanah.
- Brand: Hijau Rihlah #1F4D3A, Emas Fajar #C9A35B, Krem Pasir #F6EFE2. Font: Fraunces SemiBold (judul), DM Sans (teks).
- Deadline penting: Celengan Rindu launch 4 Jan 2027 → halaman `/celengan-rindu` + form harus live akhir Des 2026.

## Situs lama (dicek 6 Des 2026)
- Template "GoWilds" (Bootstrap 4 + jQuery), backend kemungkinan PHP + database. Dibuat temen Deru. Deru punya akses cPanel.
- Widget WhatsApp WATI "Hubungi Kami" (nomor belum dikonfirmasi milik siapa).
- Masalah: paket kadaluarsa, banyak CTA `#`, teks placeholder di footer, hero kepotong kiri, jQuery/Bootstrap dobel, copyright 2023, `/celengan-rindu` belum ada isinya.

## Keputusan: develop ulang dari nol
- Stack: HTML + CSS + sedikit JS, tanpa database, upload ke `public_html` via cPanel. (Node.js belum terpasang di laptop.)
- Form Celengan Rindu → MailerLite (5 email nurture). CTA WhatsApp via `wa.me`.
- Sitemap: `/` Beranda, `/cerita/`, `/tentang/`, `/umroh/` (Khazzanah + PPIU + disclosure), `/celengan-rindu/`, `/privasi/`.
- Kode situs di folder `web/`. Wajib backup situs lama (file + database) sebelum go-live; redirect URL lama (`/paket`, `/pd/...`, `/blog-detail/...`) ke halaman baru.

## Progress web (6 Des 2026)
- Prototype jadi: `web/index.html` (Beranda), `web/celengan-rindu/index.html` (kartu unduh + cara kerja + prinsip + FAQ), `web/assets/css/style.css`, `web/assets/js/main.js`.
- Preview lokal: `powershell -ExecutionPolicy Bypass -File .\preview.ps1` → http://localhost:8080 (Python tidak terpasang).
- Placeholder ditandai `GANTI` (logo, foto, cerita, PPIU, paket).
- Semua halaman sitemap sudah ada: `/privasi/`, `/umroh/`, `/cerita/` (+ template artikel `cerita/_template/`, noindex), `/tentang/`. Menu di semua halaman sudah ke halaman masing-masing.
- Repo GitHub (private): github.com/ceritarihlah/website-ceritarihlah, branch `main`. Commit via file pesan (`git commit -F`) karena PowerShell 5.1 merusak tanda kutip di `-m`.
- Halaman SEO (tayang, noindex): /celengan-rindu/ (dioptimasi), /cara-menabung-untuk-umroh/, /kalkulator-tabungan-umroh/ (alat interaktif, JS di assets/js/kalkulator.js + css/kalkulator.css; contoh angka di HTML harus sama dengan hasil nilai bawaan), /cek-travel-umroh-resmi/, /biaya-umroh/, /umroh-ramadhan/, /umroh-pertama-kali/, /perlengkapan-umroh/, /umroh-mandiri-vs-travel/, /syarat-umroh/, /manasik-umroh/, /doa-umroh/, /umroh-lansia/, /ziarah-madinah-mekah/, /disclosure/, /haji/ (informatif), /nabung-atau-cicilan-umroh/, /perjalanan-umroh-dari-indonesia/. Kerangka /cerita/umrohkan-orang-tua/ (noindex sampai cerita diisi). Total sitemap 23 URL. Favicon sementara (web/favicon.svg + apple-touch-icon.png) dari ikon gerbang header.
- Pola tiap halaman: jawaban-dulu, tabel, GANTI cerita Deru, FAQ + JSON-LD (harus sama persis dengan teks), sumber, CTA ganda; sambungkan ke /umroh/, sitemap.xml, llms.txt.
- Email kontak publik: ceritarihlah@gmail.com (di /tentang/, /privasi/, /disclosure/). Alamat surat publik: Suryamekar 1 No. 11, Kebalen, Babelan, Bekasi (di /tentang/ & /privasi/; alamat rumah, bukan kantor travel).
- Google Business Profile "Cerita Rihlah" (kgmid /g/11_227pq72, dibuat Deru 7 Des 2026): telepon 0857-2104-0605, situs ceritarihlah.com, alamat tidak tampil publik. Kategori saat ini "Biro Perjalanan dan Wisata" (disarankan diganti, kita bukan penyelenggara). Sudah masuk sameAs JSON-LD beranda.
- Baseline SEO/AEO + PageSpeed: `riset/aeo-baseline-2026-12-07.md` (0/10 pertanyaan target, brand #1, PageSpeed mobile 98-99). Cek ulang tiap bulan, berikutnya 7 Jan 2027.
- Harga template Celengan Rindu (keputusan Deru 7 Des 2026): GRATIS untuk 100 pengunduh pertama, setelahnya Rp25.000 (dijual via lynk.id, kuota dihitung di lynk.id). Sudah tertulis di /celengan-rindu/ (kartu unduh + FAQ "Berapa harganya?"), /disclosure/ (penjualan template = sumber penghasilan), llms.txt. CTA halaman lain cukup "template Excel" tanpa kata gratis. Mockup: web/assets/img/mockup-celengan-rindu.jpg (dari template asli via Excel COM). Kalau harga/kuota berubah: ubah teks itu + render ulang mockup.
- Template Excel Celengan Rindu (lead magnet): `template/Template-Celengan-Rindu-Cerita-Rihlah.xlsx` (dari sample Deru, di-branding 7 Des 2026: logo, warna brand, kontak, catatan "alat bantu pencatatan, bukan produk tabungan", bug #VALUE! di Proyeksi kolom D diperbaiki). Dikirim di email 1 MailerLite. Link unduh: https://ceritarihlah.com/unduh/Template-Celengan-Rindu-Cerita-Rihlah.xlsx (salinan di web/unduh/, di-Disallow di robots.txt; kalau template diubah, salin ulang ke web/unduh/).
- Nomor WA bisnis sudah terpasang (NOMOR_WA di main.js, ?v=20261207). Riset keyword kota & brand: `riset/keyword-kota-dan-brand-2026-12-07.md` (jangan bikin halaman "agen Khazzanah [kota]"; P1 berikutnya = review jujur pengalaman umroh dengan Khazzanah, butuh cerita + PT/PPIU terverifikasi).
- Berikutnya juga: isi GANTI, link lynk.id template, favicon + logo final, review fikih manasik/doa/ziarah oleh ustaz; lalu cabut noindex, kirim sitemap + request indexing di Search Console.

## Yang masih ditunggu dari Deru
- Product knowledge Khazzanah (paket, harga, pembayaran, pembatalan, legalitas, jawaban cepat): `riset/product-knowledge-khazzanah-2026-12-07.md`. Nama PT dari situs resmi: **PT Khazzanah Al-Anshary** (Jl. Otista Raya 46B Cawang); sister company **PT Medina Global Anshary** (Medina Global Tour). Kami mitra di **kedua PT** (dikonfirmasi 7 Des 2026): di situs tulis keduanya + nomor izin masing-masing, dan tiap paket harus jelas PT penyelenggaranya. Izin (SIMPU Kemenag, via indeks pencarian 7 Des 2026): Khazzanah Al-Anshary PPIU U.115/2021 + PIHK HK-290620210001 (aktif), akreditasi A (2020); Medina Global Anshary PPIU 12780005602540002 (9 Jan 2024). Keduanya tidak di daftar hitam. Sudah DITAYANGKAN (keputusan Deru 7 Des 2026, pakai data SIMPU dulu) di footer semua halaman, /umroh/, beranda, /disclosure/, llms.txt; tetap konfirmasi dengan screenshot Satu Haji. Paket di /umroh/ & /biaya-umroh/ = data khazzanahtours.com 7 Des 2026 (berangkat 9 Jan 2027): turunkan setelah lewat.
- Screenshot aplikasi Satu Haji untuk PT Khazzanah Al-Anshary & PT Medina Global Anshary (konfirmasi status live; nomor SK sudah tayang dari data SIMPU). Cocokkan nomor PPIU Medina (SIMPU 17 digit vs lynk.id 16 digit). Tanyakan sertifikat akreditasi terbaru + paket Ramadhan 2027 + jadwal setelah 9 Jan 2027 (kartu paket di /umroh/ harus diganti setelah tanggal itu).
- Template Celengan Rindu dijual di lynk.id: https://lynk.id/ceritarihlah/wz2d8g0gxer2 (produk "Celengan Rindu: Template Tabungan Umroh", Rp25.000; gratis 100 pertama lewat voucher RINDU100 saat checkout, kuota dihitung di lynk.id). Semua tombol template (tombol emas, [data-template]) langsung ke link itu; LINK_TEMPLATE di main.js (?v=2026120704). Disebut di /celengan-rindu/ (harga + FAQ), /disclosure/, /privasi/ (lynk.id = pemroses data pembeli), llms.txt. Kalau voucher habis / harga berubah: ubah teks di /celengan-rindu/, /disclosure/, llms.txt + render ulang mockup. Sisa: hapus web/unduh/ + file /unduh/ di server + Disallow /unduh/ di robots.txt (MENUNGGU konfirmasi Deru).
- Foto sudah terpasang (7 Des 2026, di web/assets/img/, diolah: jamaah lain di-blur, tanpa EXIF): kami-berdua-mekah (/tentang/ + beranda), kami-berdua-ziarah / masjid-nabawi-malam / kabah-siang (kartu cerita 1-3), kami-rombongan-mekah (/umroh/), mockup-celengan-rindu, kabah-dini-hari / kami-jumatan-kabah / tawaf-wada (kartu cerita 4-6 di /cerita/; judul dari nama file Deru, ringkasan masih draf). Masih kosong: cuplikan Instagram di /cerita/, foto hero (slot --hero-foto di beranda & /umroh/). Lokasi foto pegunungan (kartu bagian 1) belum dikonfirmasi; teks kartu bagian 2-3 masih draf. Foto cadangan di Downloads: payung Nabawi (20.28.56), pelataran Mekah (20.28.54 (2)); foto rombongan 6 bapak & foto bapak di Nabawi TIDAK dipakai (wajah orang lain).
- File logo final (logo/final-gerbang-pulang/), cerita umroh untuk bagian GANTI lainnya (POV Desi/Deru/berdua).

## Tools
- Claude in Chrome sudah terhubung (jalankan `claude --chrome`). Login cPanel dilakukan Deru sendiri; jangan ubah/hapus file di cPanel tanpa konfirmasi.

## Status tayang (6 Des 2026)
- Situs SUDAH LIVE & TERINDEKS (noindex dicabut 7 Des 2026 atas keputusan Deru, walau masih ada GANTI tampil). Upload berikutnya: `siapkan-upload.ps1 -Mode produksi -Paksa` (JANGAN pakai -Noindex lagi). /cerita/umrohkan-orang-tua/ tetap noindex via meta sampai cerita diisi.
- Hosting DomaiNesia (akun hosting nuunna.com, banyak addon domain lain: JANGAN sentuh folder lain). Docroot: `/home/nuunnaco/ceritarihlah.com`.
- Backup situs lama di server: `/home/nuunnaco/backup-ceritarihlah-lama-20261206.zip`, DB `nuunnaco_cerita` → `/home/nuunnaco/backup-ceritarihlah-db-20261206.sql`. File lama dipindah (bukan dihapus) ke `/home/nuunnaco/situs-lama-ceritarihlah-20261206/`.
- Server cache CSS/JS 30 hari: naikkan `?v=` di link CSS/JS tiap kali style.css/main.js berubah.
- Google Search Console: properti URL-prefix https://ceritarihlah.com/ sudah terverifikasi (6 Des 2026) via file `web/google601355fd825c13a7.html`. JANGAN hapus file itu. Sitemap dikirim 7 Des 2026; request indexing sudah: /, /umroh/, /celengan-rindu/, /cek-travel-umroh-resmi/, /biaya-umroh/. Halaman lain menyusul (kuota harian Google terbatas).
- Bing Webmaster Tools: verifikasi via `web/BingSiteAuth.xml` (JANGAN hapus). IndexNow key: `web/b9340d803c0441a993b8702b3b16967b.txt` (JANGAN hapus; isi = nama file). Kirim URL ke IndexNow: https://api.indexnow.org/indexnow?url=<URL>&key=b9340d803c0441a993b8702b3b16967b. Terverifikasi & sitemap dikirim 7 Des 2026. Setelah tiap upload: `powershell -ExecutionPolicy Bypass -File .kirim-indexnow.ps1` (semua URL sitemap) atau `-Url <url>`.
- GA4: property "Cerita Rihlah" (akun a418914961, property p567745878), web stream ceritarihlah.com, Measurement ID **G-V214B8WJC1** (dipasang 7 Des 2026 di <head> semua halaman, termasuk cerita/_template). Event custom di main.js: `klik_whatsapp`, `unduh_template`. Plus `pakai_kalkulator` (di assets/js/kalkulator.js, tanpa angka yang diisi). Disebut di /privasi/ bagian 2, 4, 8. Halaman baru wajib ikut pasang tag ini.
