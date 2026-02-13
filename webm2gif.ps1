# WebM to GIF Converter - PowerShell Launcher
# This script uses npx to run the converter without installation

param(
    [Parameter(Position=0)]
    $Target
)

Write-Host "WebM to GIF Converter" -ForegroundColor Cyan
Write-Host "=====================" -ForegroundColor Cyan
Write-Host ""

if (-not $Target) {
    Write-Host "Usage: .\webm2gif.ps1 <file|directory> [options]" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Examples:" -ForegroundColor White
    Write-Host "  .\webm2gif.ps1 video.webm"
    Write-Host "  .\webm2gif.ps1 .\videos"
    Write-Host "  .\webm2gif.ps1 video.webm -w 480 -f 15"
    Write-Host ""
    Write-Host "For more options, run: .\webm2gif.ps1 --help"
    Write-Host ""
    exit 1
}

# Build arguments string
$argList = $args
npx webm2gif @argList
