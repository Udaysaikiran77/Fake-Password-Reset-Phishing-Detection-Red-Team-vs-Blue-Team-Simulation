#!/bin/bash

# ========================================
# Setup Script for Phishing Detection System (Linux/Mac)
# ========================================

echo ""
echo "🔐 Phishing Detection System - Setup"
echo "========================================"
echo ""

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "❌ ERROR: Python3 is not installed"
    echo "Please install Python from https://www.python.org/"
    exit 1
fi

echo "✅ Python found: $(python3 --version)"

# Navigate to backend directory
cd backend

echo ""
echo "📦 Installing Python dependencies..."
echo ""

# Install requirements
pip3 install -r requirements.txt

if [ $? -ne 0 ]; then
    echo "❌ ERROR: Failed to install dependencies"
    exit 1
fi

echo ""
echo "✅ Setup complete!"
echo ""
echo "🚀 To start the application:"
echo ""
echo "1. Start Flask server:"
echo "   python3 app.py"
echo ""
echo "2. Open browser to:"
echo "   http://localhost:5000/"
echo "   (or file://path/to/frontend/index.html)"
echo ""
