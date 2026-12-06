# Tutorial Setup MailerLite untuk Celengan Rindu

Ditulis 6 Des 2026. Tampilan MailerLite bisa sedikit beda, cari menu dengan nama yang mirip.
Target: form di ceritarihlah.com/celengan-rindu/ tersambung **paling lambat 20 Des 2026**
(approval akun + autentikasi domain bisa makan 1–3 hari).

---

## Langkah 0 — Bikin email domain dulu (di cPanel, ±10 menit)
MailerLite **tidak menyarankan** Gmail sebagai pengirim. Email dari Gmail lewat MailerLite gampang masuk spam / ditolak.
Jadi bikin alamat seperti `halo@ceritarihlah.com`.

1. Login cPanel → cari **Email Accounts** → **+ Create**.
2. Domain: `ceritarihlah.com`, Username: `halo` (atau `deru`), buat password kuat → **Create**.
3. Tes: buka **Check Email** (Roundcube) → kirim email ke Gmail kamu, lalu balas dari Gmail. Kalau dua-duanya masuk, beres.

> Ini cuma **menambah** akun email, aman. Jangan ubah apa pun di **Zone Editor → MX** kalau domain sudah punya email lain.

## Langkah 1 — Daftar akun MailerLite (±10 menit)
1. Buka https://www.mailerlite.com → **Sign up free**.
2. Daftar pakai email login (boleh Gmail untuk login) → verifikasi lewat email yang dikirim.
3. Isi profil dengan jujur dan lengkap (dipakai tim MailerLite buat approve akun):
   - Company/Brand: **Cerita Rihlah**
   - Website: **https://ceritarihlah.com**
   - Industri: Travel / Blog / Personal brand
   - Asal subscriber: *"Form di website saya sendiri, orang mendaftar sukarela untuk dapat template tabungan umroh gratis (double opt-in tidak wajib)."*
   - Jangan pilih "beli list" atau impor kontak dari luar.
4. Ajukan approval → hasilnya lewat email maks. 24 jam.
   Kalau ditolak, email berisi alasannya, perbaiki lalu ajukan ulang.

> Catatan: situs lama (GoWilds) masih tayang dan berantakan, ini bisa bikin reviewer ragu.
> Kalau ditolak dengan alasan website, balas email mereka dan jelaskan situs baru sedang dibangun.

## Langkah 2 — Autentikasi domain (±15 menit + tunggu DNS)
1. MailerLite → **Account settings → Domains** → **Add domain** → `ceritarihlah.com`.
2. MailerLite kasih 2 record DNS: **SPF** (TXT) dan **DKIM** (TXT). Biarkan tab ini terbuka.
3. cPanel → **Zone Editor** → `ceritarihlah.com` → **Manage**:
   - **DKIM**: **+ Add Record** → Type **TXT** → Name & Value **persis** dari MailerLite.
   - **SPF**: cari TXT yang isinya diawali `v=spf1` (biasanya sudah ada).
     **JANGAN bikin TXT SPF kedua.** Edit yang ada: tambahkan `include:_spf.mlsend.com`
     (atau nilai include dari MailerLite) sebelum `~all` / `-all`.
     Contoh: `v=spf1 +a +mx include:_spf.mlsend.com ~all`
   - Kalau belum ada DMARC: tambah TXT, Name `_dmarc`, Value `v=DMARC1; p=none;`
4. Balik ke MailerLite → **Check records**. Kalau belum hijau, tunggu 1–2 jam, cek lagi.
5. Screenshot halaman Zone Editor **sebelum** dan **sesudah** edit (buat jaga-jaga).

## Langkah 3 — Bikin custom field "rencana berangkat" (2 menit)
1. **Subscribers → Fields** → **Create field**.
2. Nama: `Rencana berangkat`, tipe **Text**.
3. Catat **key/tag**-nya (biasanya `rencana_berangkat`). Field `Name`, `Email`, `Phone` sudah ada bawaan.

## Langkah 4 — Bikin group (1 menit)
**Subscribers → Groups → Create group** → nama: `Celengan Rindu`.

## Langkah 5 — Bikin embedded form (5 menit)
1. **Forms → Embedded forms → Create embedded form**.
2. Nama: `Celengan Rindu - website`, group: **Celengan Rindu**.
3. Di editor, tambahkan field: **Name, Email, Phone, Rencana berangkat**. Tampilan nggak penting (kita pakai desain sendiri).
4. Settings form:
   - **Double opt-in: OFF** (biar template langsung terkirim; persetujuan sudah lewat centang di form kita).
   - Success: "Thank you" bawaan saja.
5. **Save** → buka tab **Embed** → pilih **HTML code** → **copy semua kodenya**.
6. **Kirim kode HTML itu ke Rupajaya.** Rupajaya ambil action URL + nama field dan sambungkan ke form situs.

## Langkah 6 — Automation email (nanti, setelah form nyambung)
1. **Automations → Create workflow** → trigger: **When subscriber joins group "Celengan Rindu"**.
2. Email 1 (langsung): link unduh template Excel.
   File Excel di-upload ke **File manager** MailerLite, atau ke situs (`/unduh/`). Rupajaya bisa siapkan halamannya.
3. Email 2–5 + delay sesuai rencana nurture (disclosure komisi di email hari ke-14).
4. Pengirim: `halo@ceritarihlah.com`, nama pengirim: `Deru dari Cerita Rihlah`.

## Batas paket gratis (cek ulang di halaman Pricing MailerLite)
Per pertengahan 2026, menurut beberapa sumber pihak ketiga: **250 subscriber, 2.500 email/bulan, 3 automation, 3 form**.
Hitungan kasar: 5 email nurture per orang → maks ±500 pendaftar baru per bulan (tapi total subscriber maks 250).
Kalau mendekati 250 subscriber, siap-siap upgrade ke paket berbayar atau rapikan subscriber yang tidak aktif.

## Yang dikirim ke Rupajaya
- [ ] Kode HTML embedded form (Langkah 5).
- [ ] Alamat email pengirim yang dipakai (mis. `halo@ceritarihlah.com`): ini juga jadi email kontak publik di situs.
- [ ] File `Template-Rencana-Umroh-Cerita-Rihlah.xlsx` (tidak ketemu di laptop, harusnya di folder `tabungan-umroh/`).
