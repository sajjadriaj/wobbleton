"""Does the app start? Prints any startup errors. Run: python3 tools/boot.py"""
import asyncio, http.server, threading, functools, os
from playwright.async_api import async_playwright
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
s = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Q, directory=os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + '/web')); threading.Thread(target=s.serve_forever, daemon=True).start()
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(); g = await b.new_page(); errs = []
        g.on('pageerror', lambda e: errs.append(str(e) + ' ' + (e.stack or '')[:200])); g.on('console', lambda m: m.type == 'error' and errs.append(m.text))
        await g.goto(f'http://127.0.0.1:{s.server_port}/index.html'); await g.wait_for_timeout(3000)
        print('home:', await g.evaluate("typeof scene!=='undefined'&&!!scene&&!!scene.isHome"), errs[:4]); await b.close()
asyncio.run(main())
