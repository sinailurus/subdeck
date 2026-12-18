# -*- coding: utf-8 -*-
"""登录密码面板专项 e2e（v1.7.2）。

自带服务生命周期管理：每个场景用独立 DATA_DIR 与环境变量拉起 uvicorn 子进程，
覆盖改密、会话纪元失效、长度校验、越权、初始密码变化恢复、重置开关、旧格式令牌兼容。
运行：python tests/password_e2e.py（自行拉起服务，无需预先起服务）。
"""
import hashlib
import hmac
import json
import os
import signal
import subprocess
import sys
import tempfile
import time
import urllib.request
import urllib.error

PASS, FAIL = [], []
PORT = 8033


def _req(port, method, path, data=None, cookie=None, expect=200):
    h = {}
    if cookie:
        h["Cookie"] = cookie
    body = None
    if data is not None:
        body = json.dumps(data).encode()
        h["Content-Type"] = "application/json"
    req = urllib.request.Request(f"http://127.0.0.1:{port}{path}", body, h, method=method)
    try:
        with urllib.request.urlopen(req, timeout=15) as r:
            code, ct, payload, sc = r.status, r.headers.get("Content-Type", ""), r.read(), r.headers.get("Set-Cookie", "")
    except urllib.error.HTTPError as e:
        code, ct, payload, sc = e.code, e.headers.get("Content-Type", ""), e.read(), e.headers.get("Set-Cookie", "")
    assert code == expect, f"{method} {path} -> {code} (expect {expect}): {payload[:200]}"
    return (json.loads(payload) if "json" in ct else payload), sc


def check(name, fn):
    try:
        fn()
        PASS.append(name)
        print(f"  OK {name}")
    except Exception as e:
        FAIL.append(name)
        print(f"  FAIL {name}: {type(e).__name__}: {e}")
        import traceback
        traceback.print_exc()


class Server:
    def __init__(self, data_dir, env_extra=None, port=PORT):
        self.port = port
        env = dict(os.environ)
        env["DATA_DIR"] = data_dir
        env["AUTH_PASSWORD"] = env_extra.get("AUTH_PASSWORD", "") if env_extra else ""
        env.pop("AUTH_PASSWORD_RESET", None)
        for k, v in (env_extra or {}).items():
            env[k] = v
        env.pop("AUTH_PASSWORD_RESET", None)  # 显式置空优先
        if "AUTH_PASSWORD_RESET" in (env_extra or {}):
            env["AUTH_PASSWORD_RESET"] = env_extra["AUTH_PASSWORD_RESET"]
        self.proc = subprocess.Popen(
            [sys.executable, "-m", "uvicorn", "app.main:app", "--host", "127.0.0.1",
             "--port", str(port), "--log-level", "warning"],
            env=env, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
            cwd=os.path.join(os.path.dirname(__file__), ".."))

    def wait(self, timeout=20):
        deadline = time.time() + timeout
        while time.time() < deadline:
            try:
                _req(self.port, "GET", "/api/health")
                return
            except Exception:
                time.sleep(0.3)
        raise RuntimeError("server did not become healthy")

    def stop(self):
        self.proc.send_signal(signal.SIGTERM)
        try:
            self.proc.wait(timeout=10)
        except subprocess.TimeoutExpired:
            self.proc.kill()
            self.proc.wait(timeout=5)


def login(port, password):
    _, sc = _req(port, "POST", "/api/login", data={"password": password})
    assert "subdeck_token=" in sc, f"login did not set cookie: {sc}"
    return sc.split(";")[0]


def scenario_change_flow():
    d = tempfile.mkdtemp()
    s = Server(d, {"AUTH_PASSWORD": "test12345"})
    s.wait()
    try:
        # 未登录改密 401
        _req(PORT, "PUT", "/api/auth-password", data={"password": "newpass123"}, expect=401)
        # 登录（env 初始密码）
        c1 = login(PORT, "test12345")
        st, _ = _req(PORT, "GET", "/api/auth-password", cookie=c1)
        assert st == {"enabled": True, "source": "env", "reset_pending": False}, st
        # 长度校验：7 位与 129 位都 400
        _req(PORT, "PUT", "/api/auth-password", data={"password": "a" * 7}, cookie=c1, expect=400)
        _req(PORT, "PUT", "/api/auth-password", data={"password": "b" * 129}, cookie=c1, expect=400)
        # 正常改密：响应签发新纪元 Cookie
        _, sc2 = _req(PORT, "PUT", "/api/auth-password", data={"password": "brandnew99"}, cookie=c1)
        assert "subdeck_token=" in sc2, sc2
        c2 = sc2.split(";")[0]
        # 旧纪元 Cookie 立即失效
        _req(PORT, "GET", "/api/auth-password", cookie=c1, expect=401)
        # 新 Cookie 可用，来源 custom
        st, _ = _req(PORT, "GET", "/api/auth-password", cookie=c2)
        assert st["source"] == "custom" and st["enabled"], st
        # 旧密码登录拒绝、新密码登录成功
        _req(PORT, "POST", "/api/login", data={"password": "test12345"}, expect=401)
        c3 = login(PORT, "brandnew99")
        st, _ = _req(PORT, "GET", "/api/auth-password", cookie=c3)
        assert st["source"] == "custom", st
    finally:
        s.stop()
    return d, "brandnew99"


def scenario_env_change_recovery(d):
    """改回 env 密码参数并重启：启动检测到初始密码变化，清除面板密码。"""
    s = Server(d, {"AUTH_PASSWORD": "freshenv77"})
    s.wait()
    try:
        # 旧面板密码失效，env 新密码生效
        _req(PORT, "POST", "/api/login", data={"password": "brandnew99"}, expect=401)
        c = login(PORT, "freshenv77")
        st, _ = _req(PORT, "GET", "/api/auth-password", cookie=c)
        assert st["source"] == "env", st
        # 再设一个面板密码，供重置开关场景使用
        _, sc = _req(PORT, "PUT", "/api/auth-password", data={"password": "panel88888"}, cookie=c)
        return sc.split(";")[0]
    finally:
        s.stop()


def scenario_reset_flag(d):
    s = Server(d, {"AUTH_PASSWORD": "freshenv77", "AUTH_PASSWORD_RESET": "1"})
    s.wait()
    try:
        # 面板密码被清除，回退 env（登录成功本身即证明重置生效）
        c = login(PORT, "freshenv77")
        st, _ = _req(PORT, "GET", "/api/auth-password", cookie=c)
        assert st["source"] == "env" and st["reset_pending"] is True, st
    finally:
        s.stop()


def scenario_legacy_token():
    """1.7.1 旧格式令牌（无纪元段）在未改密时仍有效，改密后失效。需要全新数据目录（纪元 0）。"""
    d = tempfile.mkdtemp()
    s = Server(d, {"AUTH_PASSWORD": "freshenv77"})
    s.wait()
    try:
        # 先登录一次，确保 secret.key 与 settings 表已生成（epoch 0，未改密）
        c0 = login(PORT, "freshenv77")
        # 手工构造旧格式令牌：{exp}.{hmac(exp)}，密钥取自数据目录 secret.key
        with open(os.path.join(d, "secret.key"), "rb") as f:
            key = f.read().strip()
        exp = str(int(time.time()) + 3600)
        sig = hmac.new(key, exp.encode(), hashlib.sha256).hexdigest()
        legacy = f"subdeck_token={exp}.{sig}"
        # 未改密：旧格式令牌可访问受保护端点（纪元 0 兼容）
        _req(PORT, "GET", "/api/auth-password", cookie=legacy)
        # 改密后旧格式令牌必须失效
        c = login(PORT, "freshenv77")
        _req(PORT, "PUT", "/api/auth-password", data={"password": "epochtest1"}, cookie=c)
        _req(PORT, "GET", "/api/auth-password", cookie=legacy, expect=401)
    finally:
        s.stop()


def scenario_auth_disabled():
    """env 未设密码：鉴权关闭；面板内可设置密码启用鉴权。"""
    d = tempfile.mkdtemp()
    s = Server(d, {})
    s.wait()
    try:
        st, _ = _req(PORT, "GET", "/api/auth-password")
        assert st == {"enabled": False, "source": "none", "reset_pending": False}, st
        _, sc = _req(PORT, "PUT", "/api/auth-password", data={"password": "firstpass1"})
        c = sc.split(";")[0]
        st, _ = _req(PORT, "GET", "/api/auth-password", cookie=c)
        assert st["source"] == "custom" and st["enabled"], st
        # 注销后需要登录
        _req(PORT, "POST", "/api/login", data={"password": "firstpass1"})
    finally:
        s.stop()


check("鉴权关闭场景：面板内启用密码", scenario_auth_disabled)
check("改密全流程：校验/纪元失效/新旧密码切换", scenario_change_flow)


def _run_env_change():
    d, _pw = scenario_change_flow()
    scenario_env_change_recovery(d)


def _run_reset_flag():
    d, _pw = scenario_change_flow()
    scenario_env_change_recovery(d)
    scenario_reset_flag(d)


def _run_legacy_token():
    scenario_legacy_token()


check("初始密码变化恢复：env 改动清除面板密码", _run_env_change)
check("重置开关：AUTH_PASSWORD_RESET=1 清除面板密码", _run_reset_flag)
check("旧格式令牌兼容：未改密有效，改密后失效", _run_legacy_token)

print(f"\n{len(PASS)} passed, {len(FAIL)} failed")
sys.exit(1 if FAIL else 0)
