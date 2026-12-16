"""Local backend shim delegating to the unified Cloudflare + local Flask app in src/linuxbuddy_api."""

from __future__ import annotations

import os
import sys
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
SRC_DIR = ROOT_DIR / "src"

if str(SRC_DIR) not in sys.path:
    sys.path.insert(0, str(SRC_DIR))

from linuxbuddy_api.main import (  # noqa: E402
    DIST_DIR,
    app,
    get_lan_ips,
    load_community_posts,
    save_community_posts,
    slm_agent,
    slm_engine,
)

__all__ = [
    "DIST_DIR",
    "app",
    "get_lan_ips",
    "load_community_posts",
    "save_community_posts",
    "slm_agent",
    "slm_engine",
]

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
