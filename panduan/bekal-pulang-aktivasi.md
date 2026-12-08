# Bekal Pulang: status & cara mengaktifkan

Dibangun 8 Des 2026 dari `brief-sesi-8des2026.pdf`. **Status: BELUM TAYANG.**

- Halaman: `web/bekal-pulang/index.html` + `web/assets/css/bekal-pulang.css`
- Dikunci: `<meta name="robots" content="noindex">`, tidak ditautkan dari halaman lain,
  tidak di `sitemap.xml` / `llms.txt`, dan **tidak ikut ZIP** `siapkan-upload.ps1`
  kecuali dipanggil dengan `-BekalPulang`.
- Preview lokal: `powershell -ExecutionPolicy Bypass -File .\preview.ps1` → http://localhost:8080/bekal-pulang/
- Pengecualian suara situs: halaman ini boleh pakai nama & suara Deru ("saya"),
  karena bonusnya dari Deru pribadi. Halaman lain cukup menyebut "Bekal Pulang"
  lalu menautkan ke halaman ini.

## 1. Syarat sebelum tayang (semua harus ✔)

- [ ] 7 poin dibahas & disetujui Khazzanah (lihat brief bagian 5): izin wording,
      aturan bonus mitra, tanggung jawab penuh di Cerita Rihlah, cara verifikasi
      kwitansi, aturan refund (S&K 13-14), kalimat disclosure standar, kolaborasi.
- [ ] Perjanjian mitra sudah diteken.
- [ ] Pastikan **siapa yang terdaftar sebagai mitra** (Desi atau Deru). S&K poin 1 & 20
      sekarang ditulis netral ("mitra Cerita Rihlah"); sesuaikan kalau Khazzanah minta nama.
- [ ] Ada jadwal paket yang masih bisa didaftar (paket 9 Jan 2027 sudah lewat → ganti dulu).
- [ ] Isi "Berlaku sejak: GANTI tanggal tayang" di bagian S&K.
- [ ] (Opsional) Foto Deru sedang kerja untuk bagian "Yang membedah".
- [ ] Jangan dirilis bareng launch Celengan Rindu 4 Jan 2027 (brief 4e).

## 2. Aktivasi di situs (urut)

1. `bekal-pulang/index.html`: hapus baris `<meta name="robots" content="noindex">`,
   isi tanggal berlaku, ganti komentar "BELUM TAYANG" di `<head>`.
2. `sitemap.xml`: tambah `<url><loc>https://ceritarihlah.com/bekal-pulang/</loc><lastmod>TANGGAL</lastmod></url>`.
3. `llms.txt`: tambah baris
   `- [Bekal Pulang](https://ceritarihlah.com/bekal-pulang/): bonus 3 sesi bedah usaha & keuangan praktis dari Deru (pribadi, bukan program Khazzanah) untuk jamaah yang umroh lewat Cerita Rihlah.`
4. Penempatan (prioritas):

   | # | Halaman | Letak | Snippet |
   |---|---|---|---|
   | 1 | `/umroh/` | di dalam `#paket`, setelah paragraf "Info paket diperbarui…" | A |
   | 2 | `/umroh/` & `/biaya-umroh/` | tiap kartu paket, di bawah `paket__harga` | B |
   | 3 | `/umroh/` | FAQ + JSON-LD FAQPage (teks harus sama persis) | C |
   | 4 | Beranda | seksi `#umroh`, tambah `<li>` di `.centang` | D |
   | 5 | `/disclosure/` | poin baru di bagian 2 "Dari mana kami dapat penghasilan" | E |
   | 6 | Semua halaman | footer "Jelajahi", setelah "Umroh" | F |

   **Jangan** dipasang di menu atas, `/celengan-rindu/`, atau kalkulator
   (Celengan = yang belum siap; Bekal Pulang = yang sudah memutuskan berangkat).

5. Build dengan `siapkan-upload.ps1 -Mode produksi -Paksa -BekalPulang`, upload,
   `kirim-indexnow.ps1`, request indexing `/bekal-pulang/` di Search Console.
6. `panduan/link-utm-sosmed.md`: tambah baris topik "Bekal Pulang" →
   `https://ceritarihlah.com/bekal-pulang/?utm_source=instagram&utm_medium=post&utm_campaign=bekal-pulang`.
7. Catat di `CLAUDE.md` bahwa Bekal Pulang sudah tayang.

### Snippet

**A. Kotak di `/umroh/#paket`**
```html
<div class="disclosure" style="margin-top:28px">
  <strong>Bonus kalau daftar lewat kami: Bekal Pulang.</strong> 3 sesi bedah usaha &amp; keuangan praktis bareng Deru, gratis: setelah booking, sebelum berangkat, dan setelah pulang. Dari Deru pribadi, bukan promo Khazzanah, dan tidak mengurangi harga paket.
  <a href="../bekal-pulang/">Lihat detail &amp; syaratnya</a>
</div>
```

**B. Label di kartu paket** (di bawah `<p class="paket__harga">…</p>`)
```html
<p style="font-size:.85rem;margin:-4px 0 12px"><a href="../bekal-pulang/">+ Bonus Bekal Pulang</a></p>
```

**C. FAQ `/umroh/`** (teks sama dengan FAQ pertama di `/bekal-pulang/`)
- Pertanyaan: `Ada bonus kalau daftar umroh lewat Cerita Rihlah?`
- Jawaban: salin persis dari `/bekal-pulang/`; di versi HTML boleh tambah link
  `<a href="../bekal-pulang/">Bekal Pulang</a>`, tapi teks JSON-LD tanpa tag.

**D. Beranda** (seksi `#umroh`, di dalam `<ul class="centang">`)
```html
<li>Daftar lewat kami dapat bonus <a href="bekal-pulang/">Bekal Pulang</a>: 3 sesi bedah usaha bareng Deru</li>
```

**E. `/disclosure/`** (bagian 2, sebagai `<li>` baru)
```html
<li><strong>Bonus Bekal Pulang.</strong> Jamaah yang daftar lewat kami dapat 3 sesi bedah usaha gratis dari Deru pribadi. Ini bukan program Khazzanah, tidak mengurangi harga paket, dan tidak bisa diuangkan. Kalau setelah sesi ada yang mau dibantu mengerjakan (iklan, web, konten), itu layanan berbayar terpisah dan tidak wajib. <a href="../bekal-pulang/">Syarat lengkapnya</a>.</li>
```
Kalimat lama "Kami nggak jual kelas atau produk tabungan apa pun." tetap benar; jangan dihapus.

**F. Footer** (sesuaikan prefix `../` per kedalaman halaman)
```html
<li><a href="../bekal-pulang/">Bekal Pulang</a></li>
```

## 3. Di luar situs (setelah tayang)

- WA Business: quick reply `/bekalpulang` berisi ringkasan + link `/bekal-pulang/`.
  Keyword DM "BEKAL PULANG" dijawab dengan link yang sama.
- IG: highlight "Bekal Pulang" (slide carousel brief 4a), PS di caption lain (brief 4d).
- Timing (brief 4e): PS mulai setelah perjanjian diteken; carousel 1x pertengahan
  Jan 2027; ulang Mar-Apr 2027 (THR).
- GA4: klik WA dari halaman `/bekal-pulang/` (event `klik_whatsapp`, page path
  `/bekal-pulang/`) = lead Bekal Pulang. Tidak perlu event baru.

## 4. Prinsip etis (jangan dilanggar di halaman maupun konten)

- Jangan dorong orang yang keuangannya berat; arahkan ke kalkulator / Celengan Rindu.
- Bonus bukan alasan utama umroh; hook tetap rindu & ibadah.
- Tanpa urgensi palsu (tidak ada angka kuota; "by appointment" saja).
- Hindari "perencana keuangan" / "financial planner", saham, kripto, investasi tertentu.
- Nama bengkel Deru disamarkan; nama klien tidak ditulis di Cerita Rihlah.
