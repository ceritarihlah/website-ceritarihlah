# Checklist Go-Live ceritarihlah.com

Target: `/celengan-rindu/` + link unduh template live **paling lambat 28 Des 2026** (launch 4 Jan 2027).
"Selesai" = alamat publik sudah menampilkan isi baru, bukan sekadar sudah commit.

## A. Sebelum upload (sekali saja)
- [ ] Ketik `site:ceritarihlah.com` di Google → catat semua URL lama yang muncul.
- [ ] Kalau Search Console sudah ada: catat URL lama yang dapat klik/impresi (Performance → Pages).
- [ ] Cocokkan daftar itu dengan redirect di `web/.htaccess`:
      URL yang dapat klik → 301 ke halaman baru yang niatnya sama; sisanya → 410 (`[G]`).
- [ ] **Backup situs lama** di cPanel: File Manager → kompres `public_html` → download ZIP.
- [ ] **Backup database**: cPanel → phpMyAdmin → Export → simpan `.sql`.
- [ ] Simpan juga `.htaccess` lama (file tersembunyi, aktifkan "Show Hidden Files").
- [ ] Cek email domain (`@ceritarihlah.com`): kalau ada, **jangan ubah record MX**.
- [ ] Pastikan SSL aktif (cPanel → SSL/TLS Status / AutoSSL). Aturan HTTPS di `.htaccess` butuh ini.

## B. Isi wajib sebelum tayang (cari kata `GANTI`)
- [ ] Nama PT, nomor izin PPIU, alamat kantor Khazzanah Group (cek status izinnya di kanal resmi Kemenhaj).
- [ ] Nomor WA bisnis (`NOMOR_WA` di `assets/js/main.js`).
- [ ] Link lynk.id template di `LINK_TEMPLATE` (web/assets/js/main.js).
- [ ] Logo, favicon, foto, cerita umroh.
- [ ] `llms.txt`: isi nomor PPIU.

## C. Uji coba (alamat percobaan)
- [ ] `siapkan-upload.ps1 -Mode staging` → upload ke subdomain `baru.ceritarihlah.com` (noindex otomatis). Detail: `panduan/upload-cpanel.md`.
- [ ] Tes di HP: menu, tombol WA, tombol unduh template, halaman 404.
- [ ] Lighthouse mobile ≥ 90 (Chrome DevTools → Lighthouse → Mobile).

## D. Tayang
- [ ] `siapkan-upload.ps1 -Mode produksi` (harus lolos tanpa GANTI) → pindahkan isi lama ke `situs-lama-TANGGAL` → upload & extract ke `public_html`.
- [ ] Hapus noindex dari halaman yang harus tampil.
- [ ] Tes: `http://` dan `www.` → pindah ke `https://ceritarihlah.com/`.
- [ ] Tes redirect lama: `/paket`, `/pd/...`, `/blog-detail/...`.
- [ ] Buka `/robots.txt`, `/sitemap.xml`, `/llms.txt` → tampil benar.

## E. Setelah tayang
- [ ] Search Console: verifikasi domain → kirim `sitemap.xml`.
- [x] GA4 (G-V214B8WJC1) + event klik_whatsapp & unduh_template, /privasi/ diperbarui (7 Des 2026). Tandai keduanya sebagai Key event di GA4 setelah event pertama masuk.
- [ ] UTM di semua tautan sosmed.
- [ ] Tiap 2 minggu: cek Performance (impresi tinggi, posisi 2–15, CTR rendah → tulis ulang title/description).
- [ ] Tiap 3 bulan: cek ulang artikel aturan & biaya umroh.
