#!/usr/bin/env python3
"""Local static server with clean URLs for the RiseEdge Foundation site."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlparse
import os

ROOT = Path(__file__).resolve().parent
HOST = "127.0.0.1"
PORT = int(os.environ.get("PORT", "4173"))


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def translate_path(self, path):
        parsed = urlparse(path)
        clean = unquote(parsed.path)
        if clean != "/" and clean.endswith("/"):
            clean = clean[:-1]
        candidate = ROOT / clean.lstrip("/")
        if clean != "/" and candidate.is_dir() and (candidate / "index.html").exists():
            return str(candidate / "index.html")
        if clean != "/" and not candidate.suffix:
            html = ROOT / f"{clean.lstrip('/')}.html"
            index = ROOT / clean.lstrip("/") / "index.html"
            if index.exists():
                return str(index)
            if html.exists():
                return str(html)
        return super().translate_path(path)

    def send_error(self, code, message=None, explain=None):
        if code == 404:
            page = ROOT / "404.html"
            if page.exists():
                body = page.read_bytes()
                self.send_response(404)
                self.send_header("Content-Type", "text/html; charset=utf-8")
                self.send_header("Content-Length", str(len(body)))
                self.end_headers()
                if self.command != "HEAD":
                    self.wfile.write(body)
                return
        super().send_error(code, message, explain)


if __name__ == "__main__":
    server = ThreadingHTTPServer((HOST, PORT), Handler)
    print(f"Serving RiseEdge Foundation at http://{HOST}:{PORT}")
    server.serve_forever()
