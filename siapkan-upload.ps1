# =====================================================
# siapkan-upload.ps1 - bikin ZIP siap upload ke cPanel dari folder web/
#
# Cara pakai (dari folder cerita-rihlah):
#   Uji coba (subdomain percobaan, otomatis noindex):
#     powershell -ExecutionPolicy Bypass -File .\siapkan-upload.ps1 -Mode staging
#   Tayang (public_html ceritarihlah.com):
#     powershell -ExecutionPolicy Bypass -File .\siapkan-upload.ps1 -Mode produksi
#
# Hasil: dist\ceritarihlah-<mode>-<tanggal>.zip  (folder dist\ tidak masuk git)
# Script ini TIDAK menyentuh cPanel. Upload tetap manual oleh Deru.
# =====================================================
param(
  [Parameter(Mandatory = $true)][ValidateSet("staging", "produksi")][string]$Mode,
  [switch]$Paksa,   # produksi tetap dibuat walau masih ada GANTI (tidak disarankan)
  [switch]$Noindex,  # produksi + header noindex: tayang di domain utama tapi belum diindeks Google
  [switch]$BekalPulang  # ikutkan /bekal-pulang/ ke ZIP. JANGAN dipakai sebelum Khazzanah setuju (lihat panduan/bekal-pulang-aktivasi.md)
)
# Tayang + noindex boleh walau masih ada GANTI (Google tidak mengindeks placeholder)
if ($Mode -eq "produksi" -and $Noindex) { $Paksa = $true }

$ErrorActionPreference = "Stop"
$akar   = $PSScriptRoot
$web    = Join-Path $akar "web"
$dist   = Join-Path $akar "dist"
$utf8   = New-Object System.Text.UTF8Encoding $false   # UTF-8 tanpa BOM

# ---------- 1. Cek isi: GANTI yang masih TAMPIL di halaman (komentar HTML diabaikan) ----------
Write-Host "`n== Cek placeholder GANTI ==" -ForegroundColor Cyan
$masalah = @()
Get-ChildItem $web -Recurse -File -Include *.html, *.js, *.txt, *.xml |
  Where-Object { $_.FullName -notmatch '\\cerita\\_template\\' } |
  Where-Object { $BekalPulang -or $_.FullName -notmatch '\\bekal-pulang\\' } |
  ForEach-Object {
    $isi = [IO.File]::ReadAllText($_.FullName, $utf8)
    $isi = [regex]::Replace($isi, '(?s)<!--.*?-->', '')          # buang komentar HTML
    $n = ([regex]::Matches($isi, 'GANTI')).Count
    if ($n -gt 0) {
      $rel = $_.FullName.Substring($web.Length + 1)
      $masalah += [pscustomobject]@{ File = $rel; GANTI = $n }
    }
  }
if ($masalah.Count) { $masalah | Format-Table -AutoSize | Out-String | Write-Host } else { Write-Host "Bersih, tidak ada GANTI." -ForegroundColor Green }

# Halaman yang sengaja noindex (info saja)
Write-Host "== Halaman noindex ==" -ForegroundColor Cyan
Get-ChildItem $web -Recurse -Filter *.html | Where-Object {
  [IO.File]::ReadAllText($_.FullName, $utf8) -match '<meta name="robots" content="noindex"'
} | ForEach-Object { Write-Host ("  " + $_.FullName.Substring($web.Length + 1)) }

if ($Mode -eq "produksi" -and $masalah.Count -and -not $Paksa) {
  Write-Host "`nSTOP: masih ada GANTI yang tampil di halaman. Isi dulu, atau pakai -Paksa kalau memang sengaja." -ForegroundColor Red
  exit 1
}

# ---------- 2. Salin web/ ke folder sementara ----------
$tmp = Join-Path $env:TEMP ("ceritarihlah-" + $Mode + "-" + [guid]::NewGuid().ToString("N").Substring(0, 8))
Copy-Item $web $tmp -Recurse
$tmp = (Get-Item $tmp).FullName   # pakai path panjang (bukan 8.3), supaya nama file di ZIP benar
# Template cerita tidak perlu ikut ke server
Remove-Item (Join-Path $tmp "cerita\_template") -Recurse -Force -ErrorAction SilentlyContinue
# Bekal Pulang belum boleh tayang sampai Khazzanah setuju: jangan ikut ke server kecuali -BekalPulang
if (-not $BekalPulang) {
  Remove-Item (Join-Path $tmp "bekal-pulang") -Recurse -Force -ErrorAction SilentlyContinue
  Remove-Item (Join-Path $tmp "assets\css\bekal-pulang.css") -Force -ErrorAction SilentlyContinue
  Write-Host "Bekal Pulang TIDAK ikut ZIP (belum tayang)." -ForegroundColor Yellow
}

# ---------- 3. Khusus staging: .htaccess versi uji coba ----------
if ($Mode -eq "staging") {
  $ht = Join-Path $tmp ".htaccess"
  $isi = [IO.File]::ReadAllText($ht, $utf8)
  # Matikan paksa HTTPS + domain utama, supaya subdomain percobaan tidak dilempar ke ceritarihlah.com
  $isi = $isi.Replace("  RewriteCond %{HTTPS} off [OR]", "  # (staging) RewriteCond %{HTTPS} off [OR]")
  $isi = $isi.Replace("  RewriteCond %{HTTP_HOST} ^www\. [NC]", "  # (staging) RewriteCond %{HTTP_HOST} ^www\. [NC]")
  $isi = $isi.Replace("  RewriteRule ^ https://ceritarihlah.com%{REQUEST_URI} [L,R=301]", "  # (staging) RewriteRule ^ https://ceritarihlah.com%{REQUEST_URI} [L,R=301]")
  # Semua halaman noindex di alamat percobaan
  $isi = "# ===== VERSI STAGING: noindex, tanpa redirect ke domain utama =====`n" +
         "<IfModule mod_headers.c>`n  Header always set X-Robots-Tag `"noindex, nofollow`"`n</IfModule>`n`n" + $isi
  [IO.File]::WriteAllText($ht, $isi, $utf8)
  if ($isi -match '(?m)^\s*RewriteRule \^ https://ceritarihlah') { throw "Redirect domain utama belum termatikan di .htaccess staging." }
  Write-Host "`n.htaccess staging: noindex aktif, redirect ke domain utama dimatikan." -ForegroundColor Green
}

# ---------- 3b. Produksi + noindex: redirect HTTPS tetap aktif, tambah header noindex ----------
if ($Mode -eq "produksi" -and $Noindex) {
  $ht = Join-Path $tmp ".htaccess"
  $isi = "# ===== SEMENTARA: noindex sampai semua GANTI terisi. Hapus blok ini (atau upload ulang tanpa -Noindex) =====`n" +
         "<IfModule mod_headers.c>`n  Header always set X-Robots-Tag `"noindex`"`n</IfModule>`n`n" + [IO.File]::ReadAllText($ht, $utf8)
  [IO.File]::WriteAllText($ht, $isi, $utf8)
  Write-Host "`n.htaccess produksi: header noindex SEMENTARA aktif." -ForegroundColor Yellow
}

# ---------- 4. Bikin ZIP (pakai garis miring '/', supaya rapi saat di-Extract di cPanel) ----------
New-Item -ItemType Directory -Force $dist | Out-Null
$zip = Join-Path $dist ("ceritarihlah-" + $Mode + "-" + (Get-Date -Format "yyyyMMdd-HHmm") + ".zip")
if (Test-Path $zip) { Remove-Item $zip }
Add-Type -AssemblyName System.IO.Compression, System.IO.Compression.FileSystem
$jumlah = 0
$arsip = [IO.Compression.ZipFile]::Open($zip, [IO.Compression.ZipArchiveMode]::Create)
try {
  foreach ($f in Get-ChildItem $tmp -Recurse -File -Force) {
    $nama = $f.FullName.Substring($tmp.Length + 1).Replace('\', '/')
    [void][IO.Compression.ZipFileExtensions]::CreateEntryFromFile($arsip, $f.FullName, $nama, [IO.Compression.CompressionLevel]::Optimal)
    $jumlah++
  }
} finally { $arsip.Dispose() }
Remove-Item $tmp -Recurse -Force

Write-Host "`nSelesai: $zip" -ForegroundColor Green
Write-Host ("Isi: {0} file, {1:N0} KB" -f $jumlah, ((Get-Item $zip).Length / 1KB))
Write-Host "Langkah upload: lihat panduan\upload-cpanel.md`n"
