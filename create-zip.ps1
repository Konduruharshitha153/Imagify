$sourceDir = "C:\Users\hhars\.gemini\antigravity\scratch\imagify"
$zipDestination = "C:\Users\hhars\.gemini\antigravity\scratch\imagify\imagify-fullstack.zip"
$tempStaging = "C:\Users\hhars\.gemini\antigravity\scratch\imagify_zip_staging"

if (Test-Path $tempStaging) {
    Remove-Item -Recurse -Force $tempStaging
}
New-Item -ItemType Directory -Path $tempStaging -Force | Out-Null

# Copy root files
Get-ChildItem -Path $sourceDir -File | Where-Object { $_.Name -notlike "*.zip" } | ForEach-Object {
    Copy-Item $_.FullName -Destination $tempStaging
}

# Copy server without node_modules
$serverDest = Join-Path $tempStaging "server"
New-Item -ItemType Directory -Path $serverDest -Force | Out-Null
Copy-Item (Join-Path $sourceDir "server\package.json") $serverDest
Copy-Item (Join-Path $sourceDir "server\.env") $serverDest
Copy-Item (Join-Path $sourceDir "server\.env.example") $serverDest
Copy-Item (Join-Path $sourceDir "server\test-server.js") $serverDest
Copy-Item (Join-Path $sourceDir "server\src") $serverDest -Recurse

# Copy client without node_modules or dist
$clientDest = Join-Path $tempStaging "client"
New-Item -ItemType Directory -Path $clientDest -Force | Out-Null
Copy-Item (Join-Path $sourceDir "client\package.json") $clientDest
Copy-Item (Join-Path $sourceDir "client\vite.config.js") $clientDest
Copy-Item (Join-Path $sourceDir "client\tailwind.config.js") $clientDest
Copy-Item (Join-Path $sourceDir "client\postcss.config.js") $clientDest
Copy-Item (Join-Path $sourceDir "client\index.html") $clientDest
Copy-Item (Join-Path $sourceDir "client\src") $clientDest -Recurse

# Create Zip archive
if (Test-Path $zipDestination) {
    Remove-Item -Force $zipDestination
}
Compress-Archive -Path (Join-Path $tempStaging "*") -DestinationPath $zipDestination -CompressionLevel Optimal

# Clean up temporary staging
Remove-Item -Recurse -Force $tempStaging

Write-Host "SUCCESS: ZIP created!"
Get-Item $zipDestination | Select-Object Name, Length, FullName
