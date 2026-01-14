#!/usr/bin/env python3
"""
Nathan AI HTTP Server
Serves the project with proper routing for frontend, backend, and docs folders
"""

import os
import sys
from http.server import HTTPServer, SimpleHTTPRequestHandler

class NathanHTTPHandler(SimpleHTTPRequestHandler):
    """Custom HTTP handler for Nathan AI"""
    
    def do_GET(self):
        """Handle GET requests with special routing"""
        # If requesting root, redirect to index.html
        if self.path == '/':
            self.path = '/index.html'
        
        # Route /index.html to frontend/index.html
        if self.path == '/index.html':
            file_path = os.path.join(os.getcwd(), 'frontend', 'index.html')
            if os.path.isfile(file_path):
                self.path = '/frontend/index.html'
        
        # Call parent do_GET
        super().do_GET()
    
    def translate_path(self, path):
        """Translate URL path to actual file path"""
        # Remove leading slash and use project root
        path = path.lstrip('/')
        file_path = os.path.join(os.getcwd(), path)
        return file_path
    
    def end_headers(self):
        """Add headers to prevent caching of HTML files"""
        if self.path.endswith('.html'):
            self.send_header('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0')
        super().end_headers()
    
    def log_message(self, format, *args):
        """Custom logging format"""
        if 'GET' in format:
            print(f"[{self.log_date_time_string()}] {format % args}")

def run_server(port=8000):
    """Start the Nathan AI HTTP server"""
    server_address = ('', port)
    httpd = HTTPServer(server_address, NathanHTTPHandler)
    
    print("=" * 60)
    print("Nathan AI Server Started")
    print("=" * 60)
    print(f"🚀 Server running on: http://localhost:{port}")
    print(f"📁 Project root: {os.getcwd()}")
    print(f"📄 Frontend: /frontend/")
    print(f"🔧 Backend: /backend/")
    print(f"📚 Documentation: /docs/")
    print("=" * 60)
    print("Press Ctrl+C to stop the server")
    print("=" * 60)
    
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\n✅ Server stopped gracefully")
        httpd.server_close()
        sys.exit(0)

if __name__ == '__main__':
    # Get port from command line or environment variable or default
    if len(sys.argv) > 1:
        port = int(sys.argv[1])
    else:
        port = int(os.environ.get('PORT', 8000))
    run_server(port)
