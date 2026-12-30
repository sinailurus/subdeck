# -*- coding: utf-8 -*-
"""视觉自检：两档玻璃 × 深浅主题渲染（1.7.2 皮肤收敛后）。
运行：起服务后 python3 tests/visual_check.py（SUBDECK_BASE 可覆盖地址）"""
import os, urllib.request
from playwright.sync_api import sync_playwright

BASE = os.environ.get("SUBDECK_BASE", "http://127.0.0.1:8017")
OUT = os.environ.get("VISUAL_OUT", "/tmp/subdeck-shots")
SKINS = [("glass", "B-玻璃"), ("glassplus", "C-重度玻璃")]
PW = os.environ.get("AUTH_PASSWORD", "test123")

# 登录取 cookie
req = urllib.request.Request(BASE + "/api/login",
    data=('{"password":"%s"}' % PW).encode(), headers={"Content-Type": "application/json"})
sc = urllib.request.urlopen(req).headers.get("Set-Cookie", "")
token = sc.split("subdeck_token=")[1].split(";")[0]

os.makedirs(OUT, exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch()
    ctx = b.new_context(viewport={"width": 1360, "height": 900}, locale="zh-CN")
    ctx.add_cookies([{"name": "subdeck_token", "value": token, "domain": "127.0.0.1", "path": "/", "httpOnly": True, "sameSite": "Lax"}])
    pg = ctx.new_page()
    for theme in ("light", "dark"):
        pg.goto(BASE + "/")
        pg.wait_for_timeout(1500)
        pg.evaluate(f"document.documentElement.dataset.theme='{theme}'; localStorage.setItem('subdeck-theme','{theme}')")
        pg.reload(); pg.wait_for_timeout(1500)
        for skin, label in SKINS:
            _st = pg.evaluate(f"""(async () => {{
                const r = await fetch('/api/settings', {{method:'PUT', headers:{{'Content-Type':'application/json'}}, body:JSON.stringify({{skin:'{skin}'}}), credentials:'same-origin'}});
                return r.status;
            }})()""")
            assert _st == 200, f"切皮肤失败 {skin}: {_st}"
            pg.reload(); pg.wait_for_timeout(1500)
            _skin = pg.evaluate("document.body.dataset.skin")
            assert _skin == skin, f"data-skin 未生效: {_skin}"
            pg.screenshot(path=f"{OUT}/{label}×{theme}.png")
            print(f"截图 {label} × {theme}")
    b.close()
print(f"完成 → {OUT}")
