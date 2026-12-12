# =====================================================
# cek-situs.ps1 - pemeriksaan lokal folder web/ sebelum upload (tanpa install apa pun)
#
# Cara pakai (dari folder cerita-rihlah):
#   powershell -ExecutionPolicy Bypass -File .\cek-situs.ps1
#
# Yang dicek di tiap halaman (index.html + 404.html, kecuali cerita/_template):
#   1. Tepat satu <h1>, ada <title>, meta description, dan canonical yang cocok dengan alamatnya
#   2. Semua blok JSON-LD bisa dibaca (tidak ada koma nyasar)
#   3. FAQ di halaman SAMA PERSIS dengan FAQPage di JSON-LD (pertanyaan + jawaban)
#   4. Link internal (href/src) menuju file yang ada, termasuk #anchor
#   5. Tidak ada teks GANTI yang tampil
#   6. sitemap.xml: semua URL ada filenya, dan semua halaman terindeks masuk sitemap
# Info (tidak menggagalkan): jumlah em dash / en dash di teks tampil (aturan gaya untuk teks baru).
#
# Hasil: daftar MASALAH (exit 1) atau "LULUS" (exit 0). Script ini TIDAK mengubah file apa pun.
# =====================================================
$ErrorActionPreference = "Stop"
$web  = Join-Path $PSScriptRoot "web"
$utf8 = New-Object System.Text.UTF8Encoding $false
$domain = "https://ceritarihlah.com/"
$masalah = New-Object System.Collections.ArrayList
$info    = New-Object System.Collections.ArrayList

function Tambah-Masalah($file, $pesan) { [void]$masalah.Add([pscustomobject]@{ File = $file; Masalah = $pesan }) }

# Teks polos: buang tag, decode entity (&amp; dst.), rapikan spasi
function Get-TeksPolos([string]$html) {
  $t = [regex]::Replace($html, '(?s)<[^>]+>', ' ')
  $t = [System.Net.WebUtility]::HtmlDecode($t)
  $t = [regex]::Replace($t, '\s+', ' ')
  $t = [regex]::Replace($t, '\s+([.,;:!?)])', '$1')   # "<a>teks</a>." jangan jadi "teks ."
  $t = [regex]::Replace($t, '\(\s+', '(')
  return $t.Trim()
}

# Cari semua objek FAQPage di hasil ConvertFrom-Json (bisa di @graph atau array)
function Find-FaqPage($obj) {
  $hasil = @()
  if ($null -eq $obj) { return $hasil }
  if ($obj -is [System.Array]) { foreach ($o in $obj) { $hasil += Find-FaqPage $o }; return $hasil }
  if ($obj -is [System.Management.Automation.PSCustomObject]) {
    if ($obj.'@type' -eq 'FAQPage') { $hasil += $obj }
    foreach ($p in $obj.PSObject.Properties) {
      if ($p.Value -is [System.Array] -or $p.Value -is [System.Management.Automation.PSCustomObject]) { $hasil += Find-FaqPage $p.Value }
    }
  }
  return $hasil
}

# Daftar halaman
$halaman = Get-ChildItem $web -Recurse -File -Filter *.html |
  Where-Object { $_.FullName -notmatch '\\cerita\\_template\\' -and ($_.Name -eq 'index.html' -or $_.Name -eq '404.html') }

# Simpan id tiap file untuk cek #anchor
$idCache = @{}
function Get-Ids($path) {
  if (-not $idCache.ContainsKey($path)) {
    $isi = [IO.File]::ReadAllText($path, $utf8)
    $ids = @{}
    foreach ($m in [regex]::Matches($isi, '\sid="([^"]+)"')) { $ids[$m.Groups[1].Value] = $true }
    $idCache[$path] = $ids
  }
  return $idCache[$path]
}

$indexable = @()
foreach ($f in $halaman) {
  $rel = $f.FullName.Substring($web.Length + 1).Replace('\', '/')
  $mentah = [IO.File]::ReadAllText($f.FullName, $utf8)
  $isi = [regex]::Replace($mentah, '(?s)<!--.*?-->', '')   # komentar HTML diabaikan
  $noindex = $isi -match '<meta name="robots" content="noindex'

  # ---- 1. Struktur dasar ----
  $nH1 = ([regex]::Matches($isi, '<h1[\s>]')).Count
  if ($nH1 -ne 1) { Tambah-Masalah $rel "jumlah <h1> = $nH1 (harus 1)" }
  if ($isi -notmatch '<title>[^<]+</title>') { Tambah-Masalah $rel "tidak ada <title>" }
  if ($f.Name -eq 'index.html') {
    if ($isi -notmatch '<meta name="description" content="[^"]+"') { Tambah-Masalah $rel "tidak ada meta description" }
    $dir = if ($rel -eq 'index.html') { '' } else { $rel.Substring(0, $rel.Length - 'index.html'.Length) }
    $harap = $domain + $dir
    $mc = [regex]::Match($isi, '<link rel="canonical" href="([^"]+)"')
    if (-not $mc.Success) { Tambah-Masalah $rel "tidak ada canonical" }
    elseif ($mc.Groups[1].Value -ne $harap) { Tambah-Masalah $rel ("canonical " + $mc.Groups[1].Value + " (harusnya " + $harap + ")") }
    if (-not $noindex) { $indexable += $harap }
  }

  # ---- 2 + 3. JSON-LD dan FAQ ----
  $faqLd = @()
  foreach ($m in [regex]::Matches($isi, '(?s)<script type="application/ld\+json">(.*?)</script>')) {
    try { $obj = $m.Groups[1].Value | ConvertFrom-Json; $faqLd += Find-FaqPage $obj }
    catch { Tambah-Masalah $rel ("JSON-LD tidak bisa dibaca: " + $_.Exception.Message.Split("`n")[0]) }
  }
  $faqHtml = @()
  foreach ($m in [regex]::Matches($isi, '(?s)<details[^>]*>\s*<summary[^>]*>(.*?)</summary>(.*?)</details>')) {
    $faqHtml += [pscustomobject]@{ T = (Get-TeksPolos $m.Groups[1].Value); J = (Get-TeksPolos $m.Groups[2].Value) }
  }
  foreach ($fp in $faqLd) {
    foreach ($q in @($fp.mainEntity)) {
      $nama = Get-TeksPolos ([string]$q.name)
      $jawab = Get-TeksPolos ([string]$q.acceptedAnswer.text)
      $cocok = $faqHtml | Where-Object { $_.T -eq $nama }
      if (-not $cocok) { Tambah-Masalah $rel ("FAQ JSON-LD tanpa pasangan di halaman: " + $nama) }
      elseif (-not ($cocok | Where-Object { $_.J -eq $jawab })) { Tambah-Masalah $rel ("jawaban FAQ beda dengan JSON-LD: " + $nama) }
    }
  }

  # ---- 4. Link internal ----
  foreach ($m in [regex]::Matches($isi, '(?:href|src)="([^"]*)"')) {
    $u = [System.Net.WebUtility]::HtmlDecode($m.Groups[1].Value)
    if ($u -eq '' -or $u -eq '#' -or $u -match '^(mailto:|tel:|javascript:|data:)') { continue }
    if ($u -match '^https?://') {
      if ($u.StartsWith($domain)) { $u = '/' + $u.Substring($domain.Length) } else { continue }
    }
    $frag = ''
    if ($u.Contains('#')) { $frag = $u.Substring($u.IndexOf('#') + 1); $u = $u.Substring(0, $u.IndexOf('#')) }
    if ($u.Contains('?')) { $u = $u.Substring(0, $u.IndexOf('?')) }
    if ($u -eq '') { $target = $f.FullName }
    else {
      $basis = if ($u.StartsWith('/')) { $web } else { $f.DirectoryName }
      $target = [IO.Path]::GetFullPath((Join-Path $basis ($u.TrimStart('/').Replace('/', '\'))))
      if (Test-Path $target -PathType Container) { $target = Join-Path $target 'index.html' }
    }
    if (-not (Test-Path $target -PathType Leaf)) { Tambah-Masalah $rel ("link rusak: " + $m.Groups[1].Value); continue }
    if ($frag -ne '' -and $target -like '*.html') {
      if (-not (Get-Ids $target).ContainsKey($frag)) { Tambah-Masalah $rel ("anchor tidak ada: " + $m.Groups[1].Value) }
    }
  }

  # ---- 5. GANTI tampil ----
  if ($f.FullName -notmatch '\\cerita\\_template\\' -and ([regex]::Matches($isi, 'GANTI')).Count -gt 0) { Tambah-Masalah $rel "masih ada teks GANTI yang tampil" }

  # ---- Info: em dash / en dash di teks tampil ----
  $tampil = [regex]::Replace($isi, '(?s)<(script|style)[^>]*>.*?</\1>', ' ')
  $tampil = [System.Net.WebUtility]::HtmlDecode([regex]::Replace($tampil, '(?s)<[^>]+>', ' '))
  $pola = "[" + [char]0x2013 + [char]0x2014 + "]"   # en dash + em dash (ditulis pakai kode, supaya aman di PowerShell 5.1)
  $nDash = ([regex]::Matches($tampil, $pola)).Count
  if ($nDash -gt 0) { [void]$info.Add([pscustomobject]@{ File = $rel; 'Dash di teks tampil' = $nDash }) }
}

# ---- 6. Sitemap ----
$peta = [IO.File]::ReadAllText((Join-Path $web 'sitemap.xml'), $utf8)
$locs = @([regex]::Matches($peta, '<loc>([^<]+)</loc>') | ForEach-Object { $_.Groups[1].Value })
foreach ($loc in $locs) {
  $p = Join-Path $web ($loc.Substring($domain.Length).Replace('/', '\'))
  if (-not (Test-Path (Join-Path $p 'index.html'))) { Tambah-Masalah 'sitemap.xml' ("URL tanpa file: " + $loc) }
}
foreach ($u in $indexable) { if ($locs -notcontains $u) { Tambah-Masalah 'sitemap.xml' ("halaman terindeks belum masuk sitemap: " + $u) } }

# ---- Laporan ----
Write-Host ("`nHalaman dicek: {0} | URL di sitemap: {1}" -f $halaman.Count, $locs.Count) -ForegroundColor Cyan
if ($info.Count) {
  Write-Host "`nInfo (tidak menggagalkan): em/en dash di teks tampil. Teks BARU tidak boleh menambah angka ini." -ForegroundColor DarkYellow
  $info | Format-Table -AutoSize | Out-String | Write-Host
}
if ($masalah.Count) {
  Write-Host ("MASALAH: {0}" -f $masalah.Count) -ForegroundColor Red
  $masalah | Format-Table -AutoSize -Wrap | Out-String -Width 200 | Write-Host
  exit 1
}
Write-Host "LULUS: struktur, JSON-LD, FAQ, link internal, GANTI, dan sitemap bersih.`n" -ForegroundColor Green
exit 0
