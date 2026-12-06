# Server preview lokal untuk folder web/ (tanpa install apa pun)
# Cara pakai:  powershell -ExecutionPolicy Bypass -File .\preview.ps1
# Lalu buka:   http://localhost:8080   (stop: Ctrl+C)

$port = 8080
$root = Join-Path $PSScriptRoot "web"
$mime = @{
  ".html" = "text/html; charset=utf-8"; ".css" = "text/css"; ".js" = "application/javascript"
  ".png" = "image/png"; ".jpg" = "image/jpeg"; ".jpeg" = "image/jpeg"; ".svg" = "image/svg+xml"
  ".webp" = "image/webp"; ".ico" = "image/x-icon"; ".xml" = "application/xml"; ".txt" = "text/plain; charset=utf-8"; ".xlsx" = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
}

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$port/")
$listener.Start()
Write-Host "Preview jalan di http://localhost:$port  (Ctrl+C untuk berhenti)"

try {
  while ($listener.IsListening) {
    $ctx = $listener.GetContext()
    $path = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath).TrimStart("/")
    $file = Join-Path $root $path
    # Folder → cari index.html di dalamnya (meniru perilaku hosting)
    if (Test-Path $file -PathType Container) { $file = Join-Path $file "index.html" }

    if (Test-Path $file -PathType Leaf) {
      $bytes = [IO.File]::ReadAllBytes($file)
      $ext = [IO.Path]::GetExtension($file).ToLower()
      $ctx.Response.ContentType = if ($mime[$ext]) { $mime[$ext] } else { "application/octet-stream" }
      $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length)
    } else {
      # Nggak ketemu → tampilkan 404.html (meniru ErrorDocument di .htaccess)
      $ctx.Response.StatusCode = 404
      $page = Join-Path $root "404.html"
      if (Test-Path $page) {
        $bytes = [IO.File]::ReadAllBytes($page)
        $ctx.Response.ContentType = $mime[".html"]
        $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length)
      }
    }
    $ctx.Response.Close()
  }
} finally {
  $listener.Stop()
}
