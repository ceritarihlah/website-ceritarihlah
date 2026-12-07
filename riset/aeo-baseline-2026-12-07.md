# Baseline SEO/AEO Cerita Rihlah — 7 Desember 2026

Titik nol, diambil di hari yang sama noindex dicabut & sitemap dikirim. Ulangi tiap bulan
(berikutnya: **7 Januari 2027**) dengan pertanyaan & cara yang sama, lalu bandingkan.

## Cara ukur
- Google Search, `hl=id&gl=id`, dari Chrome Deru (akun login → hasil bisa sedikit dipersonalisasi).
- Dicatat: ada **Ringkasan AI** atau tidak, posisi ceritarihlah.com di hasil organik (null = tidak ada di halaman 1), 5 domain teratas.
- ChatGPT & Perplexity **belum** dites (butuh dicek manual/akun). Tambahkan kolomnya di pengecekan Januari.

## Hasil Google (7 Des 2026)

| # | Pertanyaan | Ringkasan AI | Posisi kita | 5 domain teratas |
|---|---|---|---|---|
| 1 | nabung umroh per bulan berapa | – | – | bankbsi.co.id, cimbniaga.co.id, jejakimani.com, stik-ptik.ac.id, annisatravel.com |
| 2 | berapa lama nabung untuk umroh | – | – | pegadaian.co.id, rahmahtravel.id, jago.com, rihlahtourtravel.co.id, bankbsi.co.id |
| 3 | cara cek travel umroh resmi | ✅ | – | jejakimani.com, almaliktravel.com, siskopatuh.haji.go.id, afitour.co.id, instagram.com |
| 4 | ppiu adalah dan cara ceknya | – | – | jejakimani.com, almaliktravel.com, israamanahinternasional.com, instagram.com, maheertravelindo.com |
| 5 | biaya umroh 2027 | ✅ | – | rahmahtravel.id, kelanaharamain.id, dreamtour.co, razektour.com, daurohtravel.com |
| 6 | biaya umroh ramadhan 2027 | – | – | khazzanahumrohhaji.com, wipatour.co.id, afitour.co.id, labbaika.co.id, rahmahtravel.id |
| 7 | umroh mandiri atau lewat travel | – | – | afitour.co.id, instagram.com, detik.com, faaza.travel, cahayatour.com |
| 8 | persiapan umroh pertama kali | ✅ | – | megasyariah.co.id, jannahfirdaus.com, bankmuamalat.co.id, cbnfoundation.id, rabbanitour.com |
| 9 | umroh 9 hari atau 12 hari | ✅ | – | rahmahtravel.id, darmawisataindonesia.co.id, maheertravelindo.com, samiratravel.co.id, haqeemtravel.co.id |
| 10 | umrohkan orang tua dulu atau diri sendiri | ✅ | – | tirto.id, alfauzigroup.com, instagram.com, youtube.com, jmitourstravel.com |
| – | *cerita rihlah (brand)* | – | **#1** | ceritarihlah.com, alkanews.com, khazanah.republika.co.id, id.wikipedia.org, instagram.com |

**Ringkasan:** 0/10 pertanyaan target menampilkan kita (wajar: situs baru dibuka untuk Google hari ini).
Pencarian brand "cerita rihlah" sudah #1, tapi judul yang tampil masih dari situs LAMA
("Sahabat Safar & Kurasi Paket Umrah Terpercaya", plus halaman "Contact"). Akan berganti setelah Google crawl ulang.

## Catatan pesaing
- Hasil didominasi **bank syariah** (BSI, CIMB, Muamalat, Mega Syariah, Pegadaian, Jago) untuk topik nabung, dan **situs travel** untuk biaya/syarat. Situs cerita pribadi hampir tidak ada → celah untuk konten pengalaman asli.
- 5/10 pertanyaan memunculkan **Ringkasan AI** Google: format jawaban-dulu + FAQ kita sudah sesuai untuk dikutip.
- `khazzanahumrohhaji.com` (#1 untuk "biaya umroh ramadhan 2027") bukan situs resmi khazzanahtours.com: kemungkinan situs agen/mitra lain. Pantau; jangan disebut atau dilawan di konten.
- `siskopatuh.haji.go.id` muncul untuk cek travel resmi: pastikan /cek-travel-umroh-resmi/ tetap menautkan kanal resmi.

## Teknis (PageSpeed Insights, mobile, 7 Des 2026)
| Halaman | Performance | Accessibility | Best Practices | SEO |
|---|---|---|---|---|
| Beranda | 99 | 93 | 100 | 100 |
| /umroh/ | 98 | 93 | 100 | 100 |

/umroh/: FCP 1,5 dtk · LCP 1,5 dtk · TBT 0 ms · CLS 0 · Speed Index 3,8 dtk.
Temuan aksesibilitas (kontras teks emas kecil, heading footer h4) sudah diperbaiki di commit 4e34c07 (style.css?v=20261207).
Setelah upload (7 Des 2026, 19.05): Beranda mobile = **99 / 100 / 100 / 100**.
Sisa saran performa: Google Fonts render-blocking (dampak kecil, skor sudah ≥98).
