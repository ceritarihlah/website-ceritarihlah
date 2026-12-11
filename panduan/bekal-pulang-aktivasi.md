# Bekal Pulang: status, penempatan, dan aturan

**Status: TAYANG sejak 8 Des 2026** (keputusan Deru: 7 poin Khazzanah & perjanjian
mitra sudah beres; S&K berlaku sejak tanggal rilis). Sumber: `brief-sesi-8des2026.pdf`.

- **Jadwal sesi (keputusan Deru 8 Des 2026):** sesi 1 setelah DP (booking) terverifikasi; sesi 2 & 3 setelah pelunasan terverifikasi, tidak perlu menunggu pulang umroh; semua sesi paling lambat 60 hari setelah tanggal kepulangan. Tertulis di hero, alur, tiket, FAQ, S&K /bekal-pulang/, blok sorotan (label "Setelah DP" / "Setelah pelunasan"), FAQ /umroh/, llms.txt.
- Halaman: `web/bekal-pulang/index.html` + `web/assets/css/bekal-pulang.css`
- Masuk `sitemap.xml` dan `llms.txt`.
- Pengecualian suara situs: halaman `/bekal-pulang/` boleh pakai nama & suara Deru
  ("saya"), cukup "Deru" tanpa nama lengkap, karena bonusnya dari Deru pribadi. Halaman lain menyebutnya
  "bonus pribadi dari pengelola Cerita Rihlah" tanpa nama, lalu menautkan ke sana.
- S&K poin 1 & 20 ditulis netral ("mitra Cerita Rihlah"), karena yang terdaftar
  sebagai mitra di Khazzanah belum dipastikan (Desi atau Deru). Sesuaikan kalau perlu.

## Penempatan yang sudah dipasang

| Halaman | Letak | Bentuk |
|---|---|---|
| `/umroh/` | hero (di bawah tombol) | ajakan "Bonus untuk jamaah…: Bekal Pulang →" |
| `/umroh/` | setelah seksi `#paket` | blok sorotan hijau `.bp-sorot` |
| Beranda | setelah seksi `#umroh` | blok sorotan hijau `.bp-sorot` |
| `/biaya-umroh/`, `/umroh-pertama-kali/`, `/umroh-ramadhan/`, `/cek-travel-umroh-resmi/`, `/syarat-umroh/`, `/perlengkapan-umroh/`, `/perjalanan-umroh-dari-indonesia/`, `/umroh-rombongan/`, `/cuti-umroh-karyawan/`, `/umroh-bawa-anak/`, `/waktu-terbaik-umroh/`, `/umroh-plus/`, `/kereta-cepat-makkah-madinah/`, `/tentang/` | sebelum seksi CTA hijau terakhir | blok sorotan hijau `.bp-sorot` (judul beda per halaman) |
| `/umroh/` | tiap kartu paket, di bawah harga | link "+ Bonus Bekal Pulang" |
| `/umroh/` | FAQ + JSON-LD | "Ada bonus kalau daftar umroh lewat Cerita Rihlah?" |
| `/biaya-umroh/` | tabel harga paket | baris "Bonus kalau daftar lewat kami" |
| Beranda | seksi `#umroh`, daftar centang | "Daftar lewat kami dapat bonus Bekal Pulang…" |
| `/disclosure/` | bagian 2 (penghasilan) | poin "Bonus Bekal Pulang" + layanan berbayar terpisah tidak wajib |
| `/privasi/` | bagian 2, 3, 4 | foto kwitansi via WA, kerahasiaan isi sesi, Zoom/Google Meet |
| Semua halaman | footer "Jelajahi", setelah "Umroh" | link "Bekal Pulang" |

**Sengaja tidak** dipasang di menu atas, `/celengan-rindu/`, dan kalkulator, cara menabung, nabung-atau-cicilan, serta halaman ibadah (manasik, doa, ziarah, cerita duka)
(Celengan = yang belum siap; Bekal Pulang = yang sudah memutuskan berangkat).

Kalau kartu paket baru dibuat (setelah 9 Jan 2027), tambahkan lagi link
`+ Bonus Bekal Pulang` di bawah `paket__harga` tiap kartu, dan baris bonus di tabel `/biaya-umroh/`.

## Kalau Bekal Pulang dihentikan / diubah

Ubah atau hapus di semua tempat pada tabel di atas, plus `sitemap.xml`, `llms.txt`,
dan FAQ JSON-LD `/umroh/` (teks harus tetap sama persis dengan yang tampil).
Kalau syarat berubah: ubah S&K di `/bekal-pulang/`, ganti "Berlaku sejak", dan
sesuaikan FAQ di sana (JSON-LD juga).

## Di luar situs

- WA Business: quick reply `/bekalpulang` berisi ringkasan + link
  https://ceritarihlah.com/bekal-pulang/ . Keyword DM "BEKAL PULANG" dijawab dengan link yang sama.
- IG: highlight "Bekal Pulang" (carousel brief 4a), PS di caption lain (brief 4d).
- Timing (brief 4e): PS mulai pertengahan Des 2026; carousel 1x pertengahan Jan 2027
  (jangan barengan launch Celengan Rindu 4 Jan 2027); ulang Mar-Apr 2027 (THR).
- Link UTM: lihat `panduan/link-utm-sosmed.md` (campaign `bekal-pulang`).
- GA4: klik WA di halaman `/bekal-pulang/` (event `klik_whatsapp`, page path
  `/bekal-pulang/`) = lead Bekal Pulang.

## Prinsip etis (halaman & konten)

- Jangan dorong orang yang keuangannya berat; arahkan ke kalkulator / Celengan Rindu.
- Bonus bukan alasan utama umroh; hook tetap rindu & ibadah.
- Tanpa urgensi palsu (tidak ada angka kuota; "by appointment" saja).
- Hindari "perencana keuangan" / "financial planner", saham, kripto, investasi tertentu.
- Nama bengkel Deru disamarkan; nama klien tidak ditulis di Cerita Rihlah.
- Layanan berbayar (OMB) tidak ditawarkan di dalam sesi kecuali jamaah bertanya duluan.

## Blok sorotan (`.bp-sorot`)

Markup lengkap ada di salah satu halaman (cari `SOROT BEKAL PULANG`), CSS di akhir
`assets/css/style.css`. Untuk halaman baru yang "siap berangkat": salin blok itu,
ganti prefix link (`../`) dan judul `<h2>` (pakai `<em>Bekal Pulang</em>`), taruh
sebelum seksi CTA hijau terakhir.
