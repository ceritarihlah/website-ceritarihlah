# Panduan Upload ke cPanel (ceritarihlah.com)

Alurnya: **backup → uji coba di subdomain → tayang di domain utama**.
Semua langkah di cPanel dikerjakan Deru sendiri. ZIP-nya dibuat otomatis oleh `siapkan-upload.ps1`.

---

## Langkah 0: Bikin ZIP
Buka PowerShell di folder `cerita-rihlah`, lalu jalankan:

```powershell
# Untuk uji coba (otomatis noindex, aman walau masih ada GANTI)
powershell -ExecutionPolicy Bypass -File .\siapkan-upload.ps1 -Mode staging

# Untuk tayang (BERHENTI kalau masih ada GANTI yang tampil di halaman)
powershell -ExecutionPolicy Bypass -File .\siapkan-upload.ps1 -Mode produksi
```

Hasilnya ada di folder `dist\`, misalnya `ceritarihlah-staging-20261206-1741.zip`.
Script ini juga menampilkan daftar halaman yang masih punya `GANTI`.

---

## Langkah 1: Backup situs lama (WAJIB, sekali saja)
Lihat bagian A di `CHECKLIST-go-live.md`. Ringkasnya:
1. **File Manager** → aktifkan *Settings → Show Hidden Files*.
2. Pilih semua isi `public_html` → **Compress** → ZIP → download ke laptop.
3. **phpMyAdmin** → pilih database situs lama → **Export** → simpan file `.sql`.
4. Simpan keduanya di luar repo, misalnya `C:\Users\Thinkpad T440p\backup-situs-lama\`.

---

## Langkah 2: Uji coba di subdomain `baru.ceritarihlah.com`
1. cPanel → **Domains** (atau **Subdomains**) → buat subdomain `baru`.
   - **Document root: taruh di LUAR `public_html`**, misalnya `/home/USERNAME/baru.ceritarihlah.com`.
     Kalau di dalam `public_html/baru`, aturan `.htaccess` situs lama ikut terbawa dan bisa bikin error.
2. (Disarankan) **Directory Privacy** → kunci folder itu pakai password, supaya cuma kamu yang bisa buka.
3. **SSL/TLS Status** → jalankan AutoSSL supaya `https://baru.ceritarihlah.com` aktif (bisa butuh beberapa menit).
4. **File Manager** → masuk folder subdomain → **Upload** ZIP staging → klik kanan → **Extract** → hapus ZIP-nya.
   Pastikan `index.html` dan `.htaccess` ada langsung di folder itu, bukan di subfolder.
5. Tes di HP:
   - [ ] Beranda dan semua menu terbuka
   - [ ] Tombol WhatsApp (setelah `NOMOR_WA` diisi)
   - [ ] Tombol template Celengan Rindu membuka produk lynk.id (form MailerLite dibatalkan 12 Des 2026)
   - [ ] Alamat ngawur, misalnya `/coba-salah`, menampilkan halaman 404 "Jalannya nggak ketemu"
   - [ ] `/paket` dan `/blog-detail/apa-saja` pindah ke halaman baru
   - [ ] Lighthouse mobile ≥ 90 (Chrome → DevTools → Lighthouse → Mobile)

Versi staging otomatis mengirim header `noindex`, jadi Google tidak akan mengindeks subdomain ini.

---

## Langkah 3: Tayang di `ceritarihlah.com`
Syarat: SSL domain utama sudah aktif, dan `siapkan-upload.ps1 -Mode produksi` berhasil (tanpa GANTI).

1. Bikin ZIP produksi (Langkah 0).
2. **File Manager** → di `/home/USERNAME/` bikin folder `situs-lama-TANGGAL` (di luar `public_html`).
3. Buka `public_html` → pilih semua isi situs lama → **Move** ke folder `situs-lama-TANGGAL`.
   - **Jangan pindahkan** `.well-known` dan `cgi-bin` (dipakai SSL dan server).
   - Kalau ada folder subdomain lain di dalam `public_html`, biarkan juga. Kalau ragu, tanya dulu.
4. Upload ZIP produksi ke `public_html` → **Extract** → hapus ZIP-nya.
5. Tes cepat:
   - [ ] `http://ceritarihlah.com` dan `https://www.ceritarihlah.com` pindah ke `https://ceritarihlah.com/`
   - [ ] `/robots.txt`, `/sitemap.xml`, `/llms.txt` tampil benar
   - [ ] Redirect lama: `/paket`, `/pd/...`, `/blog-detail/...`
   - [ ] Form dan tombol WA jalan

**Kalau ada yang rusak (rollback):** pindahkan isi baru ke folder lain, lalu kembalikan isi `situs-lama-TANGGAL` ke `public_html`. Situs lama langsung hidup lagi. Database tidak tersentuh sama sekali.

---

## Langkah 4: Setelah tayang
- Lanjut bagian E di `CHECKLIST-go-live.md` (Search Console, kirim sitemap, GA4, UTM).
- Subdomain `baru` boleh dihapus, atau tetap dikunci password untuk uji coba berikutnya.
- Folder `situs-lama-TANGGAL` dan database lama simpan dulu minimal 1–3 bulan, baru dihapus kalau situs baru sudah stabil.

---

## Catatan penting: cache CSS/JS
Server DomaiNesia menyimpan CSS/JS di cache browser selama **30 hari**. Karena itu, setiap kali `style.css` atau `main.js` diubah, **naikkan versinya** di semua halaman HTML, misalnya `style.css?v=20261206` jadi `style.css?v=20270110`. Kalau tidak, pengunjung lama tetap melihat versi lama.
