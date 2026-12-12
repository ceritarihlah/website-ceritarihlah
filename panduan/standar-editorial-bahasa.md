# Standar editorial bahasa Indonesia: Cerita Rihlah

Berlaku sejak 11 Desember 2026 untuk **semua konten berbahasa Indonesia** proyek ini: copy situs, judul dan teks pendukung,
UI copy dan microcopy, deskripsi produk dan layanan (paket, Celengan Rindu, Bekal Pulang), artikel dan konten edukasi,
caption, naskah Reels, copy carousel, komunikasi pemasaran, dan metadata SEO.

Dasarnya skill `bahasa-indonesia-plain` (karya Prasaja, `.claude/skills/bahasa-indonesia-plain/`, lihat `SUMBER.md`)
dengan **RASA sebagai review akhir yang wajib**. Dokumen ini menyesuaikan skill itu dengan keputusan proyek yang sudah ada.
Kalau bertabrakan, dokumen ini yang didahulukan.

## 1. Konten yang sudah tayang tidak diubah tanpa instruksi
- Standar ini dipakai untuk konten **baru**, dan untuk konten lama **hanya pada bagian yang Deru minta diubah**.
- Jangan merapikan halaman lain "sekalian" hanya karena gaya bahasanya berbeda dari standar ini.
- Temuan di konten lama dicatat dan diusulkan, tidak langsung diperbaiki.

## 2. Urutan kerja
1. **Fakta dan brief:** `CLAUDE.md`, `riset/`, product knowledge Khazzanah. Jangan mengarang angka, nama, atau pengalaman.
2. **Struktur dan mesin pencari:** skill `halaman-baru` (jawaban dulu, tabel, FAQ + JSON-LD, sumber, sitemap, llms.txt) untuk halaman situs.
   Untuk sosial media pakai `storytelling-konten-brand`, untuk positioning dan bio pakai `personal-branding-solopreneur`,
   dan untuk menggali cerita asli Deru/Desi pakai `doc-coauthoring`.
3. **Menulis dengan bahasa polos:** `bahasa-indonesia-plain` (pembaca paling penting di depan, satu ide per kalimat, kalimat aktif, kata sehari-hari, EYD, bahasa inklusif, angka yang mudah dicerna).
4. **Buang pola AI:** `humanizer`, plus daftar pola bahasa Indonesia di `halaman-baru` bagian "Gaya tulisan".
5. **Review akhir RASA (wajib):** lihat bagian 6. Teks belum boleh dianggap selesai sebelum lolos RASA.
6. **Cek aset:** bagian 4 tidak ada yang rusak (FAQ = JSON-LD, kata kunci utama, title/meta, link).

## 3. Urutan prioritas kalau aturan bertabrakan
1. Ketepatan fakta, hukum, dan fikih, serta kalimat disclosure. Makna tidak boleh bergeser demi gaya.
2. Aset SEO/AEO/GEO yang sudah tayang (bagian 4).
3. Suara brand di `CLAUDE.md`: "kami" sebagai institusi, "kamu" untuk pembaca, "mitra"/"mitra referral", nama Deru/Desi hanya di halaman cerita, tanpa "gw", pesan WA otomatis pakai "saya".
4. Keputusan gaya proyek (audit 9 Des 2026): tanpa em dash (—) dan en dash (–) di teks tampil, tanpa kontras "bukan X, tapi Y" yang tidak perlu, dan seterusnya.
5. `bahasa-indonesia-plain` dan EYD/KBBI.
6. Pola umum `humanizer`.

## 4. Aset yang dilindungi
Jangan dihapus atau diganti hanya karena alasan gaya:
- FAQ dan JSON-LD `FAQPage`. Teks FAQ di halaman harus sama persis dengan JSON-LD.
- Format "**Jawaban singkat:**" di paragraf pertama halaman informasi.
- URL, `<title>`, H1, meta description, dan kata kunci utama halaman yang sudah terindeks.
- Istilah teknis, fikih, dan hukum: PPIU, PIHK, SK, mutawif, tawaf, sa'i, tahallul, miqat, Pasal 87A/115/122, nama aplikasi Satu Haji.
- Tagline "Setiap Rindu Punya Jalan Pulang", nama produk (Celengan Rindu, Bekal Pulang), dan kalimat disclosure/legal.

## 5. Konflik `bahasa-indonesia-plain` dengan aturan proyek
| Aturan di skill | Keputusan proyek |
|---|---|
| "Jangan gunakan FAQ" | FAQ tetap dipakai (aset AEO + JSON-LD). Isinya ditulis dengan bahasa polos, dan tiap jawaban harus bisa berdiri sendiri. |
| Pakai tanda pisah (—) untuk jeda penjelasan | Tidak memakai — atau – di teks tampil. Ganti dengan koma, titik dua, kurung, atau kalimat baru. |
| Rentang angka pakai "hingga"/"sampai" | Setuju untuk teks baru: "9 sampai 12 hari", "10.00 sampai 11.30". Bentuk "9-12 hari" yang sudah tayang (judul, terindeks) tidak diubah tanpa instruksi. |
| Sentence case di semua judul | H2 ke bawah, tombol, label, caption tabel: sentence case. `<title>` dan H1 artikel mengikuti kaidah huruf kapital judul karangan EYD (kapital di tiap kata kecuali kata tugas seperti di, ke, dari, dan, yang, untuk), sama seperti halaman yang sudah ada. |
| Hindari huruf tebal untuk penekanan | Tebal hanya untuk: 1 sampai 3 fakta kunci di "Jawaban singkat", label butir yang membawa informasi, dan nama tombol di instruksi. Tidak untuk menekankan kata biasa. |
| Butir daftar diawali huruf kecil | Ikuti EYD: butir berupa kalimat utuh diawali huruf kapital dan diakhiri titik. Butir berupa frasa diawali huruf kecil tanpa titik. Dalam satu daftar, pilih satu jenis. |
| Jangan pakai "&" | Teks baru pakai "dan". Nama resmi dan komponen yang sudah tayang (misalnya blok Bekal Pulang) tidak diubah tanpa instruksi. |
| Placeholder "cth." | Tulis "contoh:" (skill sendiri melarang singkatan seperti "mis." dan "dll."). |
| Satu sapaan konsisten | Sudah sesuai: "kamu" untuk pembaca, "kami" untuk Cerita Rihlah. Pengecualian: "saya" di `/bekal-pulang/` dan di pesan WA otomatis. |
| Hindari urgensi palsu | Sesuai. Tenggat hanya ditulis kalau nyata dan ada sumbernya (misalnya batas pelunasan, tanggal Ramadan). |

## 6. Review akhir RASA
Jalankan berurutan setelah draf selesai:
1. **Ritmis:** baca keras-keras. Panjang kalimat bervariasi, tidak tersandung, tidak ada bunyi atau kata yang berulang canggung.
2. **Akurat:** tiap kata tepat makna. Tidak ada kata pengisi atau kualifikasi kabur ("berbagai", "cukup", "mungkin saja"). Angka, nama, tanggal, pasal, dan harga cocok dengan sumber.
3. **Sarat makna:** tiap baris membawa informasi atau alasan. CTA punya motivasi nyata. Hapus kalimat yang panjang tapi kosong.
4. **Alami:** terdengar seperti orang Indonesia berbicara, bukan terjemahan dari bahasa Inggris dan bukan template. Nada sesuai kanal (bagian 7).

Tambahan wajib untuk proyek ini:
- Ejaan dan tanda baca sesuai EYD (Rp tanpa spasi, ribuan pakai titik, desimal pakai koma, % tanpa spasi, tanggal "9 Januari 2027").
- Tidak ada keyword stuffing: kata kunci muncul di judul, jawaban singkat, dan subjudul yang relevan, lalu ditulis wajar di sisa teks.
- Tidak ada istilah bahasa Inggris yang punya padanan umum, kecuali istilah yang memang dipakai pembaca (tour leader, private, virtual account).

Saat melaporkan ke Deru, sertakan catatan RASA singkat: lulus atau tidak di tiap huruf, dan apa saja yang diubah.

## 7. Register per kanal
| Kanal | Register |
|---|---|
| Halaman informasi / SEO, artikel edukasi | Bahasa baku yang hangat. "Kamu" dan "kami". Kalimat fakta, hukum, dan fikih ditulis lugas tanpa bahasa cakapan. |
| Privasi, disclosure, syarat dan ketentuan | Baku penuh, lugas, tanpa bahasa cakapan. |
| CTA, tombol, microcopy | Kata kerja aktif, sentence case. Cakapan ringan yang sudah jadi suara brand boleh dipakai ("nggak ada paksaan daftar"). |
| Pesan WA otomatis (`data-wa`) | "Saya", semi formal (aturan `CLAUDE.md`). |
| Halaman cerita (POV Deru/Desi) | Suara pribadi, boleh cakapan. Kalimat asli Deru/Desi tidak diubah tanpa izin. |
| `/bekal-pulang/` | "Saya" (Deru), sesuai pengecualian di `CLAUDE.md`. |
| Caption, naskah Reels, copy carousel | Santai dan lisan, ritmis saat dibaca keras, tetap akurat. Tanpa "gw". |
| Metadata SEO | `<title>` sekitar 60 karakter dan meta description sekitar 155 karakter, kata kunci di depan, kalimat alami. |

## 8. Ejaan kata kunci vs bentuk baku KBBI
| Dipakai di situs | Bentuk baku KBBI | Keputusan |
|---|---|---|
| umroh | umrah | "Umroh" tetap di judul, meta, URL, dan teks pemasaran karena itu kata kunci pencarian dan suara brand. "Umrah" dipakai di konteks fikih, hukum, kutipan, dan nama resmi (Kementerian Haji dan Umrah, PPIU). |
| Ramadhan | Ramadan | "Ramadhan" tetap di judul dan URL yang sudah ada (kata kunci). Untuk teks baru di luar judul, pakai satu bentuk secara konsisten dalam satu halaman. |
| jamaah | jemaah | Teks baru pakai "jemaah". "Jamaah" di blok Bekal Pulang yang sudah tayang menunggu instruksi. |
| shalat | salat | Teks baru pakai "salat", kecuali kata kunci atau kutipan. |
| sa'i, tahallul | sai, tahalul | Ikuti bentuk yang sudah dipakai situs supaya seragam, sampai ada keputusan menyeragamkan. |

## 9. Integrasi dengan skill lain
| Skill | Status | Peran dalam standar ini |
|---|---|---|
| `bahasa-indonesia-plain` | Terpasang (proyek) | Dasar bahasa polos, EYD, inklusif, dan RASA. |
| `humanizer` | Terpasang (proyek) | Langkah 4: buang pola AI. |
| `halaman-baru` | Terpasang (proyek) | Langkah 2 untuk SEO/GEO/AEO halaman situs. |
| `doc-coauthoring` | Terpasang (proyek) | Menggali cerita asli. RASA dijalankan di tiap bagian sebelum reader test. |
| `upload-situs` | Terpasang (proyek) | Sebelum ZIP: konten baru sudah lewat RASA. |
| `storytelling-konten-brand` | Terpasang (tingkat akun, sinkron) | Langkah 2 untuk sosial media. Filenya tidak diubah. Standar ini berlaku lewat `CLAUDE.md`. |
| `personal-branding-solopreneur` | Terpasang (tingkat akun, sinkron) | Positioning dan bio Deru (paling dekat dengan peran "Founder"). Filenya tidak diubah. |
| SOP Storytelling Engine v1.0 (`panduan/storytelling-engine.md`, bukan skill) | Berlaku sejak 12 Des 2026 | Lensa cerita di langkah 2 (STOP-STAY-FEEL-FINISH-SEND, peta narasi, empat format konten) dan gerbang rilis setelah RASA (rubrik 100 poin). Posisinya di bawah prioritas 1 sampai 3 bagian 3. Visual sosmed memakai brand kit `CLAUDE.md`, bukan palet di skill `storytelling-konten-brand`. |
| `cek-situs.ps1` (skrip, bukan skill) | Sejak 12 Des 2026 | Langkah 6 untuk situs: cek otomatis FAQ = JSON-LD, H1, canonical, link internal, GANTI, sitemap. |
| Founder, Brand Guardian, B2B Copywriter, Technical Editor, skill SEO/GEO/AEO khusus | **Belum terpasang** (dicek 11 Des 2026) | Kalau nanti dipasang: Brand Guardian dan Founder masuk langkah 1 sampai 2 (di bawah prioritas 3), B2B Copywriter masuk langkah 2 untuk Bekal Pulang, Technical Editor dan skill SEO/GEO/AEO masuk langkah 2 dan 6. Hasil akhirnya tetap lewat langkah 3 sampai 5 di sini. |
