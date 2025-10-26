#!/bin/bash

echo "🚀 Starting AI Sales Forecasting Dashboard..."
echo ""

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 is not installed. Please install it first."
    exit 1
fi

echo "📦 Installing Python dependencies..."
pip3 install -r requirements.txt

echo ""
echo "🌟 Starting Flask backend server..."
python3 app.py &
BACKEND_PID=$!

echo ""
echo "✅ Backend server is running on http://localhost:5000 (PID: $BACKEND_PID)"
echo ""
echo "📊 To view the dashboard:"
echo "   1. Start a local server: python3 -m http.server 8080"
echo "   2. Open http://localhost:8080 in your browser"
echo ""
echo "Press Ctrl+C to stop the backend server"
wait $BACKEND_PID
