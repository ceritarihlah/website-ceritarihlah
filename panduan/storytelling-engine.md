# SOP Storytelling Engine v1.0: Cerita Rihlah

Berlaku sejak 12 Desember 2026 (instruksi Deru: "CR / IMPLEMENT STORYTELLING ENGINE v1.0").
Sumber: `ceritarihlah-storytelling-brief.pdf` dan `ceritarihlah-master-prompt.md` (Downloads Deru), diadaptasi ke aturan proyek.
Audit awal dan baseline: `riset/audit-storytelling-2026-12-12.md`. Pilot konten: `panduan/pilot-konten-30-hari.md`.

Pakai SOP ini setiap kali membuat atau mengubah: halaman cerita, seksi cerita di halaman panduan, copy beranda dan /cerita/,
konten sosial media (carousel, Reels, Threads, caption), dan copy yang menyebut Bekal Pulang.

## 1. Posisi SOP ini dalam aturan proyek
SOP ini **menambah** lensa cerita. SOP ini tidak menggantikan aturan yang sudah ada. Kalau bertabrakan, urutannya:
1. Fakta, hukum, fikih, dan kalimat disclosure (`panduan/standar-editorial-bahasa.md` prioritas 1).
2. Aset SEO/AEO/GEO yang sudah tayang: URL, `<title>`, H1, meta, FAQ = JSON-LD (prioritas 2).
3. Suara brand di `CLAUDE.md`: "kami" institusi, "kamu" pembaca, "mitra", nama Deru/Desi hanya di halaman cerita, tanpa "gw".
4. SOP storytelling ini.
5. `bahasa-indonesia-plain`, lalu `humanizer`.

Urutan kerja tulisan (menyisip ke urutan di standar editorial bagian 2):
1. Fakta dan brief: `CLAUDE.md`, `riset/`, product knowledge. Cerita asli digali dengan `doc-coauthoring`.
2. Struktur: `halaman-baru` (situs) atau `storytelling-konten-brand` (sosmed), **dibaca dengan lensa STOP-STAY-FEEL-FINISH-SEND (bagian 3) dan peta narasi (bagian 4)**.
3. Tulis dengan `bahasa-indonesia-plain`.
4. Buang pola AI dengan `humanizer`.
5. Review akhir RASA (wajib).
6. **Rubrik storytelling (bagian 6) sebagai gerbang rilis.**
7. Untuk situs: `cek-situs.ps1` harus LULUS. Lalu upload hanya atas instruksi Deru.

Skill "Founder" dan "Brand Guardian" yang disebut brief belum terpasang (dicek 11 Des 2026). Perannya sementara dipegang
`personal-branding-solopreneur` (positioning) dan bagian 3 di atas (suara brand).

## 2. Mandat dan positioning
- **Pendekatan:** perjalanan spiritual yang berpusat pada manusia. Yang diceritakan adalah orang dan pengalamannya, bukan paket.
- **Audiens:** calon jemaah, jemaah, keluarga, dan orang yang merindukan atau sedang menyiapkan perjalanan ibadah.
- **Karakter:** pendamping perjalanan yang hangat, tulus, tenang, praktis, dan menghormati pengalaman spiritual masing-masing orang.
  Arketipe dominan: Caregiver, sedikit Sage.
- **Tujuan:** kejelasan, kepercayaan, keterlibatan, dan tindakan yang relevan (baca panduan, pakai kalkulator, tanya via WhatsApp).
- **Bukan tujuan:** viral, ranking, atau dikutip AI. Tidak pernah dijanjikan.

### Persona kerja
| Kode | Persona | Kebutuhan utama | Pintu masuk di situs |
|---|---|---|---|
| P1 | Calon jemaah pertama kali yang sedang menabung | Tahu butuh berapa dan mulai dari mana | Kalkulator, Celengan Rindu, /biaya-umroh/ |
| P2 | Anak yang ingin memberangkatkan orang tua | Menimbang waktu, biaya, dan kondisi orang tua | /cerita/umrohkan-orang-tua/, /umroh-lansia/ |
| P3 | Alumni jemaah yang rindu Tanah Suci | Mengenang, merasa ditemani | /cerita/, Instagram |
| P4 | Jemaah siap berangkat yang punya usaha | Travel berizin, usaha aman ditinggal | /umroh/, /cek-travel-umroh-resmi/, /bekal-pulang/ |

## 3. Framework STOP-STAY-FEEL-FINISH-SEND
Adaptasi dari artikel Tuan Le, "A Masterclass On The Psychology Behind Addictive Storytelling" (diberikan Deru).
Semua prinsip diperlakukan sebagai **hipotesis** yang diuji lewat pilot (bagian 8), bukan rumus pasti.

| Prinsip | Di situs | Di sosial media | Contoh Cerita Rihlah | Jangan |
|---|---|---|---|---|
| **STOP**: format familier + sudut pandang relevan | H1 dan proposisi yang jelas di layar pertama | Hook visual atau kalimat di 2 detik / slide pertama | H1 beranda "Perjalanan ke Tanah Suci dimulai jauh sebelum berangkat." | Clickbait, "Halo sahabat...", logo saja di frame pertama |
| **STAY**: konteks dan kredibilitas nyata | Jawaban inti langsung di paragraf pertama ("Jawaban singkat:") | Curiosity gap yang wajar, info penting tidak ditahan | Byline, tanggal pembaruan, sumber resmi, foto asli | Menahan jawaban demi waktu tonton, klaim tanpa sumber |
| **FEEL**: audiens jadi tokoh utama | Situasi konkret pembaca, bukan daftar fitur | Karakter + tujuan + halangan nyata | "Sudah niat, dananya belum cukup", "dana baru cukup untuk satu orang" | Promosi fitur tanpa manusia, mendramatisasi duka |
| **FINISH**: penuhi janji headline | Alur sebab-akibat, langkah berikutnya jelas | Payoff di akhir sesuai hook | Seksi "Kamu sedang di tahap mana?" menepati janji H1 | Kartu "Segera tayang" tanpa jalan keluar, janji yang tidak ditepati |
| **SEND**: mudah dibagikan | Checklist, ringkasan, pratinjau share (`og:image`) | Insight, checklist, refleksi yang layak disimpan | Checklist isi koper dari pengalaman Nov 2026 | "Wajib share!", ancaman rasa bersalah |

## 4. Peta narasi per jenis halaman
| Jenis | Aturan | Halaman |
|---|---|---|
| **Beranda** | Hero emosional dengan identitas jelas (tagline tetap tampil). Jalur niat, persiapan, keberangkatan, ibadah, pulang di seksi `#jalur`. Hanya fitur yang benar-benar ada. | `/` |
| **Panduan / artikel** | Jawaban praktis di awal, langkah, sumber agama atau resmi, tanggal pembaruan, tautan terkait. Pola lengkap: skill `halaman-baru`. | 27 halaman informasi |
| **Cerita jemaah** | Pengalaman nyata dengan izin. Beri konteks dan refleksi. Tidak mengarang kutipan, motif, atau pengalaman. Yang belum ada ceritanya disembunyikan sebagai komentar HTML, bukan diisi rekaan. | /cerita/ dan seksi "cerita kami" |
| **Tools / fitur** | Manfaat, cara pakai, batas fungsi, dan privasi. Produk tidak disamarkan sebagai kewajiban ibadah ("menabung itu sunah" dan sejenisnya tidak dipakai untuk menjual template). | /kalkulator-tabungan-umroh/, /celengan-rindu/ |
| **Bekal Pulang** | Hubungkan refleksi setelah ibadah dengan menata hidup dan usaha. Bedah usaha dan keuangan praktis sebagai bantuan opsional. Sebut batas, privasi, dan ketentuan sesi yang benar-benar berlaku. | /bekal-pulang/ |
| **Paket / mitra** | Disclosure komisi, PT penyelenggara dan nomor izin, pembayaran langsung ke rekening resmi PT. Kesan nyata, bukan klaim "terbaik". | /umroh/, /disclosure/ |

### Perawatan struktur cerita di situs
- **Seksi `#jalur` beranda:** halaman panduan baru yang cocok dengan salah satu tahap boleh ditambahkan ke kartu tahap itu (paling banyak 4 link per kartu). Komentar di HTML menjelaskan aturannya.
- **Cerita baru yang tayang:** tambahkan di blok "Sudah bisa dibaca" /cerita/, ganti kartu "Segera tayang"-nya menjadi link, dan pertimbangkan kartu beranda.
- **Janji jadwal** ("satu cerita tiap minggu", "pengingat bulanan") hanya ditulis kalau benar-benar dijalankan.

## 5. Format konten
Empat format tetap. Tiap konten memakai satu format, satu persona, dan satu hal yang harus diingat.

| Format | Hook dasar | Beats | Payoff | Kanal |
|---|---|---|---|---|
| **Surat untuk Tanah Suci** | "Ada tempat yang belum pernah kita datangi, tetapi sudah lama kita rindukan." | Sapaan ke tempat, satu detail rindu yang nyata, ikhtiar yang sedang dijalani, doa singkat | Refleksi singkat dengan harapan, **tanpa janji keberangkatan** | Carousel teks, Threads, caption foto |
| **Sebelum Berangkat** | "Sebelum menyiapkan koper, apa yang perlu kita persiapkan?" | Masalah umum, 3 sampai 6 butir checklist, sumber, link panduan | Checklist nyata + sumber yang relevan | Carousel, Reels penjelasan, Threads utas |
| **Satu Menit di Tanah Suci** | "Barangkali ada yang merindukan suasana ini." | Dokumentasi asli, teks konteks (tempat, waktu, apa yang terjadi), satu refleksi | Dokumentasi asli dengan konteks dan izin | Reels 30 sampai 60 detik, Story |
| **Setelah Pulang** | "Pesawat sudah mendarat. Bagaimana menjaga kebiasaan baik?" | Momen pulang nyata, satu kebiasaan yang dijaga, satu langkah realistis | Satu langkah realistis. Arahkan ke Bekal Pulang hanya kalau relevan | Carousel, Threads |

Aturan per format:
- **Surat untuk Tanah Suci:** isi rasa wajib dari Deru/Desi (atau kalimat audiens yang sudah diizinkan). Claude hanya menyusun kerangka dan merapikan bahasa.
  Ayat atau hadis hanya dengan sumber yang bisa dicek. Tanpa "pasti dipanggil" atau "kalau belum berangkat berarti...".
- **Sebelum Berangkat:** fakta diambil dari halaman situs yang sudah bersumber (lihat bagian "Sumber" tiap halaman) dan dicek ulang tanggalnya. Aturan visa, vaksin, harga, dan jadwal dicek ke sumber resmi tepat sebelum dibuat.
- **Satu Menit di Tanah Suci:** hanya rekaman milik sendiri. Wajah jemaah lain diburamkan kecuali ada izin. Tidak memakai musik berhak cipta (pakai audio dari pustaka platform).
- **Setelah Pulang:** kebiasaan yang diceritakan harus kebiasaan Deru/Desi yang nyata. Tidak menilai kualitas ibadah orang lain. Bekal Pulang disebut sebagai bonus untuk jemaah yang mendaftar lewat kami, tanpa janji hasil usaha, dan tanpa istilah "financial planner" atau "perencana keuangan" (Bekal Pulang bukan layanan perencana keuangan berlisensi).

Struktur teknis (panjang teks per slide, zona aman 1080 × 1920, caption, hashtag) mengikuti skill `storytelling-konten-brand` bagian 3 sampai 6.
**Pengecualian visual:** palet dan font di skill itu (#123C33, #C9A24A, #F6F0E4, Inter Display) berbeda dengan brand kit resmi.
Yang dipakai adalah brand kit `CLAUDE.md`: Hijau Rihlah #1F4D3A, Emas Fajar #C9A35B, Krem Pasir #F6EFE2, Fraunces SemiBold untuk judul, DM Sans untuk teks.

## 6. Rubrik 100 poin (gerbang rilis)
Nilai tiap konten atau halaman sebelum tayang. Penilai pertama boleh Claude, tapi skor akhir dari Deru.

| Dimensi | Poin | Nilai penuh kalau | Nilai rendah kalau |
|---|---|---|---|
| Stop | 15 | Dalam 2 detik pembaca tahu untuk siapa dan soal apa; sudut pandangnya relevan | Kabur, generik, atau clickbait |
| Stay | 15 | Jawaban inti di 1 sampai 2 kalimat pertama; ada sumber, tanggal, atau pengalaman asli | Basa-basi di awal, kredibilitas tidak terlihat |
| Feel | 15 | Pembaca melihat situasinya sendiri; ada detail konkret | Daftar fitur, atau duka yang didramatisasi |
| Finish | 15 | Janji judul ditepati; alur sebab-akibat; ada langkah berikutnya yang hidup | Janji menggantung, pengulangan, link mati |
| Send | 15 | Ada satu hal yang layak disimpan atau dibagikan; halaman punya pratinjau share | Tidak ada yang bisa dibawa pulang, atau memaksa share |
| Brand | 10 | Suara "kami/kamu", register kanal, palet resmi, tagline dan nama produk tepat | "gw", "agen", palet lain, nada menggurui |
| Trust | 15 | Fakta bersumber + tanggal, disclosure komisi, izin dokumentasi, dalil dirujuk, tanpa urgensi palsu | Ada yang tidak bisa dibuktikan |

**Syarat rilis:** total minimal 85 **dan** Trust minimal 14 dari 15 (setara 9/10 di brief, dibulatkan ke atas).
Skor 75 sampai 84: perbaiki dimensi terendah dulu. Di bawah 75: tulis ulang.

**Pemblokir (tidak rilis berapa pun skornya):** klaim yang belum terverifikasi, pelanggaran privasi atau izin, testimoni atau angka rekaan,
promosi mitra tanpa disclosure, janji spiritual ("pasti mabrur", "pasti dipanggil"), dan kalimat yang membuat orang merasa bersalah karena belum berangkat.

## 7. Guardrail dan izin dokumentasi
Sebelum memakai foto, video, atau cerita orang lain, cek lima hal ini:
1. **Izin:** orang yang wajahnya terlihat atau ceritanya dipakai sudah setuju, sebaiknya tertulis (chat WhatsApp cukup). Simpan buktinya. Template pesan WhatsApp, cara menyimpan bukti, dan langkah kalau izin dicabut: `panduan/izin-dokumentasi.md`.
2. **Privasi:** wajah jemaah lain diburamkan, EXIF dihapus, tidak ada nomor paspor, kwitansi, atau alamat yang terbaca.
3. **Adab:** tidak merekam orang yang sedang beribadah dari dekat tanpa izin, dan mengikuti aturan rekam di masjid.
4. **Akurasi:** tempat, tanggal, dan urutan kejadian sesuai fakta. Kalau lupa detailnya, tulis lebih umum, jangan menebak.
5. **Kepemilikan:** hanya karya sendiri. Musik, foto, dan video orang lain tidak dipakai tanpa lisensi.

Tema sensitif (almarhum anak, almarhumah ibu, duka): hanya diangkat atas keputusan Deru/Desi, tanpa sorotan Bekal Pulang, tanpa ajakan jualan di konten yang sama.

## 8. Pengukuran
### KPI yang dipakai
| KPI | Cara ukur sekarang | Catatan |
|---|---|---|
| Klik panduan | GA4 Path exploration dari `/` dan dari kanal sosial ke halaman panduan | Usulan event `klik_jalur` menunggu izin (audit A09) |
| Penggunaan fitur | Event GA4 `pakai_kalkulator`, `unduh_template`, `klik_whatsapp` | Sudah aktif |
| Save dan share | Instagram Insights (simpan, bagikan), repost Threads | Catat per ID konten |
| Kunjungan kembali | GA4 returning users | Tanpa email nurture (MailerLite dibatalkan 12 Des 2026; Celengan Rindu lewat lynk.id). Pantau juga jumlah pembeli/pengunduh di dasbor lynk.id |
| Opt-in Bekal Pulang yang sah | Jumlah jemaah dengan kwitansi terverifikasi yang mengklaim sesi | Dicatat manual oleh Deru, tanpa data pribadi di repo |

**Tidak diukur:** kualitas ibadah, kekhusyukan, atau perbandingan kesalehan. Engagement di konten duka tidak dijadikan target.

### Cara membandingkan
- Ambil baseline tepat sebelum perubahan tayang (daftar metrik di audit bagian 3).
- Bandingkan periode yang sama panjang (misalnya 28 hari) dan sumber trafik yang sama.
- Tulis hipotesis sebelum menguji, contoh: "Hook berupa pertanyaan menaikkan simpan dibanding hook pernyataan."
- Catat keterbatasan: trafik masih kecil, musim (Ramadhan, liburan sekolah) memengaruhi angka, dan satu konten bukan bukti.
- Link dari sosmed memakai UTM sesuai `panduan/link-utm-sosmed.md`, dengan `utm_content` = ID konten (contoh `cr-p01`).

## 9. Integrasi
- **Situs:** perubahan copy dan struktur dikerjakan di branch terpisah dan baru tayang setelah Deru setuju. Perubahan visual besar (CSS baru, menu, tata letak) selalu diajukan sebagai usulan dulu.
- **SEO/GEO/AEO:** satu halaman satu niat. Cerita memperkuat halaman panduan lewat seksi "cerita kami" dan link, bukan menggantikan jawaban. Data terstruktur hanya untuk isi yang terlihat. `llms.txt` dan `sitemap.xml` diperbarui untuk halaman cerita yang tayang.
- **Sistem sosial media:** pilar konten di `personal-branding-solopreneur` tetap berlaku. Format bagian 5 dipetakan ke pilar:
  Cerita perjalanan (sekitar 35%) = Surat untuk Tanah Suci dan Satu Menit di Tanah Suci; Panduan dan persiapan (30%) = Sebelum Berangkat;
  Rencana dan keuangan (20%) = Sebelum Berangkat versi menabung; Di balik layar dan ajakan (15%) = Setelah Pulang dan info mitra dengan disclosure.
  Ritme mengikuti waktu Deru (sekitar 15 jam per minggu): satu sesi rekam dipotong menjadi beberapa format.
- **Bekal Pulang:** boleh muncul di format Setelah Pulang dan di konten "siap berangkat". Tidak muncul di konten ibadah, duka, dan menabung (sama dengan aturan `.bp-sorot` di `panduan/bekal-pulang-aktivasi.md`).
- **Produksi:** naskah dan aset pilot disimpan di repo (folder yang disepakati Deru). Tidak ada posting, penjadwalan, iklan, atau API berbayar tanpa persetujuan eksplisit Deru.

## 10. Keterbatasan
- Prinsip di SOP ini hipotesis. Tidak ada jaminan viral, ranking, atau dikutip AI.
- Skor rubrik bersifat penilaian. Dua penilai bisa berbeda, jadi skor dari Deru yang dipakai.
- SOP ini ditinjau ulang setelah pilot 30 hari selesai (lihat `panduan/pilot-konten-30-hari.md` bagian 5).
