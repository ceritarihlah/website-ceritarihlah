# Link UTM untuk sosmed Cerita Rihlah

Tujuan: di GA4 kelihatan pengunjung datang dari platform & konten mana, lalu
berapa yang klik WhatsApp, pakai kalkulator, atau ambil template.

Dibuat 7 Des 2026. Semua link sudah dicek: halaman tujuannya ada (200).

## Aturan penamaan (jangan diubah-ubah, biar laporan GA4 rapi)

| Parameter | Isi | Contoh |
|---|---|---|
| `utm_source` | platform, huruf kecil | `instagram`, `threads`, `tiktok`, `youtube`, `facebook`, `whatsapp` |
| `utm_medium` | jenis tempat link | `bio`, `post`, `story`, `reels`, `video`, `status`, `broadcast`, `chat` |
| `utm_campaign` | topik/halaman tujuan | `profil`, `celengan-rindu`, `kalkulator`, `cerita`, `paket` |
| `utm_content` (opsional) | penanda konten tertentu | `cerita-1`, `reels-koper`, `2026-12-08` |

Huruf kecil semua, pakai tanda hubung, tanpa spasi.

## 1. Link di bio (pasang sekali)

| Platform | Link |
|---|---|
| Instagram | https://ceritarihlah.com/?utm_source=instagram&utm_medium=bio&utm_campaign=profil |
| Threads | https://ceritarihlah.com/?utm_source=threads&utm_medium=bio&utm_campaign=profil |
| TikTok | https://ceritarihlah.com/?utm_source=tiktok&utm_medium=bio&utm_campaign=profil |
| YouTube | https://ceritarihlah.com/?utm_source=youtube&utm_medium=bio&utm_campaign=profil |
| Facebook | https://ceritarihlah.com/?utm_source=facebook&utm_medium=bio&utm_campaign=profil |
| WhatsApp Business (profil) | https://ceritarihlah.com/?utm_source=whatsapp&utm_medium=bio&utm_campaign=profil |
| Halaman lynk.id (tombol "Website") | https://ceritarihlah.com/?utm_source=lynkid&utm_medium=bio&utm_campaign=profil |

Kalau bio Instagram/TikTok pakai halaman lynk.id, tambahkan tombol "Website" di
lynk.id dengan link baris terakhir di atas.

## 2. Link siap pakai per topik (untuk caption, story, deskripsi video)

Ganti `instagram`/`story` sesuai tempat postingnya.

| Topik konten | Link |
|---|---|
| Nabung umroh / template | https://ceritarihlah.com/celengan-rindu/?utm_source=instagram&utm_medium=story&utm_campaign=celengan-rindu |
| Hitung tabungan | https://ceritarihlah.com/kalkulator-tabungan-umroh/?utm_source=instagram&utm_medium=story&utm_campaign=kalkulator |
| Cerita perjalanan | https://ceritarihlah.com/cerita/?utm_source=instagram&utm_medium=post&utm_campaign=cerita |
| Paket & cara daftar | https://ceritarihlah.com/umroh/?utm_source=instagram&utm_medium=story&utm_campaign=paket |
| Biaya umroh | https://ceritarihlah.com/biaya-umroh/?utm_source=instagram&utm_medium=post&utm_campaign=biaya |
| Cek travel resmi | https://ceritarihlah.com/cek-travel-umroh-resmi/?utm_source=instagram&utm_medium=post&utm_campaign=cek-travel |
| Perlengkapan / koper | https://ceritarihlah.com/perlengkapan-umroh/?utm_source=instagram&utm_medium=reels&utm_campaign=perlengkapan |
| Umroh pertama kali | https://ceritarihlah.com/umroh-pertama-kali/?utm_source=instagram&utm_medium=post&utm_campaign=pertama-kali |
| Syarat dokumen umroh | https://ceritarihlah.com/syarat-umroh/?utm_source=instagram&utm_medium=post&utm_campaign=syarat |
| Umroh orang tua / lansia | https://ceritarihlah.com/umroh-lansia/?utm_source=instagram&utm_medium=post&utm_campaign=lansia |
| Doa & manasik | https://ceritarihlah.com/manasik-umroh/?utm_source=instagram&utm_medium=post&utm_campaign=manasik |
| Bekal Pulang (bonus jamaah) | https://ceritarihlah.com/bekal-pulang/?utm_source=instagram&utm_medium=post&utm_campaign=bekal-pulang |

Contoh WhatsApp broadcast / status:
https://ceritarihlah.com/kalkulator-tabungan-umroh/?utm_source=whatsapp&utm_medium=broadcast&utm_campaign=kalkulator

## 3. Catatan

- Satu konten = satu halaman tujuan yang sesuai topiknya, bukan selalu beranda.
- Link lynk.id produk template (https://lynk.id/ceritarihlah/wz2d8g0gxer2) tidak
  terbaca GA4 situs ini; penjualannya dilihat di dashboard lynk.id. Supaya GA4
  tetap mencatat, arahkan sosmed ke /celengan-rindu/ (link di atas), lalu
  pengunjung klik tombol ke lynk.id (tercatat sebagai event `unduh_template`).
- Link panjang boleh dipendekkan (misal bit.ly), asalkan link tujuannya yang
  berisi UTM.
- Laporan di GA4: Reports > Acquisition > Traffic acquisition, ganti dimensi ke
  "Session source / medium" atau "Session campaign".
