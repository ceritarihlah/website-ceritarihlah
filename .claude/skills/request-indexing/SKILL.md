---
name: request-indexing
description: Pakai saat minta Google mengindeks (ulang) halaman ceritarihlah.com lewat Google Search Console (URL Inspection → Request Indexing), misalnya "lanjut indexing", "request indexing", "re-request", atau setelah upload halaman baru/berubah.
---

# Request indexing di Google Search Console

## Kapan dipakai
- Setelah halaman baru tayang, atau isi halaman lama berubah dan sudah di-upload.
- Saat ada ANTREAN SISA di `CLAUDE.md` (bagian "Status tayang", catatan Google Search Console).

## Sebelum mulai
1. Baca antrean di `CLAUDE.md`. Urutan prioritas: halaman baru → halaman jualan (`/umroh/`, `/bekal-pulang/`, `/biaya-umroh/`) → sisanya.
2. Kuota Google sekitar **10-11 request per 24 jam bergulir** (request kemarin malam ikut terhitung). 11 Des 2026: 11 berhasil, request ke-12 muncul "Quota Exceeded". 12 Des 01.30 (kurang dari 24 jam setelah 11 request itu) hanya 1 yang berhasil: jendelanya memang 24 jam bergulir, jadi jadwalkan request sesudah jam yang sama hari sebelumnya. Jangan kirim lebih dari sisa kuota. 12 Des 21.57: kena "Quota Exceeded" padahal baru 8 request berhasil dalam 24 jam terakhir. Anggap sisa kuota tidak pasti: kerjakan URL paling penting dulu, dan kalau langsung kena kuota, kirim ulang sitemap (tidak memakai kuota) lalu jadwalkan ulang setelah jam request terbanyak kemarin lewat 24 jam.
3. Kalau hasil inspect cepat (±10 detik), satu URL bisa dikerjakan dalam satu `browser_batch`: dismiss dialog sebelumnya → klik kotak inspect → ketik URL → Enter → tunggu 10 detik → `zoom` kartu (cek URL benar) → klik REQUEST INDEXING (posisinya sama untuk "on Google" dan "not on Google") → tunggu 30 detik → screenshot.

## Langkah (Claude in Chrome)
1. Baca skill `chrome-browser`, lalu `tabs_context_mcp` (createIfEmpty) dan pakai tab baru.
2. Buka `https://search.google.com/search-console?resource_id=https%3A%2F%2Fceritarihlah.com%2F`
   (link langsung `/search-console/inspect?...` hasilnya 404). Akun Google Deru sudah login.
3. Untuk tiap URL:
   1. Klik kotak "Inspect any URL" di atas → ketik URL lengkap (`https://ceritarihlah.com/.../`) → Enter → tunggu ±8 detik.
   2. Screenshot: pastikan alamat di atas kartu = URL yang dimaksud.
      Kalau kartunya "URL is on Google": buka "Page indexing" lalu lihat "Last crawl". Kalau tanggalnya SESUDAH perubahan penting terakhir di halaman itu, jangan request (hemat kuota); catat saja "sudah terindeks". Halaman baru juga sering terindeks sendiri dalam hitungan jam lewat sitemap dan link internal (contoh: /cuti-umroh-karyawan/, 11 Des 2026), jadi selalu inspect dulu.
   3. Klik **REQUEST INDEXING** (kanan bawah kartu "URL is on Google"; posisinya bisa beda kalau statusnya "URL is not on Google").
   4. Tunggu ±20 detik (Google tes URL live dulu) → screenshot.
   5. "Indexing requested" = berhasil → klik **Dismiss** → URL berikutnya.
4. Kalau halaman baru masih "URL is unknown to Google" dan bagian Discovery menulis "No referring sitemaps detected": buka menu **Sitemaps** (`/search-console/sitemaps?resource_id=...`), lihat "Last read" dan "Discovered pages". Kalau dibaca sebelum halaman baru tayang, kirim ulang `sitemap.xml` (ketik di kotak "Add a new sitemap" → SUBMIT). Tidak memakai kuota request (12 Des 2026: dibaca 11 Des saat masih 27 URL, dikirim ulang saat 33 URL).
5. Tutup tab yang dibuka Claude.

## Kalau gagal
- **"Oops! Something went wrong"**:
  1. Cek server: `curl -s -o /dev/null -w "%{http_code}\n" <URL>` 2–4x (server DomaiNesia kadang putus sesaat).
  2. Server 200 tapi error muncul juga di URL lain = kuota habis. **Berhenti**, jangan diulang terus.
- **"Quota exceeded"**: berhenti, lanjut besok.
- Error lain 2–3x berturut-turut: berhenti dan lapor ke Deru.

## Setelah selesai
1. Update catatan Search Console di `CLAUDE.md`: URL yang berhasil (dengan tanggal), dan ANTREAN SISA.
2. Commit pakai file pesan (`git commit -F <file>`). Push hanya kalau Deru minta.
3. Lapor: berapa yang berhasil, mana yang antre, kapan dicoba lagi.

## Catatan
- Bing/Yandex lewat IndexNow, tidak ada kuota harian seperti Google:
  `powershell -ExecutionPolicy Bypass -File .\kirim-indexnow.ps1 -Url https://ceritarihlah.com/.../`
- Request berkali-kali untuk URL yang sama tidak mempercepat antrean.
