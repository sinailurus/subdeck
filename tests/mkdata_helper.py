# -*- coding: utf-8 -*-
"""向 127.0.0.1:8017 造 12 条演示数据（e2e 前置）"""
import json, urllib.request, datetime

def api(path, method='GET', body=None, ck=None):
    h = {'Content-Type': 'application/json'}
    if ck: h['Cookie'] = ck
    req = urllib.request.Request('http://127.0.0.1:8017' + path, method=method,
        data=json.dumps(body).encode() if body else None, headers=h)
    return json.loads(urllib.request.urlopen(req).read())

resp = urllib.request.urlopen(urllib.request.Request('http://127.0.0.1:8017/api/login',
    data=json.dumps({'password': 'test123'}).encode(), headers={'Content-Type': 'application/json'}))
token = resp.headers.get('Set-Cookie').split('subdeck_token=')[1].split(';')[0]
CK = f'subdeck_token={token}'
today = datetime.date.today()
def d(n): return str(today + datetime.timedelta(days=n))
meta = [
    ('Netflix Premium', 68.0, 'CNY', 'monthly', 2, 'auto', 'video', 4, 17.0),
    ('iCloud+ 2TB 家庭组', 68.0, 'CNY', 'monthly', 9, 'auto', 'cloud', 5, 13.6),
    ('ChatGPT Plus', 20.0, 'USD', 'monthly', 1, 'auto', 'software', 2, 10.0),
    ('Spotify Duo', 109.0, 'CNY', 'monthly', 15, 'auto', 'music', None, None),
    ('Microsoft 365 家庭版', 498.0, 'CNY', 'yearly', 40, 'manual', 'software', None, None),
    ('百度网盘 SVIP', 193.0, 'CNY', 'yearly', 80, 'auto', 'cloud', None, None),
    ('Xbox Game Pass 终极版', 89.0, 'CNY', 'monthly', 5, 'auto', 'game', None, None),
    ('Adobe 摄影计划', 89.0, 'CNY', 'monthly', 22, 'manual', 'software', None, None),
    ('Notion Business', 96.0, 'USD', 'yearly', 120, 'auto', 'office', 3, 32.0),
    ('网易云音乐黑胶 VIP', 19.0, 'CNY', 'monthly', 28, 'auto', 'music', None, None),
    ('Fastmail 标准版', 36.0, 'EUR', 'monthly', 11, 'manual', 'office', None, None),
    ('家庭宽带千兆套餐', 99.0, 'CNY', 'monthly', 18, 'manual', 'network', None, None),
]
ok = 0
for name, amt, cur, cyc, dd, pm, cat, sc, mp in meta:
    s = dict(name=name, amount=amt, currency=cur, cycle=cyc,
             next_billing_date=d(dd), payment_method=pm, category=cat, notes='')
    if sc:
        s['share_count'] = sc; s['my_paid'] = mp
    if 'id' in api('/api/subscriptions', 'POST', s, ck=CK):
        ok += 1
assert ok == 12, f'{ok}/12'
print('数据就绪 12/12')
