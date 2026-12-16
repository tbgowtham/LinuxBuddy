"""Linux Buddy Python Flask Application (Local LAN Server + Cloudflare Python Workers)."""

from __future__ import annotations

import json
import os
import socket
import sys
from datetime import date
from pathlib import Path
from typing import Any

from flask import Flask, Response, jsonify, request, send_from_directory
from flask_cors import CORS

from .command_engine import build_package_script, decode_error, generate_command
from .data import (
    DISTROS,
    DRIVERS,
    ERROR_PATTERNS,
    GAMING_OPTIMIZATIONS,
    GAMING_TITLES,
    INITIAL_COMMUNITY_POSTS,
    LEARNING_MODULES,
    PACKAGE_BUNDLES,
    PACKAGES,
    POPULAR_COMMANDS,
)
from .installer_builder import build_deb_package, build_gui_wizard_run, build_universal_zip_bundle
from .slm import IS_CLOUDFLARE_WORKER, LinuxBuddySLM, SLMMaintenanceAgent, STORAGE_DIR

BASE_DIR = Path(__file__).resolve().parent
PROJECT_ROOT = BASE_DIR.parent.parent
COMMUNITY_FILE = STORAGE_DIR / "community.json"
DIST_DIR = PROJECT_ROOT / "dist"

# Initialize Small Language Model and Maintenance Agent (thread-safe on local, threadless on Workers)
slm_engine = LinuxBuddySLM()
slm_agent = SLMMaintenanceAgent(slm_engine, PACKAGES, DISTROS)
slm_agent.start_scheduler(interval_seconds=60)

# In-memory cache used both as fast store and Cloudflare isolate/D1 bridge
_COMMUNITY_CACHE: list[dict[str, Any]] | None = None


def get_lan_ips() -> list[str]:
    if IS_CLOUDFLARE_WORKER:
        return []
    ips: list[str] = []
    try:
        hostname = socket.gethostname()
        for info in socket.getaddrinfo(hostname, None, socket.AF_INET):
            ip = info[4][0]
            if not ip.startswith("127.") and ip not in ips:
                ips.append(ip)
    except OSError:
        pass
    return ips


def load_community_posts() -> list[dict[str, Any]]:
    global _COMMUNITY_CACHE
    if _COMMUNITY_CACHE is not None:
        return _COMMUNITY_CACHE

    if COMMUNITY_FILE.exists():
        try:
            data = json.loads(COMMUNITY_FILE.read_text(encoding="utf-8"))
            if isinstance(data, list):
                _COMMUNITY_CACHE = data
                return _COMMUNITY_CACHE
        except (json.JSONDecodeError, OSError):
            pass

    if not IS_CLOUDFLARE_WORKER:
        try:
            STORAGE_DIR.mkdir(parents=True, exist_ok=True)
            COMMUNITY_FILE.write_text(json.dumps(INITIAL_COMMUNITY_POSTS, indent=2), encoding="utf-8")
        except OSError:
            pass

    _COMMUNITY_CACHE = [dict(p) for p in INITIAL_COMMUNITY_POSTS]
    return _COMMUNITY_CACHE


def set_community_cache(posts: list[dict[str, Any]]) -> None:
    global _COMMUNITY_CACHE
    _COMMUNITY_CACHE = list(posts)


def save_community_posts(posts: list[dict[str, Any]]) -> None:
    global _COMMUNITY_CACHE
    _COMMUNITY_CACHE = list(posts)
    if IS_CLOUDFLARE_WORKER:
        return
    try:
        STORAGE_DIR.mkdir(parents=True, exist_ok=True)
        COMMUNITY_FILE.write_text(json.dumps(posts, indent=2), encoding="utf-8")
    except OSError:
        pass


app = Flask(__name__)
CORS(app)


@app.get("/api/health")
def health():
    all_pkgs = slm_agent.get_all_packages()
    return jsonify({
        "status": "ok",
        "service": "Linux Buddy Python Backend",
        "runtime": "cloudflare-workers" if IS_CLOUDFLARE_WORKER else "local-flask",
        "python": sys.version.split()[0],
        "distros": len(DISTROS),
        "packages": len(all_pkgs),
        "slm": slm_engine.get_metrics(),
        "networkIps": get_lan_ips(),
    })


@app.get("/api/bootstrap")
def bootstrap():
    posts = load_community_posts()
    all_pkgs = slm_agent.get_all_packages()
    return jsonify({
        "distros": DISTROS,
        "packages": all_pkgs,
        "packageBundles": PACKAGE_BUNDLES,
        "errorTemplates": ERROR_PATTERNS,
        "drivers": DRIVERS,
        "gamingTitles": GAMING_TITLES,
        "gamingOptimizations": GAMING_OPTIMIZATIONS,
        "learningModules": LEARNING_MODULES,
        "popularCommands": POPULAR_COMMANDS,
        "communityPosts": posts,
        "slmStatus": slm_agent.get_status(),
        "networkIps": get_lan_ips(),
    })


@app.get("/api/packages")
def api_packages():
    return jsonify({
        "packages": slm_agent.get_all_packages(),
        "packageBundles": PACKAGE_BUNDLES,
        "slmStatus": slm_agent.get_status(),
    })


@app.get("/api/search")
def global_search():
    q = (request.args.get("q") or "").strip().lower()
    if not q:
        return jsonify({"results": []})

    results: list[dict[str, Any]] = []
    all_pkgs = slm_agent.get_all_packages()

    for pkg in all_pkgs:
        if q in pkg["name"].lower() or q in pkg["description"].lower() or q in pkg["category"].lower():
            results.append({
                "type": "package",
                "module": "packages",
                "id": pkg["id"],
                "title": pkg["name"],
                "subtitle": f"{pkg['category']} — {pkg['description'][:80]}...",
            })

    for err in ERROR_PATTERNS:
        if q in err["title"].lower() or q in err["summary"].lower() or any(q in k for k in err["patternKeywords"]):
            results.append({
                "type": "error",
                "module": "errors",
                "id": err["id"],
                "title": err["title"],
                "subtitle": f"{err['category']} — {err['summary'][:80]}...",
            })

    for drv in DRIVERS:
        if q in drv["hardware"].lower() or q in drv["summary"].lower() or q in drv["category"].lower():
            results.append({
                "type": "driver",
                "module": "drivers",
                "id": drv["id"],
                "title": drv["hardware"],
                "subtitle": f"{drv['category']} — {drv['summary'][:80]}...",
            })

    for mod in LEARNING_MODULES:
        if q in mod["title"].lower() or q in mod["summary"].lower():
            results.append({
                "type": "learning",
                "module": "learning",
                "id": mod["id"],
                "title": mod["title"],
                "subtitle": f"{mod['level']} • {mod['duration']}",
            })

    for post in load_community_posts():
        if q in post["title"].lower() or q in post["summary"].lower() or q in post["category"].lower():
            results.append({
                "type": "community",
                "module": "community",
                "id": post["id"],
                "title": post["title"],
                "subtitle": f"By {post['author']} • {post['category']}",
            })

    return jsonify({"results": results[:20]})


@app.post("/api/commands/generate")
def api_generate_command():
    body = request.get_json(silent=True) or {}
    prompt = str(body.get("prompt") or "")
    distro = str(body.get("distro") or "ubuntu")
    result = generate_command(prompt, distro)
    if not result.get("ok"):
        return jsonify(result), 400

    sync_info = slm_agent.sync_from_command(prompt, result.get("command", ""), result["distro"]["id"])
    result["slmSync"] = sync_info
    result["packages"] = slm_agent.get_all_packages()
    result["slmStatus"] = slm_agent.get_status()
    return jsonify(result), 200


@app.post("/api/packages/script")
def api_package_script():
    body = request.get_json(silent=True) or {}
    package_ids = body.get("packageIds") or []
    distro = str(body.get("distro") or "ubuntu")
    source_mode = str(body.get("sourceMode") or "auto")
    all_pkgs = slm_agent.get_all_packages()
    result = build_package_script(list(package_ids), distro, source_mode, available_packages=all_pkgs)
    return jsonify(result), (200 if result.get("ok") else 400)


@app.post("/api/packages/installer/<fmt>")
def api_package_installer(fmt: str):
    body = request.get_json(silent=True) or {}
    package_ids = list(body.get("packageIds") or [])
    distro = str(body.get("distro") or "ubuntu")
    source_mode = str(body.get("sourceMode") or "auto")
    all_pkgs = slm_agent.get_all_packages()

    if fmt == "run":
        res = build_gui_wizard_run(package_ids, distro, source_mode, available_packages=all_pkgs)
        if not res.get("ok"):
            return jsonify(res), 400
        return Response(
            res["script"],
            mimetype="text/x-shellscript",
            headers={"Content-Disposition": f'attachment; filename="{res["filename"]}"'},
        )

    if fmt == "deb":
        deb_res = build_deb_package(package_ids, source_mode, available_packages=all_pkgs)
        if not deb_res:
            return jsonify({"ok": False, "error": "Select at least one application."}), 400
        deb_bytes, fname = deb_res
        return Response(
            deb_bytes,
            mimetype="application/vnd.debian.binary-package",
            headers={"Content-Disposition": f'attachment; filename="{fname}"'},
        )

    if fmt == "zip":
        zip_res = build_universal_zip_bundle(package_ids, distro, source_mode, available_packages=all_pkgs)
        if not zip_res:
            return jsonify({"ok": False, "error": "Select at least one application."}), 400
        zip_bytes, fname = zip_res
        return Response(
            zip_bytes,
            mimetype="application/zip",
            headers={"Content-Disposition": f'attachment; filename="{fname}"'},
        )

    return jsonify({"ok": False, "error": f"Unsupported installer format: {fmt}"}), 400


@app.post("/api/errors/decode")
def api_decode_error():
    body = request.get_json(silent=True) or {}
    error_text = str(body.get("errorText") or "")
    distro = str(body.get("distro") or "ubuntu")
    result = decode_error(error_text, distro)
    if result.get("ok"):
        result["slmPrediction"] = slm_engine.predict_intent(error_text)
    return jsonify(result), (200 if result.get("ok") else 400)


@app.get("/api/slm/status")
def api_slm_status():
    return jsonify({
        "ok": True,
        "slmStatus": slm_agent.get_status(),
        "packagesCount": len(slm_agent.get_all_packages()),
    })


@app.post("/api/slm/checkup")
def api_slm_checkup():
    report = slm_agent.run_checkup(trigger="manual")
    return jsonify({
        "ok": True,
        "report": report,
        "slmStatus": slm_agent.get_status(),
        "packages": slm_agent.get_all_packages(),
    })


@app.post("/api/slm/retrain")
def api_slm_retrain():
    metrics = slm_engine.train()
    report = slm_agent.run_checkup(trigger="retrain")
    return jsonify({
        "ok": True,
        "metrics": metrics,
        "report": report,
        "slmStatus": slm_agent.get_status(),
    })


@app.post("/api/slm/semantic-search")
def api_slm_semantic_search():
    body = request.get_json(silent=True) or {}
    query = str(body.get("query") or "").strip()
    if not query:
        return jsonify({"ok": False, "error": "Query is required."}), 400
    all_pkgs = slm_agent.get_all_packages()
    matches = slm_engine.semantic_search_packages(query, all_pkgs, top_k=6)
    intent = slm_engine.predict_intent(query)
    return jsonify({
        "ok": True,
        "query": query,
        "intent": intent,
        "matches": matches,
    })


@app.get("/api/community")
def api_list_community():
    return jsonify({"posts": load_community_posts()})


@app.post("/api/community")
def api_create_community():
    body = request.get_json(silent=True) or {}
    title = str(body.get("title") or "").strip()
    summary = str(body.get("summary") or "").strip()
    command = str(body.get("command") or "").strip()
    author = str(body.get("author") or "linux_buddy_user").strip() or "linux_buddy_user"
    distro = str(body.get("distro") or "ubuntu").strip()
    category = str(body.get("category") or "Tips & Fixes").strip()

    if len(title) < 4 or len(summary) < 8:
        return jsonify({"ok": False, "error": "Please provide a clear title and summary."}), 400

    posts = load_community_posts()
    new_post = {
        "id": f"post-{len(posts) + 1}-{os.urandom(2).hex()}",
        "title": title,
        "author": author,
        "distro": distro,
        "category": category,
        "votes": 1,
        "createdAt": date.today().isoformat(),
        "summary": summary,
        "command": command,
        "steps": [s.strip() for s in (body.get("steps") or []) if str(s).strip()] or [
            "Review the command and verify it matches your distribution.",
            "Run in terminal and confirm expected output.",
        ],
    }
    posts.insert(0, new_post)
    save_community_posts(posts)
    return jsonify({"ok": True, "post": new_post}), 201


@app.post("/api/community/<post_id>/vote")
def api_vote_community(post_id: str):
    posts = load_community_posts()
    for post in posts:
        if post["id"] == post_id:
            post["votes"] = int(post.get("votes", 0)) + 1
            save_community_posts(posts)
            return jsonify({"ok": True, "post": post})
    return jsonify({"ok": False, "error": "Post not found."}), 404


# Local SPA serving (on Cloudflare Workers, Static Assets in wrangler.jsonc handles / and SPA fallback)
@app.get("/", defaults={"path": ""})
@app.get("/<path:path>")
def serve_spa(path: str):
    if path.startswith("api/"):
        return jsonify({"error": "Not found"}), 404
    if not IS_CLOUDFLARE_WORKER and DIST_DIR.exists():
        if path:
            target = (DIST_DIR / path).resolve()
            if target.is_file() and str(target).startswith(str(DIST_DIR.resolve())):
                return send_from_directory(str(DIST_DIR), path)
        return send_from_directory(str(DIST_DIR), "index.html")
    return jsonify({
        "message": "Linux Buddy Python API is running.",
        "health": "/api/health",
    })


if __name__ == "__main__":
    is_prod = "--prod" in sys.argv
    host = os.environ.get("HOST", "0.0.0.0")
    port = int(os.environ.get("PORT", "8000"))

    if is_prod:
        ips = get_lan_ips()
        print("\n======================================================")
        print("  Linux Buddy (Production Python Server) is live!")
        print(f"  Local:   http://localhost:{port}")
        for ip in ips:
            print(f"  Network: http://{ip}:{port}")
        print("======================================================\n")

    app.run(host=host, port=port, debug=False, threaded=True)
