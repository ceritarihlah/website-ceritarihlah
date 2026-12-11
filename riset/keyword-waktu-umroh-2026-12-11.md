# Riset keyword + fakta: waktu terbaik umroh (11 Des 2026)

Lanjutan calon halaman "umroh libur sekolah" dari `riset/keyword-umroh-anak-2026-12-11.md`. Klasternya ternyata lebih
besar sebagai satu topik "kapan berangkat" (bulan murah, musim ramai/sepi, cuaca, kalender musim), jadi halamannya
`/waktu-terbaik-umroh/`, bukan halaman khusus libur sekolah.
Data mentah autocomplete: `riset/data/autocomplete-waktu-umroh-2026-12-11.txt`.

## Klaster keyword (dari autocomplete Google)
| Klaster | Contoh kueri | Dijawab di |
|---|---|---|
| Waktu/bulan terbaik | waktu terbaik umroh (2027, bulan apa), bulan terbaik umroh, kapan waktu umroh yang tepat | Jawaban singkat, tabel ringkasan |
| Harga per bulan | bulan apa umroh murah, umroh low season bulan apa/kapan, umroh high season bulan apa, harga umroh high season | Seksi bulan murah, FAQ 1-2 |
| Cuaca | umroh musim dingin (bulan apa, berapa derajat, bawa apa, jaket), cuaca/suhu mekah per bulan, umroh desember/juni/juli musim apa | Tabel cuaca, FAQ 3 |
| Kalender musim | musim umroh 2027 (bulan apa), musim umroh setelah haji, kapan waktu umroh yang sepi | Tabel kalender musim 1448 H, FAQ 4 |
| Syawal / Lebaran | umroh syawal (2027, kapan, apakah ramai) | Seksi Ramadhan dan Syawal, FAQ 5 |
| Libur sekolah | umroh libur/liburan sekolah (desember, juni, juli), umroh akhir tahun | Seksi libur sekolah, FAQ 6 |
| Bulan per bulan | umroh januari/februari/juni 2027 (paket, biaya, musim apa) | Tabel ringkasan + daftar harga |
| Fikih | umroh bulan rajab (keutamaan, pahala) | FAQ 7: hanya kutip hadis Ramadhan, keutamaan bulan lain ke ustaz |
| Abaikan / halaman lain | cuaca mekah hari ini (real-time), waktu terbaik vaksin meningitis (ke /syarat-umroh/), kota (surabaya, jakarta), "tv one" | - |

## Fakta yang dipakai (sudah diverifikasi)
- **Kalender musim umrah 1448 H** (Kementerian Haji dan Umrah Saudi; Gulf News 17 Mei 2026, penulis Huda Ata, teks dibaca):
  visa mulai terbit 31 Mei 2026 (14 Zulhijah 1447); masuk Mekah + izin Nusuk mulai 1 Juni 2026; visa terakhir 9 Maret 2027;
  masuk terakhir 23 Maret 2027; keluar terakhir 7 April 2027. Hijriah 1 Syawal / 15 Syawal / 30 Syawal 1448 dihitung dengan
  kalender Ummul Qura (cocok dengan berita lain).
- **Kalender musim 1447 H** (haj.gov.sa/en/Umrah, teks dibaca): visa mulai 14 Zulhijah 1446 = 10 Jun 2025, visa terakhir
  1 Syawal 1447 = 20 Mar 2026, masuk terakhir 15 Syawal = 3 Apr 2026, keluar terakhir 1 Zulkaidah = 18 Apr 2026.
  Pola dua musim: dibuka 14 Zulhijah. Perkiraan musim 1449 H: 14 Zulhijah 1448 = 20 Mei 2027 (Ummul Qura). BELUM RESMI.
- **Kalender Hijriah (Ummul Qura, dihitung dengan .NET UmAlQuraCalendar)**: 1 Rajab 1448 = 10 Des 2026; 1 Syakban = 9 Jan 2027;
  1 Ramadhan = 8 Feb 2027 (29 hari); 1 Syawal = 9 Mar 2027; 1 Zulkaidah = 8 Apr 2027; 10 Zulhijah = 16 Mei 2027;
  1 Muharam 1449 = 6 Jun 2027.
- **SKB 3 Menteri libur nasional 2027** (setneg.go.id, 15 Sep 2026, teks dibaca): Isra Mikraj 5 Jan, Nyepi 8 Mar,
  Idulfitri 10-11 Mar, Iduladha 17 Mei 2027. Cuti bersama Idulfitri 9 dan 12 Mar menurut media (tidak ditulis di halaman).
- **Suhu: WMO Climate Normals 1991-2020** (CSV stasiun Makkah 41030 dan Madinah 40430, arsip NOAA NCEI lewat web.archive.org,
  dibaca langsung; nodc.noaa.gov tidak bisa diakses dari laptop). Rata-rata suhu maksimum/minimum harian (°C):
  Makkah maks 30.9 32.6 35.4 39.0 42.4 43.9 43.2 42.9 42.9 40.4 35.6 32.5 / min 19.2 19.9 21.8 25.1 28.1 29.3 29.8 30.1 29.2 26.5 23.4 20.7;
  Madinah maks 24.4 27.0 30.8 35.5 39.7 43.0 43.0 43.8 42.3 37.3 30.4 26.0 / min 12.1 14.1 17.4 21.7 25.9 29.0 29.8 30.5 28.6 23.5 18.0 14.0.
- **Harga Khazzanah per periode** (khazzanahtours.com/transaksi/paket-umrah, 20 halaman daftar di-curl 11 Des 2026,
  diurai per kartu paket; harga "mulai" = harga termurah per orang di kartu):
  - 3 dan 9 Jan 2027, Syamilah 10 H EY: Rp29,9 juta
  - 25 Jan 2027, Karimah 9 H EY: Rp31,5 juta (Mahabbah 9 H super promo Rp32,5 juta)
  - 18 Feb 2027, Karimah tengah Ramadhan 9 H SV: Rp32,7 juta (Mahabbah awal Ramadhan 9 H 3 Feb: Rp33,8 juta)
  - 1 Mar 2027, akhir Ramadhan 12-15 H GA: Rp39,5 juta (15 H super promo shuttle bus) sampai Rp60,9 juta (15 H + kereta cepat)
  - 11-21 Mar 2027, libur Lebaran 9 H: mulai Rp34,9 juta (Mahabbah + KC EY/QR 11 Mar); Excellent 9 H GA Rp35,9 juta
  - Desember 2026: 19 kartu, 10 berlabel LIBURAN SEKOLAH (24 Des Plus Turkey 12 H; 27 Des Plus Aqsha 13/14 H dan
    Plus Turkey Cappadocia 14 H), semuanya sisa kursi 0. Hanya Plus Hainan 25 Des (sisa 2) yang masih ada kursi.
  - Juni-November 2027: belum ada jadwal umum (hanya 1 paket grup Juli dan 1 paket bersama ustazah Oktober).
  Catatan teknis: regex non-greedy tidak didukung grep -E; pakai pemisahan per "Harga mulai : IDR ..." supaya kartu tidak
  tergabung. Baris "WAITING LIST" dan "LATIHAN INPUT" dibuang.

## Keputusan isi
- Tidak mengklaim bulan "paling sepi" dengan angka jemaah (tidak ada data per bulan yang terverifikasi). Low season ditulis
  sebagai definisi: bulan di luar libur sekolah, Ramadhan, dan libur Lebaran.
- Harga Juni-November 2027 tidak ditulis (belum keluar).
- Keutamaan bulan Rajab tidak dibahas (fikih): FAQ hanya mengutip hadis Ramadhan yang sudah ada di /umroh-ramadhan/.
- Pengalaman kami: hanya fakta yang sudah tayang di /perlengkapan-umroh/ (berangkat November 2026, jaket terpakai di Madinah).
  Seksi "Kenapa kami memilih November" disembunyikan sebagai komentar sampai ada cerita asli.

## Link masuk yang diusulkan (butuh izin Deru, halaman sudah tayang)
- /biaya-umroh/ baris "Musim. Ramadhan, liburan sekolah, dan akhir tahun paling ramai..." → tambah link ke waktu terbaik umroh.
- /umroh-bawa-anak/ seksi "Izin sekolah dan waktu berangkat" → link ke waktu terbaik umroh (libur sekolah dan cuaca).
- /perlengkapan-umroh/ butir jaket tipis → link ke tabel cuaca.
- /umroh/ paragraf "Cek juga" → tambah "waktu terbaik umroh".
- (Opsional) /umroh-ramadhan/ → link ke kalender musim (Syawal dan penutupan musim).

## Cek ulang
- Musim 1449 H: begitu Kementerian Haji dan Umrah Saudi mengumumkan kalender (biasanya sekitar Mei), ganti perkiraan
  "sekitar 20 Mei 2027" dengan tanggal resmi.
- Setelah Maret 2027: harga contoh per periode kedaluwarsa. Ganti bersama /biaya-umroh/ dan /umroh-rombongan/, atau ubah
  jadi pola umum tanpa angka.
