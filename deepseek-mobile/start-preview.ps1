param(
  [int]$Port = 4173,
  [switch]$NoBrowser
)

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$listener = $null
$activePort = $Port

for ($attempt = 0; $attempt -lt 20; $attempt += 1) {
  try {
    $candidate = [System.Net.Sockets.TcpListener]::new(
      [System.Net.IPAddress]::Any,
      $activePort
    )
    $candidate.Start()
    $listener = $candidate
    break
  } catch {
    if ($attempt -eq 19) {
      throw "Could not find an available local port."
    }
    $activePort += 1
  }
}

$url = "http://127.0.0.1:$activePort/"
$lanIp = $null
try {
  $lanIp = [System.Net.Dns]::GetHostAddresses([System.Net.Dns]::GetHostName()) |
    Where-Object {
      $_.AddressFamily -eq [System.Net.Sockets.AddressFamily]::InterNetwork -and
      -not $_.IPAddressToString.StartsWith('169.254.')
    } |
    Select-Object -First 1 -ExpandProperty IPAddressToString
} catch {
  $lanIp = $null
}
$lanUrl = if ($lanIp) { "http://${lanIp}:$activePort/" } else { $null }
Write-Host ""
Write-Host "DeepSeek mobile preview" -ForegroundColor Cyan
Write-Host "This PC: $url" -ForegroundColor Green
if ($lanUrl) {
  Write-Host "Phone (same Wi-Fi): $lanUrl" -ForegroundColor Yellow
  Write-Host "If the phone cannot open it, allow this app through Windows Firewall."
}
Write-Host "Close this window to stop the local server."
Write-Host ""

if (-not $NoBrowser) {
  Start-Process $url
}

function Get-ContentType([string]$Path) {
  switch ([System.IO.Path]::GetExtension($Path).ToLowerInvariant()) {
    '.html' { return 'text/html; charset=utf-8' }
    '.css' { return 'text/css; charset=utf-8' }
    '.js' { return 'application/javascript; charset=utf-8' }
    '.json' { return 'application/json; charset=utf-8' }
    '.svg' { return 'image/svg+xml' }
    '.png' { return 'image/png' }
    '.jpg' { return 'image/jpeg' }
    '.jpeg' { return 'image/jpeg' }
    '.webp' { return 'image/webp' }
    '.woff' { return 'font/woff' }
    '.woff2' { return 'font/woff2' }
    '.ttf' { return 'font/ttf' }
    default { return 'application/octet-stream' }
  }
}

function Send-Response($Stream, [int]$StatusCode, [string]$Reason, [string]$ContentType, [byte[]]$Body, [bool]$IncludeBody) {
  $header = "HTTP/1.1 $StatusCode $Reason`r`nContent-Type: $ContentType`r`nContent-Length: $($Body.Length)`r`nCache-Control: no-store`r`nConnection: close`r`n`r`n"
  $headerBytes = [System.Text.Encoding]::ASCII.GetBytes($header)
  $Stream.Write($headerBytes, 0, $headerBytes.Length)
  if ($IncludeBody -and $Body.Length -gt 0) {
    $Stream.Write($Body, 0, $Body.Length)
  }
}

try {
  while ($true) {
    $client = $listener.AcceptTcpClient()
    try {
      $stream = $client.GetStream()
      $reader = [System.IO.StreamReader]::new(
        $stream,
        [System.Text.Encoding]::ASCII,
        $false,
        1024,
        $true
      )

      $requestLine = $reader.ReadLine()
      if ([string]::IsNullOrWhiteSpace($requestLine)) {
        continue
      }

      while ($true) {
        $line = $reader.ReadLine()
        if ([string]::IsNullOrEmpty($line)) {
          break
        }
      }

      $parts = $requestLine.Split(' ')
      if ($parts.Length -lt 2) {
        continue
      }

      $method = $parts[0].ToUpperInvariant()
      if ($method -ne 'GET' -and $method -ne 'HEAD') {
        $body = [System.Text.Encoding]::UTF8.GetBytes('Method not allowed')
        Send-Response $stream 405 'Method Not Allowed' 'text/plain; charset=utf-8' $body $true
        continue
      }

      $target = ($parts[1] -split '\?')[0]
      $target = [System.Uri]::UnescapeDataString($target)
      if ($target -eq '/') {
        $target = '/index.html'
      }

      $relative = $target.TrimStart('/').Replace('/', [System.IO.Path]::DirectorySeparatorChar)
      $fullPath = [System.IO.Path]::GetFullPath((Join-Path $root $relative))
      $rootPrefix = $root.TrimEnd('\') + '\'

      if (-not $fullPath.StartsWith($rootPrefix, [System.StringComparison]::OrdinalIgnoreCase)) {
        $body = [System.Text.Encoding]::UTF8.GetBytes('Forbidden')
        Send-Response $stream 403 'Forbidden' 'text/plain; charset=utf-8' $body $true
        continue
      }

      if (-not [System.IO.File]::Exists($fullPath)) {
        $body = [System.Text.Encoding]::UTF8.GetBytes('Not found')
        Send-Response $stream 404 'Not Found' 'text/plain; charset=utf-8' $body $true
        continue
      }

      $body = [System.IO.File]::ReadAllBytes($fullPath)
      $contentType = Get-ContentType $fullPath
      Send-Response $stream 200 'OK' $contentType $body ($method -eq 'GET')
    } finally {
      if ($client) {
        $client.Close()
      }
    }
  }
} finally {
  if ($listener) {
    $listener.Stop()
  }
}
