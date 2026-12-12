---
name: upload-situs
description: Pakai saat menayangkan perubahan situs ceritarihlah.com ke server (DomaiNesia/cPanel), misalnya "upload", "tayangkan", "deploy", "naikkan ke server": bikin ZIP produksi, upload & extract di cPanel, cek setelah tayang, kirim IndexNow.
---

# Upload situs ke cPanel

## Sebelum bikin ZIP
0. **Cek branch:** `git branch --show-current` harus `main`. ZIP dibuat dari folder `web/` di branch yang sedang aktif, jadi branch lain (misalnya `storytelling-engine-v1`) hanya boleh di-upload setelah Deru setuju dan branch itu sudah di-merge ke `main`.
1. Semua perubahan di `web/` sudah di-commit.
1b. Jalankan `powershell -ExecutionPolicy Bypass -File .\cek-situs.ps1` (H1, title, meta, canonical, JSON-LD, FAQ = JSON-LD, link internal + anchor, GANTI, sitemap). Hasilnya harus **LULUS**. Kalau ada MASALAH, perbaiki dulu atau laporkan ke Deru.
2. Kalau `assets/css/*.css` atau `assets/js/*.js` berubah: **naikkan `?v=`** di SEMUA halaman (server cache 30 hari).
   Cek seragam: `grep -rhoE "style\.css\?v=[0-9]+|main\.js\?v=[0-9]+" web --include=*.html | sort | uniq -c`
3. Halaman yang isinya berubah: update `<lastmod>` di `web/sitemap.xml`.
4. FAQ yang diubah: teks di JSON-LD harus sama persis dengan teks di halaman.
5. Teks baru atau yang diubah sudah lewat review akhir RASA (`panduan/standar-editorial-bahasa.md`).

## Bikin ZIP
```powershell
powershell -ExecutionPolicy Bypass -File .\siapkan-upload.ps1 -Mode produksi -Paksa
```
- JANGAN pakai `-Noindex` lagi (situs sudah terindeks).
- Perhatikan daftar "GANTI" yang muncul: seharusnya kosong.
- Hasil: `dist\ceritarihlah-produksi-<tanggal-jam>.zip`.

## Upload (cPanel DomaiNesia)
- Login cPanel **dilakukan Deru sendiri**. Biasanya Deru login di member area DomaiNesia (my.domainesia.com), bukan di `:2083`. Dari situ: My Services → Hosting nuunna.com → Actions "Login to cPanel" (tautan SSO ber-token, `target=_blank`; ubah jadi `_self` lewat JS supaya terbuka di tab Claude, karena tab baru bisa kosong).
- Kalau SSO berhenti di halaman error / loading lama (server lambat), token `cpsess...` itu tidak jadi aktif dan membuka URL-nya memunculkan form password: JANGAN isi password. Cek server pakai curl (`https://zia.id.domainesia.com:2083/`), lalu ulangi klik "Login to cPanel" dari halaman productdetails untuk token baru.
- Upload ZIP lewat Chrome: buka `.../filemanager/upload-ajax.html?dir=%2Fhome%2Fnuunnaco%2Fceritarihlah.com`, lalu isi input file pakai tool `file_upload` dengan path `dist\...zip` (jangan klik tombol Select File).
- Progres "100% complete" BELUM berarti file sampai (9 Des 2026 upload pertama hilang). Selalu cek lewat API di tab cPanel sebelum Extract: `fetch('/cpsess.../execute/Fileman/list_files?dir=%2Fhome%2Fnuunnaco%2Fceritarihlah.com&types=file')` → ZIP harus ada dengan ukuran sama. Kalau tidak ada, upload ulang.
- Extract dan hapus ke Trash bisa lewat API (lebih cepat dari klik kanan), di tab cPanel:
  `fetch('/cpsess.../json-api/cpanel?' + new URLSearchParams({cpanel_jsonapi_module:'Fileman', cpanel_jsonapi_func:'fileop', cpanel_jsonapi_apiversion:'2', op:'extract', sourcefiles:'<docroot>/<zip>', destfiles:'<docroot>', doubledecode:'0'}))`, lalu `op:'trash'` (tanpa destfiles) untuk ZIP-nya. Hitung `inflating:` di `cpanelresult.data[0].output`.
- `.well-known` dan `.htaccess` hanya muncul di `list_files` kalau pakai `show_hidden=1`.
- Setelah Extract: hasil "inflating" harus = jumlah file ZIP, tanpa baris error. Hapus ZIP lewat Delete dengan "Skip the trash" TIDAK dicentang (masuk Trash, bisa dipulihkan).
- Docroot: `/home/nuunnaco/ceritarihlah.com` (BUKAN `public_html`). Akun hosting ini punya banyak addon domain lain: **jangan sentuh folder lain**.
- Langkah: File Manager → masuk docroot → Upload ZIP → klik kanan → Extract (timpa file lama) → hapus ZIP-nya.
- Kalau Claude membantu lewat Chrome: minta konfirmasi Deru sebelum tiap langkah yang mengubah/menghapus file.
- Extract tidak menghapus file yang sudah dihapus di lokal. Kalau ada file yang harus hilang dari server, sebutkan ke Deru dan hapus setelah dia setuju.
- JANGAN hapus: `google601355fd825c13a7.html`, `BingSiteAuth.xml`, `b9340d803c0441a993b8702b3b16967b.txt`, `.well-known`.

## Cek setelah tayang
0. Cek noindex/isi dengan membuang komentar HTML dulu: beberapa halaman punya petunjuk berisi teks `<meta name="robots" ...>` di dalam komentar, jadi grep biasa memberi alarm palsu.
1. Status tiap URL yang berubah (ulangi 2-4x kalau hasilnya `000`/ukuran 0, server suka putus sesaat; hasil pertama kadang masih versi cache):
   `curl -s -o /dev/null -w "%{http_code} %{size_download}\n" https://ceritarihlah.com/<path>/`
2. Versi CSS/JS baru sudah terpasang: `curl -s https://ceritarihlah.com/ | grep -oE "style\.css\?v=[0-9]+"`
3. Buka 1–2 halaman yang berubah di browser (tampilan HP juga).

## Setelah tayang
1. Kirim ke IndexNow (Bing dll.):
   - Semua URL sitemap: `powershell -ExecutionPolicy Bypass -File .\kirim-indexnow.ps1`
   - URL tertentu: `powershell -ExecutionPolicy Bypass -File .\kirim-indexnow.ps1 -Url https://ceritarihlah.com/.../`
   - Banyak URL sekaligus: JANGAN lewat `-File` (array jadi 1 URL). Di sesi PowerShell: `Set-ExecutionPolicy -Scope Process Bypass -Force; & .\kirim-indexnow.ps1 -Url $daftarUrl`. Pastikan output "untuk N URL" sesuai jumlahnya.
   - Perubahan kecil (perapian kata) cukup IndexNow; kuota request indexing Google simpan untuk halaman baru / isi baru.
2. Masukkan URL baru/berubah ke antrean Google di `CLAUDE.md`, lalu jalankan skill `request-indexing`.
3. Commit catatan `CLAUDE.md` pakai `git commit -F <file>`.

## Rollback
Situs lama ada di `/home/nuunnaco/situs-lama-ceritarihlah-20261206/` (+ backup ZIP & SQL di `/home/nuunnaco/`). Untuk versi baru yang rusak: upload ulang ZIP dari commit sebelumnya.
