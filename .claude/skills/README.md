# Skill project Cerita Rihlah

Skill = **langkah kerja** untuk satu jenis tugas yang sering diulang.
Bedanya dengan `CLAUDE.md`:

| | Isinya | Kapan dibaca Claude |
|---|---|---|
| `CLAUDE.md` | Fakta & keputusan project (brand, status, antrean) | Selalu, tiap sesi |
| Skill | Cara mengerjakan satu tugas, langkah demi langkah | Hanya saat tugasnya muncul |

Jadi: fakta yang bisa berubah (harga, antrean, nomor izin) tetap di `CLAUDE.md`.
Skill cukup bilang "lihat CLAUDE.md bagian X".

## Skill yang sudah ada

| Skill | Dipakai untuk |
|---|---|
| `bahasa-indonesia-plain` | **Standar wajib untuk semua tulisan bahasa Indonesia**: bahasa polos, EYD, bahasa inklusif, dan review akhir RASA (Ritmis, Akurat, Sarat Makna, Alami). Karya Prasaja (gist orepras), dipasang 11 Des 2026; jangan diedit, atribusi di `SUMBER.md`. Penyesuaian proyek: `panduan/standar-editorial-bahasa.md` |
| `halaman-baru` | Bikin halaman/artikel baru di `web/` sesuai pola situs |
| `upload-situs` | Bikin ZIP, upload ke cPanel, cek setelah tayang, kirim IndexNow |
| `request-indexing` | Minta Google mengindeks ulang URL lewat Search Console |
| `doc-coauthoring` | Menulis bareng secara terstruktur (gali konteks → brainstorm & tulis per bagian → reader testing dengan Claude baru tanpa konteks). Di project ini dipakai untuk: (1) menggali cerita asli Deru/Desi untuk seksi "cerita kami" yang masih disembunyikan, (2) reader test halaman dengan 10 pertanyaan target AEO (`riset/aeo-baseline-*.md`). Dari github.com/anthropics/skills, dipasang 9 Des 2026; jangan diedit |
| `humanizer` | Membersihkan teks yang terdengar "AI banget" (dari github.com/blader/humanizer, MIT, v4.0.0, dipasang 9 Des 2026; jangan diedit supaya bisa diperbarui dari sumbernya) |

## Urutan kerja tulisan bahasa Indonesia (wajib)
1. Fakta dan brief (`CLAUDE.md`, `riset/`).
2. Struktur: `halaman-baru` (situs, SEO/GEO/AEO), `storytelling-konten-brand` (sosmed), `personal-branding-solopreneur` (positioning), `doc-coauthoring` (cerita asli). Baca dengan lensa STOP-STAY-FEEL-FINISH-SEND dan peta narasi di `panduan/storytelling-engine.md` (SOP Storytelling Engine v1.0, sejak 12 Des 2026).
3. Tulis dengan `bahasa-indonesia-plain`.
4. Buang pola AI dengan `humanizer`.
5. Review akhir RASA, lalu cek aset SEO (FAQ = JSON-LD, kata kunci, title/meta).
6. Gerbang rilis: rubrik storytelling 100 poin (SOP bagian 6), lalu untuk situs `cek-situs.ps1` harus LULUS.

Pilot konten sosmed 30 hari (draf, belum diposting): `panduan/pilot-konten-30-hari.md`.

Kalau aturan bertabrakan, ikuti urutan prioritas dan tabel konflik di `panduan/standar-editorial-bahasa.md`.
Konten situs yang sudah tayang hanya diubah atas instruksi Deru.

## Cara pakai
- Ketik `/nama-skill` di Claude Code, misalnya `/request-indexing`.
- Atau minta biasa ("lanjut indexing"): Claude memilih skill dari kalimat `description`.
- Kalau skill baru belum muncul, tutup lalu buka lagi sesi Claude Code.

## Cara bikin skill baru
1. Bikin folder `.claude/skills/<nama-skill>/` (huruf kecil, pakai tanda `-`).
2. Isi file `SKILL.md` dengan template di bawah.
3. Atau tinggal bilang ke Rupajaya: "bikinin skill untuk ...".

```markdown
---
name: nama-skill
description: Pakai saat ... (tulis kapan skill ini dipakai + kata kunci yang biasa diucapkan, misalnya "lanjut indexing").
---

# Judul skill

## Kapan dipakai
- ...

## Langkah
1. ...
2. ...

## Jangan
- ...

## Setelah selesai
- Catat yang berubah di CLAUDE.md, commit pakai file pesan (`git commit -F`).
```

Tips:
- `description` paling penting: dari situ Claude memutuskan kapan skill dipakai.
- Tulis langkah yang konkret (nama file, perintah, tombol), bukan nasihat umum.
- Kalau ada pelajaran baru saat mengerjakan tugas, tambahkan ke skill-nya.
