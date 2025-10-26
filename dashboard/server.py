#!/usr/bin/env python3
"""
Simple HTTP server to serve the dashboard files
Run this to view the dashboard at http://localhost:8080
"""

import http.server
import socketserver
import webbrowser
import os
import sys
from threading import Timer

PORT = 8080

class CustomHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store, no-cache, must-revalidate')
        self.send_header('Access-Control-Allow-Origin', '*')
        super().end_headers()
    
    def log_message(self, format, *args):
        # Suppress server logs
        return

def open_browser():
    """Open browser after a short delay"""
    url = f'http://localhost:{PORT}'
    webbrowser.open(url)
    print(f"✅ Dashboard opened at: {url}")

def start_server():
    """Start the HTTP server"""
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    
    Handler = CustomHTTPRequestHandler
    
    with socketserver.TCPServer(("", PORT), Handler) as httpd:
        print(f"🚀 Starting server on port {PORT}")
        print(f"📊 Open your browser at: http://localhost:{PORT}")
        print(f"🛑 Press Ctrl+C to stop the server")
        print()
        
        # Open browser after 1 second
        Timer(1.0, open_browser).start()
        
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n🛑 Server stopped")
            sys.exit(0)

if __name__ == "__main__":
    start_server()
