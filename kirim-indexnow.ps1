# Kirim URL ke IndexNow (Bing, Yandex, dll.) supaya halaman baru/berubah cepat di-crawl.
# Pakai SETELAH upload ke cPanel.
#   Semua URL di sitemap:   powershell -ExecutionPolicy Bypass -File .\kirim-indexnow.ps1
#   URL tertentu saja:      powershell -ExecutionPolicy Bypass -File .\kirim-indexnow.ps1 -Url https://ceritarihlah.com/umroh/
param([string[]]$Url)

$key  = "b9340d803c0441a993b8702b3b16967b"   # sama dengan nama & isi file web\<key>.txt (JANGAN dihapus)
$root = Split-Path -Parent $MyInvocation.MyCommand.Path

# Tanpa -Url: ambil semua <loc> dari sitemap.xml
if (-not $Url) {
  $isi = Get-Content (Join-Path $root "web\sitemap.xml") -Raw -Encoding UTF8
  $Url = [regex]::Matches($isi, '<loc>([^<]+)</loc>') | ForEach-Object { $_.Groups[1].Value }
}

$body = @{ host = "ceritarihlah.com"; key = $key; keyLocation = "https://ceritarihlah.com/$key.txt"; urlList = @($Url) } | ConvertTo-Json
try {
  $r = Invoke-WebRequest -Uri "https://api.indexnow.org/indexnow" -Method Post -Body $body -ContentType "application/json; charset=utf-8" -UseBasicParsing
  Write-Host "IndexNow: $($r.StatusCode) untuk $(@($Url).Count) URL (200/202 = diterima)" -ForegroundColor Green
} catch {
  Write-Host "IndexNow gagal: $($_.Exception.Message)" -ForegroundColor Red
}
