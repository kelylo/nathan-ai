#!/usr/bin/env bash
# NATHAN AI - QUICK START SCRIPT
# Start this to launch your development environment

echo "🤖 NATHAN AI v3.0 - Quick Start"
echo "================================"
echo ""
echo "📁 Checking files..."

# Check if files exist
files=("index.html" "nathan_database.js" "nathan_search.js" "nathan_brain.js" "nathan_sender.js")
missing=0

for file in "${files[@]}"; do
    if [ -f "$file" ]; then
        echo "✅ $file"
    else
        echo "❌ $file (MISSING!)"
        missing=$((missing + 1))
    fi
done

echo ""

if [ $missing -gt 0 ]; then
    echo "⚠️  $missing file(s) missing! Cannot start."
    echo "Make sure you're in the right directory: d:\\CRUCIFIED"
    exit 1
fi

echo "✅ All files found!"
echo ""
echo "🚀 Starting local server..."
echo ""

# Try Python first (most common)
if command -v python &> /dev/null; then
    echo "Using Python HTTP Server..."
    echo "Access at: http://localhost:8000"
    echo ""
    echo "Press Ctrl+C to stop the server"
    python -m http.server 8000

# Try Python3 
elif command -v python3 &> /dev/null; then
    echo "Using Python3 HTTP Server..."
    echo "Access at: http://localhost:8000"
    echo ""
    echo "Press Ctrl+C to stop the server"
    python3 -m http.server 8000

# Try Node.js http-server
elif command -v http-server &> /dev/null; then
    echo "Using Node.js http-server..."
    echo "Access at: http://localhost:8080"
    echo ""
    echo "Press Ctrl+C to stop the server"
    http-server

else
    echo "❌ No suitable server found!"
    echo ""
    echo "Please install one of:"
    echo "  1. Python (any version) - pre-installed on most systems"
    echo "  2. Node.js (npm install -g http-server)"
    echo "  3. VS Code Live Server extension"
    echo ""
    echo "Or start manually:"
    echo "  Python: python -m http.server 8000"
    echo "  Node.js: http-server"
    exit 1
fi
