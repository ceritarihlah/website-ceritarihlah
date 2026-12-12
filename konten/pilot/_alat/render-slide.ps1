# Render slide HTML (konten/pilot/...) jadi PNG pakai Chrome headless. Tidak perlu install apa pun.
# Contoh:
#   powershell -ExecutionPolicy Bypass -File .\konten\pilot\_alat\render-slide.ps1 -Html .\konten\pilot\CR-P03\slide.html -Jumlah 7
#   powershell -ExecutionPolicy Bypass -File .\konten\pilot\_alat\render-slide.ps1 -Html .\konten\pilot\CR-P01\slide.html -Jumlah 2 -Tinggi 1920
# Hasil: <folder html>\<Awalan>-01.png, -02.png, dst. (PNG lama dengan nama sama ditimpa.)
param(
  [Parameter(Mandatory = $true)][string]$Html,
  [Parameter(Mandatory = $true)][int]$Jumlah,
  [int]$Lebar = 1080,
  [int]$Tinggi = 1350,
  [string]$Awalan = "slide"
)

$chrome = "C:\Program Files\Google\Chrome\Application\chrome.exe"
if (-not (Test-Path $chrome)) { Write-Error "Chrome tidak ditemukan di $chrome"; exit 1 }

$pathHtml = (Resolve-Path $Html).Path
$folder = Split-Path $pathHtml -Parent
# Profil terpisah supaya tidak bentrok dengan Chrome yang sedang dibuka
$profil = Join-Path $env:TEMP "cr-render-chrome"
$urlDasar = ([System.Uri]$pathHtml).AbsoluteUri

Add-Type -AssemblyName System.Drawing
for ($i = 1; $i -le $Jumlah; $i++) {
  $out = Join-Path $folder ("{0}-{1:D2}.png" -f $Awalan, $i)
  $url = "$urlDasar#$i"
  # virtual-time-budget memberi waktu font Google termuat sebelum screenshot
  & $chrome --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 `
    "--user-data-dir=$profil" "--window-size=$Lebar,$Tinggi" --virtual-time-budget=8000 `
    "--screenshot=$out" $url 2>$null | Out-Null
  if (Test-Path $out) {
    $img = [System.Drawing.Image]::FromFile($out)
    Write-Output ("{0}  {1}x{2}" -f (Split-Path $out -Leaf), $img.Width, $img.Height)
    $img.Dispose()
  } else {
    Write-Output ("GAGAL: {0}" -f (Split-Path $out -Leaf))
  }
}
