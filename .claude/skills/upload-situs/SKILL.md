---
name: upload-situs
description: Pakai saat menayangkan perubahan situs ceritarihlah.com ke server (DomaiNesia/cPanel), misalnya "upload", "tayangkan", "deploy", "naikkan ke server": bikin ZIP produksi, upload & extract di cPanel, cek setelah tayang, kirim IndexNow.
---

# Upload situs ke cPanel

## Sebelum bikin ZIP
1. Semua perubahan di `web/` sudah di-commit.
2. Kalau `assets/css/*.css` atau `assets/js/*.js` berubah: **naikkan `?v=`** di SEMUA halaman (server cache 30 hari).
   Cek seragam: `grep -rhoE "style\.css\?v=[0-9]+|main\.js\?v=[0-9]+" web --include=*.html | sort | uniq -c`
3. Halaman yang isinya berubah: update `<lastmod>` di `web/sitemap.xml`.
4. FAQ yang diubah: teks di JSON-LD harus sama persis dengan teks di halaman.

## Bikin ZIP
```powershell
powershell -ExecutionPolicy Bypass -File .\siapkan-upload.ps1 -Mode produksi -Paksa
```
- JANGAN pakai `-Noindex` lagi (situs sudah terindeks).
- Perhatikan daftar "GANTI" yang muncul: seharusnya kosong.
- Hasil: `dist\ceritarihlah-produksi-<tanggal-jam>.zip`.

## Upload (cPanel DomaiNesia)
- Login cPanel **dilakukan Deru sendiri**.
- Docroot: `/home/nuunnaco/ceritarihlah.com` (BUKAN `public_html`). Akun hosting ini punya banyak addon domain lain: **jangan sentuh folder lain**.
- Langkah: File Manager → masuk docroot → Upload ZIP → klik kanan → Extract (timpa file lama) → hapus ZIP-nya.
- Kalau Claude membantu lewat Chrome: minta konfirmasi Deru sebelum tiap langkah yang mengubah/menghapus file.
- Extract tidak menghapus file yang sudah dihapus di lokal. Kalau ada file yang harus hilang dari server, sebutkan ke Deru dan hapus setelah dia setuju.
- JANGAN hapus: `google601355fd825c13a7.html`, `BingSiteAuth.xml`, `b9340d803c0441a993b8702b3b16967b.txt`, `.well-known`.

## Cek setelah tayang
1. Status tiap URL yang berubah (ulangi 2–4x kalau hasilnya `000`/ukuran 0, server suka putus sesaat):
   `curl -s -o /dev/null -w "%{http_code} %{size_download}\n" https://ceritarihlah.com/<path>/`
2. Versi CSS/JS baru sudah terpasang: `curl -s https://ceritarihlah.com/ | grep -oE "style\.css\?v=[0-9]+"`
3. Buka 1–2 halaman yang berubah di browser (tampilan HP juga).

## Setelah tayang
1. Kirim ke IndexNow (Bing dll.):
   - Semua URL sitemap: `powershell -ExecutionPolicy Bypass -File .\kirim-indexnow.ps1`
   - URL tertentu: `powershell -ExecutionPolicy Bypass -File .\kirim-indexnow.ps1 -Url https://ceritarihlah.com/.../`
2. Masukkan URL baru/berubah ke antrean Google di `CLAUDE.md`, lalu jalankan skill `request-indexing`.
3. Commit catatan `CLAUDE.md` pakai `git commit -F <file>`.

## Rollback
Situs lama ada di `/home/nuunnaco/situs-lama-ceritarihlah-20261206/` (+ backup ZIP & SQL di `/home/nuunnaco/`). Untuk versi baru yang rusak: upload ulang ZIP dari commit sebelumnya.
