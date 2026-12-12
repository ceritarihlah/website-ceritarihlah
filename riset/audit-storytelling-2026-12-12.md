# Audit Storytelling Engine v1.0: ceritarihlah.com (12 Desember 2026)

Audit P0 dari brief `ceritarihlah-storytelling-brief.pdf` dan `ceritarihlah-master-prompt.md` (Downloads Deru, 12 Des 2026).
Diaudit dari repository lokal (`web/`, `panduan/`, `riset/`, skill proyek) plus satu cek halaman live (/bekal-pulang/).
SOP hasil audit ini: `panduan/storytelling-engine.md`. Pilot konten: `panduan/pilot-konten-30-hari.md`.

## 1. Ringkasan
- Domain dan proyek cocok (ceritarihlah.com, repo `website-ceritarihlah`, branch `main` bersih sebelum audit).
- Fondasi kepercayaan sudah kuat di halaman panduan: 27 halaman informasi punya byline "Oleh Cerita Rihlah", tanggal pembaruan, bagian sumber, dan FAQ yang sama persis dengan JSON-LD.
- Celah terbesar ada di jalur cerita: **beranda tidak menautkan satu pun dari 27 panduan**, keenam kartu cerita di /cerita/ masih "Segera tayang", dan satu-satunya cerita yang sudah tayang (/cerita/umrohkan-orang-tua/) tidak ditautkan dari /cerita/ maupun beranda.
- Ada janji "satu cerita tiap minggu" di beranda dan /cerita/ yang belum terpenuhi (Trust).
- Ditemukan 1 link rusak di halaman live: /cerita/umrohkan-orang-tua/ menautkan `../badal-umroh/` (mengarah ke /cerita/badal-umroh/, 404).
- Bekal Pulang sudah memenuhi brief (batas isi, privasi, S&K, masa berlaku). Tidak diubah.

## 2. Inventaris
### Instruksi dan aturan yang berlaku
| Sumber | Isi pokok | Status terhadap brief |
|---|---|---|
| `CLAUDE.md` | Suara "kami" institusi, nama Deru/Desi hanya di halaman cerita, "mitra" bukan "agen", palet dan font brand, aturan Bekal Pulang, status tayang | Menang kalau bertabrakan |
| `panduan/standar-editorial-bahasa.md` | Urutan kerja tulisan, aset SEO yang dilindungi, RASA wajib, register per kanal | Dipakai sebagai gerbang bahasa SOP storytelling |
| Skill proyek `halaman-baru`, `upload-situs`, `request-indexing`, `doc-coauthoring`, `humanizer`, `bahasa-indonesia-plain` | Pola halaman, deploy, gali cerita asli, gaya | Diintegrasikan, file skill pihak ketiga tidak diedit |
| Skill akun `storytelling-konten-brand`, `personal-branding-solopreneur` | Premis, hook, struktur Reels/carousel, pilar konten 35/30/20/15, ritme 15 jam/minggu | Diintegrasikan lewat SOP, file tidak diedit |
| `HANDOFF-konteks-project.md` | Konteks lama 6 Des 2026 (masih menulis "gw", "agen") | Historis; kalah oleh `CLAUDE.md` |

### Stack dan integrasi
- HTML + CSS + sedikit JS statis, tanpa build, tanpa database. Tidak ada test, build, atau lint bawaan.
- Aset bersama: `assets/css/style.css?v=2026120802`, `assets/js/main.js?v=2026120801`. Font Fraunces + DM Sans (Google Fonts).
- Design token di `style.css` `:root`: `--hijau #1F4D3A`, `--emas #C9A35B`, `--krem #F6EFE2`, komponen `.hero`, `.seksi`, `.kartu`, `.kartu--cerita`, `.tiga-kolom`, `.empat-kolom`, `.faq`, `.bp-sorot`, `.disclosure`.
- Analytics: GA4 `G-V214B8WJC1` di semua halaman. Event custom: `klik_whatsapp`, `unduh_template` (main.js), `pakai_kalkulator` (kalkulator.js).
- Deploy: manual. `siapkan-upload.ps1` membungkus **seluruh folder `web/` dari working tree** menjadi ZIP, lalu Deru upload di cPanel (skill `upload-situs`). Artinya perubahan apa pun di `web/` pada branch yang sedang aktif akan ikut terbungkus.
- Mesin pencari: Google Search Console, Bing Webmaster, IndexNow, `sitemap.xml`, `llms.txt`.

### Route (33 halaman terindeks + 404 + template noindex)
Dipetakan ke jalur perjalanan di brief:
| Tahap | Halaman yang sudah ada |
|---|---|
| Niat dan menabung | /celengan-rindu/, /kalkulator-tabungan-umroh/, /cara-menabung-untuk-umroh/, /nabung-atau-cicilan-umroh/, /biaya-umroh/, /cerita/umrohkan-orang-tua/ |
| Persiapan | /umroh-pertama-kali/, /syarat-umroh/, /perlengkapan-umroh/, /cuti-umroh-karyawan/, /umroh-lansia/, /umroh-wanita/, /umroh-bawa-anak/, /umroh-mandiri-vs-travel/ |
| Keberangkatan | /cek-travel-umroh-resmi/, /waktu-terbaik-umroh/, /umroh/ (paket), /umroh-ramadhan/, /umroh-rombongan/, /umroh-plus/, /perjalanan-umroh-dari-indonesia/, /kereta-cepat-makkah-madinah/ |
| Ibadah | /manasik-umroh/, /doa-umroh/, /ziarah-madinah-mekah/, /badal-umroh/ |
| Pulang | /bekal-pulang/ (bonus jemaah lewat kami), /haji/ (niat berikutnya). Belum ada panduan "setelah pulang". |
| Identitas dan legal | /, /tentang/, /cerita/, /disclosure/, /privasi/ |

### Fitur yang benar-benar tersedia
| Fitur | Ada | Catatan |
|---|---|---|
| Kalkulator tabungan umroh | Ya | Jalan di browser, angka tidak dikirim. Ada cara hitung dan batasnya. |
| Template Celengan Rindu | Ya | lynk.id, gratis 100 pertama (voucher RINDU100), lalu Rp25.000. |
| Tanya via WhatsApp | Ya | `data-wa`, pesan otomatis "saya". |
| Info paket Khazzanah/Medina | Ya | Data 7 Des 2026, berangkat 9 Jan 2027. Harus diganti setelah tanggal itu. |
| Bekal Pulang | Ya | Bonus untuk jemaah yang daftar lewat kami. Sesi 1 setelah DP, sesi 2 dan 3 setelah pelunasan. Bukan layanan perencana keuangan berlisensi. |
| Form email / MailerLite, WA Channel, pengingat bulanan | **Belum** | Form MailerLite **dibatalkan** (keputusan Deru 12 Des 2026: Celengan Rindu cukup lewat lynk.id). WA Channel dan pengingat bulanan belum ada. Jangan dijanjikan di konten. |

### Bukti (proof) yang tersedia
- 9 foto asli November 2026 (sudah diolah: jemaah lain di-blur, tanpa EXIF) + 6 thumbnail Instagram.
- 1 cerita tayang: badal umroh untuk almarhumah ibu (POV Cerita Deru).
- Kesan nyata perjalanan Nov 2026 bersama Medina (mutawif, transmitter, tour leader, hotel) di /umroh/, /manasik-umroh/, /umroh-mandiri-vs-travel/.
- Data izin dari SIMPU (7 Des 2026). Screenshot Satu Haji masih ditunggu.
- Belum ada: testimoni jemaah (benar, jangan dikarang), cerita bagian 1 sampai 6, foto hero, logo final, gambar `og:image` untuk sebagian besar halaman.

## 3. Baseline (sebelum perubahan)
### Teknis (`cek-situs.ps1`, dijalankan 12 Des 2026 di `main` sebelum perubahan)
- 34 halaman dicek, 33 URL di `sitemap.xml` (catatan `CLAUDE.md` menulis 34: angka yang benar 33).
- 1 masalah: link rusak `../badal-umroh/` di `cerita/umrohkan-orang-tua/index.html`.
- JSON-LD semua terbaca, FAQ = JSON-LD di semua halaman, tidak ada GANTI tampil, semua URL sitemap ada filenya.
- Info: 1 em dash tampil (di `<title>` beranda, aset terlindungi, dibiarkan).

### SEO/AEO dan performa (dari `riset/aeo-baseline-2026-12-07.md`)
- 0/10 pertanyaan target menampilkan kita. Brand "cerita rihlah" #1.
- PageSpeed mobile beranda 99 / 100 / 100 / 100.

### Data yang TIDAK tersedia di repo (wajib diambil sebelum deploy)
GA4 dan Search Console baru berjalan sejak 6 sampai 7 Des 2026, dan datanya tidak tersimpan di repo. Karena perubahan di branch belum tayang,
baseline paling tepat diambil **tepat sebelum deploy**, untuk 28 hari terakhir:
1. GA4, halaman `/`: views, engagement rate, rata-rata waktu engaged, event `klik_whatsapp`, `unduh_template` (filter halaman `/`), klik keluar ke halaman lain (Path exploration dari `/`).
2. GA4, halaman `/cerita/` dan `/cerita/umrohkan-orang-tua/`: views dan sumber trafik.
3. GA4: pengguna kembali (returning users) seluruh situs, dan sesi dengan `utm_source=instagram/threads`.
4. Search Console: klik, impresi, CTR, dan posisi untuk `/` dan `/cerita/`, serta kueri brand.
5. Instagram Insights: rata-rata reach, simpan, bagikan, kunjungan profil, dan klik link per posting 30 hari terakhir.
Bandingkan 28 hari setelah tayang dengan 28 hari sebelumnya, dengan sumber trafik yang sama. Trafik masih kecil, jadi hasil awal bersifat petunjuk, bukan bukti.

## 4. Temuan, rekomendasi, dan prioritas
Status: **Dikerjakan** = sudah diubah (branch `storytelling-engine-v1` di-merge ke `main` dan **tayang 12 Des 2026 19.20** setelah Deru setuju). **Usulan** = butuh persetujuan Deru. **Butuh data** = butuh cerita, foto, atau keputusan Deru. Usulan A07-A09 dan `og:description` /cerita/ ikut disetujui dan tayang 12 Des 2026 (commit 7e4f7fd).

| ID | Path | Masalah | Rekomendasi | Prio | Bukti | Status |
|---|---|---|---|---|---|---|
| A01 | `web/index.html` hero | H1 = tagline. Emosional, tapi belum menjelaskan isi situs (STOP). | H1 proposisi dari brief, tagline tetap tampil sebagai label di atasnya. `<title>` dan meta tidak diubah. | P1 | baris 85-92 | Dikerjakan |
| A02 | `web/index.html` | Beranda tidak menautkan satu pun panduan. Jalur niat sampai pulang tidak terlihat (FINISH, FEEL). | Seksi baru "Kamu sedang di tahap mana?": 5 tahap + 1 kartu WhatsApp, memakai komponen `.kartu` yang sudah ada, tanpa CSS baru. | P1 | grep: tidak ada link ke halaman panduan di beranda | Dikerjakan |
| A03 | `web/index.html` hero | CTA emas langsung ke checkout lynk.id. Brief minta "Mulai persiapan". | CTA emas "Mulai persiapan" ke `#jalur`. Celengan Rindu tetap ada di kartu tahap 1, menu atas, dan seksi hijau. Link kalkulator di hero tetap. | P1 | baris 89 | Dikerjakan. **Disetujui Deru 12 Des 2026** (tombol hero bisa disesuaikan nanti) |
| A04 | `web/index.html`, `web/cerita/index.html` | Janji "satu cerita tiap minggu" belum terpenuhi (Trust). | Ganti dengan kalimat jujur: diterbitkan satu per satu begitu selesai. | P1 | lead seksi cerita | Dikerjakan; `og:description` /cerita/ ikut diperbaiki. Tayang 12 Des 2026 |
| A05 | `web/cerita/index.html`, beranda | Cerita yang sudah tayang tidak ditautkan dari hub /cerita/ dan beranda. Semua kartu "Segera tayang" (STAY, FINISH). | Blok "Sudah bisa dibaca" di /cerita/, kartu pertama beranda menautkan cerita itu. Nama Deru tidak ditulis di beranda. | P1 | grep: `umrohkan-orang-tua` hanya ditautkan dari /badal-umroh/ dan /umroh-lansia/ | Dikerjakan |
| A06 | `web/cerita/umrohkan-orang-tua/index.html` baris 141 | Link `../badal-umroh/` rusak (404). | Ubah ke `../../badal-umroh/`. | P0 | `cek-situs.ps1` | Dikerjakan, tayang 12 Des 2026 |
| A07 | Semua halaman kecuali /bekal-pulang/, /tentang/, kalkulator | Tidak ada `og:image`. Pratinjau saat dibagikan ke WhatsApp/IG tanpa gambar (SEND). | Pasang `og:image` per halaman dari foto asli yang sudah diolah. Metadata, jadi butuh izin. | P1 | grep `og:image` | Disetujui dan tayang 12 Des 2026 |
| A08 | Menu atas semua halaman | Tidak ada pintu "Panduan". /umroh/ jadi hub panduan, tapi labelnya "Umroh" (paket). | Pertimbangkan item menu "Panduan" atau ganti label. Berlaku di 34 halaman, jadi butuh izin. | P2 | `<nav>` | Disetujui dan tayang 12 Des 2026 |
| A09 | `main.js` | KPI "klik panduan" belum punya event. | Event `klik_jalur` untuk link di seksi jalur (perlu ubah main.js + naikkan `?v=` di semua halaman). Sementara bisa diukur lewat Path exploration GA4. | P2 | main.js | Disetujui dan tayang 12 Des 2026 |
| A10 | /celengan-rindu/ | Belum ada form email (MailerLite), padahal tenggat akhir Des 2026 untuk launch 4 Jan 2027. Kunjungan kembali dan nurture belum punya kanal milik sendiri. | Siapkan akun MailerLite dan form. Layanan eksternal, butuh keputusan Deru. | P1 | tidak ada `<form>` | Ditutup 12 Des 2026: Deru memilih lynk.id, tanpa form MailerLite |
| A11 | /cerita/ | 6 cerita seri belum ditulis. Tanpa ini skor STAY dan FINISH /cerita/ tetap rendah. | Gali dengan `doc-coauthoring`, mulai dari bagian 1 (alasan berangkat). Jangan dikarang. | P1 | kartu "Segera tayang" | Butuh data |
| A12 | Beranda hero | Slot foto hero masih kosong (gradien). | Foto Madinah/Mekah asli tanpa wajah jemaah lain. | P2 | komentar `--hero-foto` | Butuh data |
| A13 | Skill akun `storytelling-konten-brand` | Palet visual di skill (#123C33, #C9A24A, #F6F0E4, Inter Display) beda dengan brand kit `CLAUDE.md` (#1F4D3A, #C9A35B, #F6EFE2, Fraunces + DM Sans). | SOP memakai brand kit `CLAUDE.md`. Skill akun tidak diedit dari sini; Deru bisa memperbaruinya di pengaturan skill. | P2 | SKILL.md bagian 7 | Usulan |
| A14 | Skill akun `personal-branding-solopreneur`, HANDOFF | Masih menulis "agen/mitra" dan "gw". | Ikuti `CLAUDE.md`: "mitra", tanpa "gw". Dicatat di SOP. | P2 | teks skill | Dicatat |
| A15 | /bekal-pulang/ | Brief menyebut "financial planner". Halaman sudah menegaskan bukan perencana keuangan berlisensi. | Konten pakai istilah "keuangan praktis", jangan "financial planner" atau "perencana keuangan". | P0 | FAQ dan S&K /bekal-pulang/ | Dicatat di SOP |
| A16 | Panduan/artikel (27 halaman) | Sudah sesuai peta narasi: jawaban dulu, sumber, tanggal, link terkait. | Pertahankan. Jangan ubah gaya halaman tayang tanpa instruksi. | - | tabel pindai 34 halaman | Lulus |
| A17 | Repo | Tidak ada pemeriksaan otomatis. | `cek-situs.ps1`: H1, title, meta, canonical, JSON-LD, FAQ = JSON-LD, link internal + anchor, GANTI, sitemap. Dimasukkan ke alur `upload-situs`. | P0 | - | Dikerjakan (di `main`, tidak memengaruhi situs) |
| A18 | `assets/css/style.css` `.label`, `.kartu__meta`, `.faq summary::after` | Teks kecil warna Emas Fajar #C9A35B di atas Krem #F6EFE2 kontrasnya sekitar 2,0:1 (WCAG AA minta 4,5:1 untuk teks kecil). Brief bagian 06: kontras. Juga berlaku di slide sosmed. | Usulan: pakai emas lebih gelap khusus teks kecil (misalnya #8A6A2E), emas asli tetap untuk aksen, garis, dan tombol. Mengubah identitas visual, jadi butuh izin Deru. | P2 | dihitung dari nilai hex (12 Des 2026) | Usulan |
| A19 | Semua halaman | Belum ada link "Lewati ke konten" untuk pengguna keyboard dan pembaca layar. Selebihnya sudah baik: `aria-expanded` di tombol menu, semua `<img>` punya `alt`, outline fokus bawaan browser tidak dimatikan (kecuali kolom form, diganti bayangan emas). | Usulan: skip link yang hanya muncul saat difokus (tidak mengubah tampilan biasa). | P2 | grep 12 Des 2026 | Usulan |

## 5. Peta before/after (perubahan di branch `storytelling-engine-v1`)
| Lokasi | Sebelum | Sesudah | Prinsip |
|---|---|---|---|
| Beranda, label hero | Cerita Rihlah | Setiap Rindu Punya Jalan Pulang | Brand (tagline tetap tampil) |
| Beranda, H1 | Setiap Rindu Punya Jalan Pulang | Perjalanan ke Tanah Suci dimulai jauh sebelum berangkat. | STOP |
| Beranda, lead hero | Ini catatan perjalanan umroh kami: dari rindu, memutuskan berangkat, sampai berdiri di depan Masjid Nabawi. Kalau kamu lagi di fase "pengen tapi belum tahu mulai dari mana", mampir dulu. | Lihat file. Isi: cerita umroh kami sendiri + panduan per tahap, dari niat sampai setelah pulang. | STAY |
| Beranda, CTA hero | Mulai Celengan Rindu (lynk.id) · Baca ceritanya | Mulai persiapan (`#jalur`) · Baca cerita kami (`#cerita`) | STOP, FINISH |
| Beranda, seksi baru `#jalur` | (tidak ada) | "Kamu sedang di tahap mana?": niat dan menabung, persiapan, keberangkatan, ibadah, pulang, plus kartu WhatsApp. 16 link ke halaman yang sudah ada. | FEEL, FINISH, SEND |
| Beranda, lead seksi cerita | Ditulis pelan-pelan, satu cerita tiap minggu. Ikuti juga versi videonya di Instagram | Diterbitkan satu per satu begitu selesai. Foto dan video pendek di Instagram. | Trust |
| Beranda, kartu cerita 1 | Bagian 1 · Rindu (Segera tayang) | Cerita · Orang tua: link ke /cerita/umrohkan-orang-tua/ | STAY, FINISH |
| /cerita/, lead | ...satu cerita tiap minggu... | ...diterbitkan satu per satu begitu selesai ditulis. | Trust |
| /cerita/, blok baru | (tidak ada) | "Sudah bisa dibaca": cerita umrohkan orang tua + judul seri di atas kartu "Segera tayang" | STAY, FINISH |
| /cerita/umrohkan-orang-tua/ (di `main`, bukan branch) | `../badal-umroh/` (404) | `../../badal-umroh/` | Trust |

Tidak diubah: URL, `<title>`, meta description, canonical, JSON-LD, FAQ, CSS, JS, menu, footer, Bekal Pulang, halaman panduan.

## 6. Skor rubrik (penilaian Claude, perlu dinilai ulang oleh Deru)
Rubrik di `panduan/storytelling-engine.md` bagian 6. Target usulan 85, Trust minimal 14 dari 15.

| Halaman | Stop 15 | Stay 15 | Feel 15 | Finish 15 | Send 15 | Brand 10 | Trust 15 | Total |
|---|---|---|---|---|---|---|---|---|
| Beranda, sebelum | 10 | 11 | 10 | 7 | 8 | 9 | 12 | 67 |
| Beranda, sesudah | 12 | 13 | 12 | 13 | 9 | 9 | 14 | 82 |
| /cerita/, sebelum | 10 | 7 | 9 | 4 | 6 | 9 | 10 | 55 |
| /cerita/, sesudah | 10 | 11 | 10 | 10 | 7 | 9 | 14 | 71 |

Kenapa belum 85: Send butuh `og:image` dan bahan yang mudah dibagikan (A07). /cerita/ butuh cerita asli yang benar-benar tayang (A11). Keduanya butuh izin atau data Deru, jadi tidak dipaksakan.

## 7. Keterbatasan
- Skor rubrik bersifat penilaian satu pembaca (Claude). Pakai sebagai titik awal diskusi, bukan angka mutlak.
- Tidak ada data GA4/GSC/Instagram di repo. Dampak perubahan baru bisa dinilai setelah tayang dan dibandingkan dengan baseline bagian 3.
- Prinsip STOP-STAY-FEEL-FINISH-SEND (adaptasi artikel Tuan Le) diperlakukan sebagai hipotesis. Tidak ada jaminan viral, ranking, atau dikutip AI.
