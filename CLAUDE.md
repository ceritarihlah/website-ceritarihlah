# Project: Cerita Rihlah (ceritarihlah.com)

File ini sengaja ringkas (hemat token). Detail lengkap, riwayat upload/indexing, dan catatan per halaman ada di `catatan-riwayat.md`: baca bagian yang perlu saja (pakai grep), jangan dibaca utuh. Konteks brand & campaign: `HANDOFF-konteks-project.md`.

## Pakai skill sesuai task (jangan semua)
- Artikel/caption/naskah sosmed: `storytelling-konten-brand` + `bahasa-indonesia-plain`. `humanizer` hanya kalau diminta.
- Halaman baru situs: `halaman-baru` (+ `bahasa-indonesia-plain` saat menulis copy).
- Upload/tayang: `upload-situs`. Indexing Google: `request-indexing`.
- Gali cerita asli Deru/Desi atau reader test: `doc-coauthoring`.
- Tanya-jawab, edit kecil, cek status: tanpa skill.

## Suara & standar konten (WAJIB)
- Suara situs = "kami" sebagai institusi Cerita Rihlah. Jangan sebut nama Deru/Desi di halaman informasi, tentang, privasi, disclosure, llms.txt. Byline "Oleh Cerita Rihlah"; JSON-LD author = Organization. Nama hanya di halaman cerita (POV "Cerita Desi"/"Cerita Deru"/"Cerita kami berdua"). Pengecualian: /bekal-pulang/ cukup "Deru" + "saya".
- Status di perjanjian = "mitra"/"mitra referral", jangan "agen". Jangan pakai "gw" di konten. Pesan WA otomatis (data-wa) pakai "saya", semi formal.
- Standar editorial (11 Des 2026): semua konten Indonesia pakai `bahasa-indonesia-plain` + review akhir RASA, EYD/KBBI. Aturan & konflik: `panduan/standar-editorial-bahasa.md`. Laporan ke Deru menyertakan catatan RASA singkat.
- Storytelling Engine v1.0: halaman cerita, copy beranda, sosmed, Bekal Pulang dicek STOP-STAY-FEEL-FINISH-SEND + rubrik 100 (rilis ≥85, Trust ≥14/15): `panduan/storytelling-engine.md`.
- Konten yang sudah tayang TIDAK diubah tanpa instruksi Deru. Jangan hapus FAQ, istilah teknis, konten terindeks, aset SEO karena alasan gaya.
- Khazzanah = mitra, wajib disclosure komisi. Kalimat pembayaran: "Pembayaran langsung ke rekening resmi PT yang menyelenggarakan paketmu, bukan ke kami." Nama dua PT (Khazzanah Al-Anshary & Medina Global Anshary) hanya di /umroh/ dan /disclosure/.
- Jangan pernah mengarang cerita, testimoni, angka, atau klaim. Bagian fikih ditandai REVIEW USTAZ.

## Brand
- Tagline: "Setiap Rindu Punya Jalan Pulang". Warna: Hijau Rihlah #1F4D3A, Emas Fajar #C9A35B, Krem Pasir #F6EFE2. Font: Fraunces SemiBold (judul), DM Sans (teks). Visual sosmed pakai brand kit ini, bukan palet di skill `storytelling-konten-brand`.

## Teknis situs
- HTML + CSS + sedikit JS, tanpa database. Kode di `web/`. Node.js & Python tidak terpasang.
- Preview: `powershell -ExecutionPolicy Bypass -File .\preview.ps1` → http://localhost:8080.
- Cek sebelum ZIP (wajib LULUS): `cek-situs.ps1`.
- Pola halaman: jawaban-dulu, tabel, FAQ + JSON-LD (harus sama persis dengan teks), sumber, CTA ganda; sambungkan ke /umroh/, /panduan/ (wajib, per tahap), sitemap.xml, llms.txt. Tag GA4 G-V214B8WJC1 di semua halaman.
- Sorotan Bekal Pulang (`.bp-sorot`): JANGAN dipasang di halaman nabung (celengan-rindu, kalkulator, cara menabung, nabung-atau-cicilan) dan ibadah (manasik, doa, ziarah, badal, umroh wanita, cerita duka). Kartu paket baru wajib link "+ Bonus Bekal Pulang".
- Naikkan `?v=` di link CSS/JS tiap style.css/main.js berubah (cache server 30 hari).
- Git: github.com/ceritarihlah/website-ceritarihlah (private), branch `main`. Commit pakai `git commit -F file`. Upload SELALU dari `main`.
- Celengan Rindu: lynk.id saja (https://lynk.id/ceritarihlah/wz2d8g0gxer2, Rp25.000, voucher RINDU100 untuk 100 pertama). Form MailerLite DIBATALKAN, jangan dijanjikan. Launch 4 Jan 2027.

## Server (hati-hati)
- DomaiNesia, docroot `/home/nuunnaco/ceritarihlah.com`. Akun dipakai banyak domain lain: JANGAN sentuh folder lain.
- Upload: `siapkan-upload.ps1 -Mode produksi -Paksa` (jangan -Noindex). Upload butuh izin eksplisit Deru. Login cPanel lewat SSO my.domainesia.com, password tidak diisi Claude.
- JANGAN hapus: `web/google601355fd825c13a7.html`, `web/BingSiteAuth.xml`, `web/b9340d803c0441a993b8702b3b16967b.txt` (IndexNow), `.well-known`.
- Server sering putus-sambung: ulangi cek 2-4x sebelum menyimpulkan gagal.
- Setelah upload: `kirim-indexnow.ps1`. Kuota request indexing Google ±8-11 URL per 24 jam bergulir.

## Status terkini (28 Des 2026)
- SIAP ZIP, BELUM TAYANG (1 Jan 2027): /tersesat-di-masjidil-haram/ + link dari umroh-lansia, bawa-anak, pertama-kali, panduan (sitemap 96). Menunggu "gas". Riset: `riset/keyword-tersesat-2027-01-01.md`.
- TAYANG 1 Jan 2027 ("gas", ZIP 20270101-1739, 133 file, IndexNow 200 untuk 5 URL): /umroh-syawal/. ANTREAN GOOGLE: /hukum-umroh/, /umroh-syawal/ (coba 2 Jan). Cek ke Khazzanah: klaim berangkat 11-21 Maret di /waktu-terbaik-umroh/.
- TAYANG 1 Jan 2027 ("gas", ZIP 20270101-1723, 132 file, IndexNow 200 untuk 5 URL): /hukum-umroh/. PERLU REVIEW USTAZ. ANTREAN GOOGLE: /hukum-umroh/ (1 Jan "Quota Exceeded", sitemap dikirim ulang; coba lagi 2 Jan).
- TAYANG 1 Jan 2027 ("gas", ZIP 20270101-1714, 131 file, IndexNow 200 untuk 5 URL): /pahala-sholat-di-masjidil-haram/. PERLU REVIEW USTAZ. Google sudah di-request 1 Jan, sitemap dikirim ulang (93). ANTREAN GOOGLE KOSONG.
- TAYANG 1 Jan 2027 ("gas", ZIP 20270101-1657, 130 file, IndexNow 200 untuk 5 URL): /tempat-mustajab-berdoa/. PERLU REVIEW USTAZ. Google sudah di-request 1 Jan, sitemap dikirim ulang. ANTREAN GOOGLE KOSONG. Hidden Wonders di `staging/hidden-wonders/` HOLD; saat rilis, buat ulang staging dari `web/` terbaru.
- TAYANG 1 Jan ke-3 ("gas", ZIP 20270101-1624): link internal ke internet/miqat/oleh-oleh + judul/meta baru kalkulator. Audit: `riset/audit-seo-geo-aeo-2027-01-01.md`; bandingkan kalkulator ~15 Jan. Google 1 Jan: request 4 URL (kalkulator, internet, miqat, oleh-oleh) berhasil, sitemap dikirim ulang (91). ANTREAN KOSONG.
- TAYANG 1 Jan 2027 ke-2 ("gas", ZIP 20270101-1458): tombol emas beranda -> Celengan Rindu (masa launch), perbaikan kalimat denda /larangan-ihram-umroh/. Daftar review ustaz 38 poin: `panduan/daftar-review-ustaz-2027-01-01.docx` (belum dikirim).
- TAYANG 1 Jan 2027 ("gas", ZIP 20270101-1429, 129 file, sitemap 91 URL, IndexNow 200 untuk 4 URL): /boleh-dipakai-saat-ihram/. Google sudah di-request 1 Jan, sitemap dikirim ulang. ANTREAN GOOGLE KOSONG. PERLU REVIEW USTAZ. Riset: `riset/keyword-boleh-dipakai-saat-ihram-2027-01-01.md`.
- TAYANG 29 Des ("gas upload", ZIP 20261229-2233, 128 file, sitemap 90 URL, IndexNow 200 untuk 4 URL): /gunting-tahalul/ (1 tautan Shopee, belum afiliasi). Google sudah di-request 29 Des, sitemap dikirim ulang (90). ANTREAN GOOGLE KOSONG. PERLU REVIEW USTAZ.
- TAYANG 29 Des ("gas upload", ZIP 20261229-2226, 127 file, sitemap 89 URL, IndexNow 200 untuk 3 URL): /payung-umroh/ (3 tautan Shopee, belum afiliasi). Google sudah di-request 29 Des, sitemap dikirim ulang. ANTREAN GOOGLE KOSONG. PERLU REVIEW USTAZ.
- TAYANG 29 Des ("gas upload", ZIP 20261229-2214, 126 file, sitemap 88 URL, IndexNow 200 untuk 4 URL): /sandal-umroh/, belum ada tautan Shopee. Google sudah di-request 29 Des, sitemap dikirim ulang. ANTREAN GOOGLE KOSONG. PERLU REVIEW USTAZ.
- TAYANG 29 Des ("gas upload", ZIP 20261229-2205, 125 file, sitemap 87 URL, IndexNow 200 untuk 4 URL): /boleh-bawa-saat-umroh/. Google sudah di-request 29 Des, sitemap dikirim ulang (87). ANTREAN GOOGLE KOSONG. Bea cukai, vape, power bank: cek ulang tiap musim. Riset: `riset/keyword-turunan-barang-umroh-2026-12-29.md`.
- TAYANG 29 Des (Deru: "gapapa upload aja"; ZIP 20261229-2144, 124 file, sitemap 86 URL): /barang-bawaan-umroh/. Tautan Shopee masih tautan produk biasa; Deru mencicil tautan afiliasi + 12 barang kosong di spreadsheet, lalu diperbarui. PERLU REVIEW USTAZ. Google sudah di-request 29 Des; sitemap dikirim ulang. ANTREAN GOOGLE KOSONG.
- GOOGLE 29 Des ("lanjut indexing"): request berhasil /umroh/, /bacaan-talbiyah/, /sholat-jenazah-masjidil-haram/; 11 URL lain sudah terindeks sendiri. ANTREAN KOSONG (abaikan "ANTREAN GOOGLE" di baris lama).
- TAYANG 29 Des ("gas upload", ZIP 20261229-2126, IndexNow /umroh/): kartu paket 2027 di /umroh/, persis flyer. Deru: halaman lain yang menyebut harga lama JANGAN disamakan. ANTREAN GOOGLE: /umroh/. Data: `riset/database-paket-umroh-2027.md`.
- TAYANG 29 Des ("gas", ZIP 20261229-2109, 123 file, sitemap 85 URL, IndexNow 200 untuk 5 URL): /bacaan-talbiyah/. PERLU REVIEW USTAZ. ANTREAN GOOGLE: /bacaan-talbiyah/. Riset: `riset/keyword-bacaan-talbiyah-2026-12-29.md`.
- TAYANG 28 Des ("gas, upload", ZIP 20261228-1740, 122 file, sitemap 84 URL, IndexNow 200 untuk 3 URL): /maqam-ibrahim/. PERLU REVIEW USTAZ. ANTREAN GOOGLE: /maqam-ibrahim/. Riset: `riset/keyword-maqam-ibrahim-2026-12-28.md`.
- TAYANG 28 Des ("gas, upload", ZIP 20261228-1733, 121 file, sitemap 83 URL, IndexNow 200 untuk 3 URL): /beda-waktu-arab-saudi/. ANTREAN GOOGLE: /beda-waktu-arab-saudi/. Riset: `riset/keyword-beda-waktu-2026-12-28.md`.
- TAYANG 28 Des ("gas, upload", ZIP 20261228-1722, 120 file, sitemap 82 URL, IndexNow 200 untuk 3 URL): /hajar-aswad/. PERLU REVIEW USTAZ. ANTREAN GOOGLE: /hajar-aswad/. Riset: `riset/keyword-hajar-aswad-2026-12-28.md`.
- TAYANG 28 Des ("gas, upload", ZIP 20261228-1712, 119 file, sitemap 81 URL, IndexNow 200 untuk 3 URL): /masjid-qiblatain/. PERLU REVIEW USTAZ. ANTREAN GOOGLE: /masjid-qiblatain/. Riset: `riset/keyword-masjid-qiblatain-2026-12-28.md`.
- TAYANG 28 Des ("gas, upload", ZIP 20261228-1707, 118 file, sitemap 80 URL, IndexNow 200 untuk 3 URL): /jabal-tsur/. PERLU REVIEW USTAZ. ANTREAN GOOGLE: /jabal-tsur/. Riset: `riset/keyword-jabal-tsur-2026-12-28.md`.
- TAYANG 28 Des ("gas, upload", ZIP 20261228-1700, 117 file, sitemap 79 URL, IndexNow 200 untuk 3 URL): /pemakaman-baqi/. PERLU REVIEW USTAZ. ANTREAN GOOGLE: /pemakaman-baqi/. Riset: `riset/keyword-pemakaman-baqi-2026-12-28.md`.
- TAYANG 28 Des ("gas, upload", ZIP 20261228-1652, 116 file, sitemap 78 URL, IndexNow 200 untuk 3 URL): /gua-hira/. PERLU REVIEW USTAZ. ANTREAN GOOGLE: /gua-hira/. Riset: `riset/keyword-gua-hira-2026-12-28.md`.
- TAYANG 28 Des ("gas, upload", ZIP 20261228-1644, 115 file, sitemap 77 URL, IndexNow 200 untuk 3 URL): /jabal-rahmah/. PERLU REVIEW USTAZ. ANTREAN GOOGLE: /jabal-rahmah/. Riset: `riset/keyword-jabal-rahmah-2026-12-28.md`.
- TAYANG 28 Des ("gas, upload", ZIP 20261228-1637, 114 file, sitemap 76 URL, IndexNow 200 untuk 3 URL): /hijr-ismail/. PERLU REVIEW USTAZ. ANTREAN GOOGLE: /hijr-ismail/. Riset: `riset/keyword-hijr-ismail-2026-12-28.md`.
- TAYANG 28 Des ("gas, upload", ZIP 20261228-1620, 113 file, sitemap 75 URL, IndexNow 200 untuk 4 URL): /sholat-arbain/. Deru (28 Des): tayang tanpa review ustaz, tidak perlu diantrekan. ANTREAN GOOGLE: /sholat-arbain/, /sholat-jenazah-masjidil-haram/, /dam-umroh/ (28 Des "Quota Exceeded", 0 request berhasil; sitemap dikirim ulang; coba lagi 29 Des). Riset: `riset/keyword-sholat-arbain-2026-12-28.md`.
- TAYANG 27 Des ("gas, upload", ZIP 20261227-2126, 112 file, sitemap 74 URL, IndexNow 200 untuk 4 URL): /dam-umroh/. PERLU REVIEW USTAZ. ANTREAN GOOGLE: /sholat-jenazah-masjidil-haram/, /dam-umroh/. Riset: `riset/keyword-dam-umroh-2026-12-27.md`.
- TAYANG 27 Des ("gas, upload", ZIP 20261227-2114): teks Arab doa diperbesar, style.css?v=2026122701.
- TAYANG 27 Des ("gas, upload", ZIP 20261227-2105, 111 file, sitemap 73 URL, IndexNow 200 untuk 4 URL): /sholat-jenazah-masjidil-haram/. PERLU REVIEW USTAZ. ANTREAN GOOGLE: halaman ini (27 Des "Quota Exceeded", sitemap dikirim ulang; coba lagi 28 Des malam). Riset: `riset/keyword-sholat-jenazah-2026-12-27.md`.
- TAYANG 27 Des (ZIP 20261227-2056, commit 60b54c4): perbaikan alat (status kesehatan tidak lagi tersimpan; tombol WA melayang disembunyikan di 3 halaman alat sampai 920 px). PENDING: review sumber kesehatan/regulasi (tinjau sebelum 22 Jan 2027), uji HP asli.
- TAYANG 24 Des ("gas", ZIP 20261224-1143, 110 file, sitemap 72 URL, IndexNow 200 untuk 3 URL): /umroh-hamil/. Angka Garuda/Saudia ditandai "simulasi" (keputusan Deru). PERLU REVIEW USTAZ. ANTREAN GOOGLE: /umroh-hamil/. Riset: `riset/keyword-umroh-hamil-2026-12-24.md`.
- GOOGLE 24 Des ("lanjut indexing"): 16 URL di-request (tiga alat baru, agen-umroh-khazzanah, dp-umroh, quad-triple-double, hotel, perjanjian, koper, miqat, hadiah-umroh, oleh-oleh, tawaf-umroh, raudhah, pakaian-ihram, obat), tanpa "Quota Exceeded"; sisanya sudah terindeks sendiri; sitemap dikirim ulang. ANTREAN KOSONG. Pantau /internet-umroh/: "Crawled - currently not indexed".
- TAYANG 24 Des ("gass", ZIP 20261224-1041, 109 file, sitemap 71 URL, IndexNow 200 untuk 6 URL): tiga alat baru /rencana-umroh/, /biaya-nyata-umroh/, /sebelum-transfer-umroh/ (CR-DUC-001 P0). PENDING: cek sumber Nusuk/Kemenkes/SATUSEHAT/PPIU, uji HP asli. Berikutnya: keyword "umroh hamil".
- TAYANG 23 Des ("gass", ZIP 20261223-1628, 98 file, sitemap 68 URL, IndexNow 200 untuk 3 URL): /hotel-umroh/.
- TAYANG 23 Des ("gas", ZIP 20261223-1622, 97 file, sitemap 67 URL, IndexNow 200 untuk 3 URL): /umroh-quad-triple-double/. Harganya ikut diganti saat kartu paket /umroh/ diganti.
- TAYANG 23 Des ("gass", ZIP 20261223-1616, 96 file, sitemap 66 URL, IndexNow 200 untuk 7 URL): /hadiah-umroh-orang-tua/, /perjanjian-umroh/, /ucapan-selamat-umroh/. Daftar review ustaz (belum dikirim/dijawab): panduan/daftar-review-ustaz-2026-12-23.md.
- TAYANG 23 Des (Deru: "sampai 10 baru upload", ZIP 20261223-1602, 93 file, sitemap 63 URL, IndexNow 200 untuk 18 URL): pakaian-ihram, tahallul-umroh, tawaf-wada-umroh, raudhah, sai-umroh, sewa-kursi-roda-mekkah, tawaf-umroh, masjid-quba, obat-umroh, jabal-uhud. PERLU REVIEW USTAZ: semua kecuali kursi roda dan obat.
- TAYANG 23 Des ("gasss", ZIP 20261223-1535, sitemap 53 URL, IndexNow 200 untuk 5 URL): /agen-umroh-khazzanah/ + /dp-umroh/. Tanyakan ke Khazzanah apakah khazzanahtour.co.id resmi. Riset: `riset/keyword-keagenan-2026-12-23.md`, `riset/keyword-dp-umroh-2026-12-23.md`.
- TAYANG 23 Des ("gas", ZIP 20261223-1518, 81 file, sitemap 51 URL, IndexNow 200 untuk 3 URL): /khazzanah-tour/. Riset: `riset/keyword-khazzanah-tour-2026-12-23.md`; halaman kota menunggu daftar cabang resmi dari Khazzanah, izin pakai nama perlu ditanyakan.
- TAYANG 23 Des ("gas", ZIP 20261223-1505, 80 file, sitemap 50 URL, IndexNow 200 untuk 4 URL): /koper-umroh/. Riset: `riset/keyword-koper-umroh-2026-12-23.md`; cek ulang bagasi tiap awal musim.
- TAYANG 23 Des ("gas", ZIP 20261223-1457, 79 file, sitemap 49 URL, IndexNow 200 untuk 4 URL): /larangan-ihram-umroh/ (PERLU REVIEW USTAZ). Menunggu keputusan Deru: kalimat sabun wangi di /manasik-umroh/ (ulama beda pendapat).
- TAYANG 23 Des ("gas", ZIP 20261223-1452, 78 file, sitemap 48 URL, IndexNow 200 untuk 48 URL): /walimatul-safar-umroh/ (PERLU REVIEW USTAZ) + perbaikan audit (`riset/audit-seo-geo-aeo-2026-12-23.md`): link ke 5 halaman belum terindeks, twitter:card.
- TAYANG 23 Des ("start" lalu "gas", ZIP 20261223-1426, 77 file): halaman baru /oleh-oleh-umroh/ (commit 405af88), sitemap 47 URL, IndexNow 200 untuk 5 URL. PERLU REVIEW USTAZ (seksi hukum oleh-oleh). Riset: `riset/keyword-oleh-oleh-umroh-2026-12-23.md`.
- TAYANG 21 Des ~16.2x ("lanjut keyword berikutnya" lalu "gas", ZIP 20261221-1605, 76 file): halaman baru /miqat-umroh/ (commit 4f98216): lima miqat makani, miqat jemaah Indonesia (Bir Ali, pesawat, Jeddah), perbedaan pendapat Jeddah (MUI vs Lajnah Daimah vs Munas NU 2023), miqat dari Makkah (Tan'im), dam. Sumber NU Online + IslamQA; jarak km sengaja TIDAK ditulis. PERLU REVIEW USTAZ. Link masuk dari /manasik-umroh/, /perjalanan-umroh-dari-indonesia/, /kereta-cepat-makkah-madinah/, kartu /panduan/ Tahap 4; sitemap lokal 46 URL. IndexNow 200 untuk 5 URL; Riset: `riset/keyword-miqat-umroh-2026-12-21.md`.
- TAYANG 21 Des ~16.1x ("start" lalu "gass", ZIP 20261221-1550, 75 file): halaman baru /umroh-mabrur/ (commit e76d2f5): arti mabrur, mabrurah vs mabruroh, tanda, doa; sumber NU Online + KBBI. Janji surga hanya untuk HAJI mabrur. PERLU REVIEW USTAZ: penjelasan tata bahasa Arab (bukan kutipan NU) dan waktu doa umrah. Link masuk dari /manasik-umroh/, /doa-umroh/, kartu /panduan/ Tahap 4; sitemap lokal 45 URL. IndexNow 200 untuk 4 URL; Google sudah di-request 21 Des (lihat bawah). Riset: `riset/keyword-umroh-mabrur-2026-12-21.md`.
- Situs live & terindeks, sitemap 47 URL (upload terakhir 23 Des: /oleh-oleh-umroh/; sebelumnya 21 Des ~16.2x: /miqat-umroh/; sebelumnya 21 Des ~16.1x: /umroh-mabrur/; sebelumnya 19 Des 11.2x: /asuransi-umroh/, ZIP 20261219-1112; sebelumnya 10.59: /air-zamzam-umroh/ + /internet-umroh/). /asuransi-umroh/: dasar hukum Permenhaj 4/2025 diekstrak sendiri dari PDF, angka manfaat dari SATU polis standar tanpa penerbit/tahun: `riset/keyword-asuransi-umroh-2026-12-19.md`). /air-zamzam-umroh/: aturan umroh bertanggal 2022-2023, Madinah belum ada sumber (`riset/keyword-air-zamzam-umroh-2026-12-13.md`). /internet-umroh/: HARGA Telkomsel/XL berubah tiap musim, cek ulang tiap awal musim; IM3 belum terbaca (`riset/keyword-internet-umroh-2026-12-19.md`).
- Seksi Kompetisi Nusuk di /nusuk-umroh/ wajib dicek ulang/dihapus setelah programnya selesai.
- Google 13 Des 19.50: 6 URL di-request (visa, paspor, vaksin, uang saku, nusuk, syarat); /panduan/ sudah terindeks (tidak di-request); sitemap dikirim ulang (terbaca 39). Google 19 Des: SUDAH request /air-zamzam-umroh/ dan /internet-umroh/; request ke-3 kena "Quota Exceeded"; sitemap dikirim ulang (terbaca 43). GOOGLE 21 Des (Deru: "lanjut indexing"): SUDAH request /umroh-mabrur/ dan /cara-umroh-mandiri/ (keduanya "Indexing requested"); /asuransi-umroh/, /itinerary-umroh/, /umroh-mandiri-vs-travel/ sudah "URL is on Google" (terindeks sendiri, tidak di-request); sitemap dikirim ulang (terbaca 45).
- Umroh mandiri: Kemenhaj (23 Jul 2026) menyatakan program BELUM dijalankan; jangan tulis cara/itinerary seolah sudah bisa. /cara-umroh-mandiri/ dibuat 13 Des (Deru setuju halaman terpisah).
- /itinerary-umroh/: contoh susunan kami (tab itinerary mitra kosong); menunggu itinerary tertulis Khazzanah (`riset/keyword-itinerary-umroh-2026-12-13.md`).
- Pilot sosmed 30 hari (mulai 14 Des): `panduan/pilot-konten-30-hari.md`, bahan di `konten/pilot/`. Deru yang memposting.
- Menunggu dari Deru: screenshot Satu Haji kedua PT, harga anak/bayi, paket Ramadhan 2027 + jadwal setelah 9 Jan 2027 (kartu paket harus diganti), cerita asli untuk seksi yang disembunyikan, logo final, review ustaz.

## Aturan update file ini
- Catatan progres/upload/indexing baru ditulis di `catatan-riwayat.md`, BUKAN di sini. Di sini cukup perbarui "Status terkini" (maks ±10 baris) dan aturan permanen.
