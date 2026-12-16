"""Top-level entry point for Linux Buddy.

Run directly with:
    python app.py
"""

from __future__ import annotations

import os
import sys
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent
BACKEND_DIR = ROOT_DIR / "backend"

if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

from main import DIST_DIR, app, get_lan_ips  # noqa: E402


def main() -> None:
    host = os.environ.get("HOST", "0.0.0.0")
    port = int(os.environ.get("PORT", "8000"))
    ips = get_lan_ips()

    if not (DIST_DIR / "index.html").exists():
        print("Warning: dist/index.html was not found. Run `npm.cmd run build` first for the full UI.")

    print("\n======================================================")
    print("  Linux Buddy is running!")
    print(f"  Local:   http://localhost:{port}")
    for ip in ips:
        print(f"  Network: http://{ip}:{port}")
    print("======================================================\n")

    app.run(host=host, port=port, debug=False, threaded=True)


if __name__ == "__main__":
    main()

