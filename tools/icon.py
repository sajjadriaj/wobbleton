"""Draws the app icon from the game's own art."""
import base64, os, sys
sys.argv = sys.argv[:1]
from playwright.sync_api import sync_playwright
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import http.server, functools, threading
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Q, directory=R + '/web')); threading.Thread(target=srv.serve_forever, daemon=True).start()
with sync_playwright() as p:
    b = p.chromium.launch(); g = b.new_page(); g.goto(f'http://127.0.0.1:{srv.server_port}/index.html'); g.wait_for_function('scene && scene.isHome')
    u = g.evaluate("""(()=>{const s=document.createElement('canvas');s.width=s.height=432;const old=c;c=s.getContext('2d');c.scale(432/200,432/200);rr(4,4,192,192,46,'#8fdcff');c.save();rr(4,4,192,192,46);c.clip();puff(92,176,1.15,'#fff');time=1;boing(97,178,.7,{arms:1,open:.9,hat:-1,look:0});c.restore();c=old;return s.toDataURL('image/png')})()""")
    open(R + '/android/res/mipmap-xxhdpi/icon.png', 'wb').write(base64.b64decode(u.split(',')[1])); b.close()
