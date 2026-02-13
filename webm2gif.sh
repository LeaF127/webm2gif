#!/bin/bash
# WebM to GIF Converter - Unix/Linux/macOS Launcher
# This script uses npx to run the converter without installation

echo "WebM to GIF Converter"
echo "====================="
echo ""

if [ -z "$1" ]; then
    echo "Usage: ./webm2gif.sh <file|directory> [options]"
    echo ""
    echo "Examples:"
    echo "  ./webm2gif.sh video.webm"
    echo "  ./webm2gif.sh ./videos"
    echo "  ./webm2gif.sh video.webm -w 480 -f 15"
    echo ""
    echo "For more options, run: ./webm2gif.sh --help"
    echo ""
    exit 1
fi

npx webm2gif "$@"
