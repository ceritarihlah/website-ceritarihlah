# Riset keyword: kota besar & brand Khazzanah (7 Des 2026)

Permintaan: riset keyword seperti "agen Khazzanah di kota besar Indonesia".
Metode: Google Autocomplete (hl=id, gl=id), ±45 kata kunci awal. Data mentah: `data/autocomplete-kota-brand-2026-12-07.txt`.
Volume pencarian TIDAK diketahui (autocomplete hanya menunjukkan apa yang dicari, bukan berapa banyak). Validasi nanti di Search Console / Keyword Planner.

## Temuan

### 1. Brand Khazzanah (paling penting)
- Yang dicari orang: **"khazzanah tour"**, **"khazzanah tours & travel"** (+ ulasan, reviews, foto, "oleh pemilik"), "khazzanah travel umroh", "khazzanah umroh", "review khasanah travel umroh".
- Cabang yang muncul di autocomplete: **Jakarta Timur (Cawang)**, Bandung, Tegal, Blitar, Jogja, Palembang. (Belum diverifikasi; tanya Khazzanah.)
- ⚠️ **"khazzanah tour bermasalah"** muncul di autocomplete. Pencarian berita belum menemukan kasus atas nama Khazzanah, tapi orang mencarinya. Kemungkinan tercampur dengan kasus Hanania (PT Khazanah Tamma Internasional).
- ⚠️ Ada **tiga nama PT yang mirip**:
  - **PT Khazzanah Al Anshary** (muncul di autocomplete "pt khazzanah al anshary")
  - **PT Khazzanah Umroh** (disebut di artikel Kontan 2024)
  - **PT Khazanah Tamma Internasional** (Hanania Group) — akses Siskopatuh diblokir Kemenhaj 1 Sep 2026
  → Deru WAJIB memastikan nama PT + nomor PPIU mitranya di aplikasi Satu Haji sebelum nama PT ditulis di situs.

### 2. Kota: "travel umroh [kota]" / "agen umroh [kota]"
- Ada di semua kota besar (Jakarta + 5 wilayah, Bekasi, Tangerang, Depok, Bogor, Bandung, Surabaya, Semarang, Yogyakarta, Medan, Makassar, Palembang).
- Turunannya: **terdekat, rating tertinggi, buka sekarang, terbaik, terpercaya, bermasalah, murah, loker**.
- Artinya niatnya **lokal (Google Maps)**: hasil teratas dikuasai Google Business Profile kantor travel. Situs pribadi tanpa kantor fisik hampir tidak mungkin menang di sini.

### 3. "umroh dari [kota]" (informasional, peluang nyata)
- Turunannya soal **perjalanan**: berapa jam, rute, penerbangan, pesawat, berangkat dari, biaya dari [kota].
- Terkait: "berapa jam perjalanan umroh dari indonesia/jakarta/surabaya/medan", "umroh direct / direct madinah / direct jeddah", "umroh transit dimana / dubai / oman / doha / malaysia / singapore", "umroh landing madinah / landing jeddah atau madinah".

### 4. "jadi agen umroh" / "mitra umroh"
- Banyak dicari (cara jadi, syarat, keuntungan, daftar jadi agen umroh). Ini niat B2B (rekrutmen), bukan calon jemaah.

## Rekomendasi

### JANGAN dibuat
1. **"Agen Khazzanah [kota]"** atau **"travel umroh [kota]"** per kota:
   - Deru bukan agen dan bukan cabang Khazzanah; sebutan resminya "mitra referral". Halaman "agen Khazzanah Jakarta" bisa menyesatkan dan bertentangan dengan /disclosure/.
   - Niat pencariannya lokal (Maps). Tanpa kantor fisik, tidak akan menang.
   - Brief melarang halaman massal (isi sama, cuma ganti nama kota).
   - Kueri "khazzanah travel [kota]" milik cabang resmi Khazzanah, bukan milik Cerita Rihlah.
2. **"Cara jadi agen umroh"**: niatnya rekrutmen, topik regulasinya sensitif (hanya PPIU berizin yang boleh menyelenggarakan). Lewati kecuali Deru memang mau merekrut, dan itu harus dibicarakan dengan Khazzanah dulu.

### LAYAK dibuat (urut prioritas)
| Prioritas | Halaman | Target kueri | Butuh dari Deru |
|---|---|---|---|
| **P1** | `/cerita/pengalaman-umroh-khazzanah/` — review jujur sebagai jemaah, dengan disclosure | khazzanah tours & travel ulasan/review, review khasanah travel umroh, khazzanah tour bermasalah (jawab dengan cara verifikasi, bukan bantahan) | Cerita asli, foto sendiri, tanggal berangkat, **nama PT + PPIU terverifikasi** |
| **P2** | `/perjalanan-umroh-dari-indonesia/` — satu halaman, tabel per bandara keberangkatan (Jakarta, Surabaya, Medan, Makassar, Solo, dst.), direct vs transit, landing Madinah vs Jeddah | umroh dari [kota] berapa jam, umroh direct/transit, landing madinah | Tidak wajib; durasi harus dari jadwal maskapai yang bisa dicek (tulis "sekitar" + tanggal cek) |
| **P3** | Halaman kota **hanya** untuk kota tempat Khazzanah benar-benar punya keberangkatan atau manasik (misalnya Jakarta Timur), berisi jadwal, bandara, lokasi manasik, kontak cabang resmi | khazzanah travel jakarta, umroh dari jakarta | Data cabang dari Khazzanah; maksimal beberapa kota, isi harus beda nyata |
| **P4** | Tambah bagian "cara memilih travel umroh terpercaya di kotamu" di `/cek-travel-umroh-resmi/` (tanpa daftar kota) | travel umroh [kota] terpercaya / bermasalah | Tidak |

### Di luar situs
- Kueri "khazzanah tours & travel ulasan" menunjukkan orang membaca ulasan Google Maps Khazzanah. Kalau Deru pernah berangkat, ulasan jujur di Google Maps cabang yang dipakai lebih berguna daripada halaman kota.
- Google Business Profile hanya untuk alamat fisik nyata. Deru tidak punya kantor, jadi jangan buat.
