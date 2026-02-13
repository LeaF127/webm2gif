@echo off
REM WebM to GIF Converter - Windows Launcher
REM This script uses npx to run the converter without installation

echo WebM to GIF Converter
echo =====================
echo.

if "%~1"=="" (
    echo Usage: webm2gif.bat ^<file^|directory^> [options]
    echo.
    echo Examples:
    echo   webm2gif.bat video.webm
    echo   webm2gif.bat ./videos
    echo   webm2gif.bat video.webm -w 480 -f 15
    echo.
    echo For more options, run: webm2gif.bat --help
    echo.
    pause
    exit /b 1
)

node "%~dp0webm2gif.js" %*
