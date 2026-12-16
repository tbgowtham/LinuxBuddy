"""Cloudflare Python Workers entrypoint for Linux Buddy (Flask WSGI + Assets + optional D1)."""

from __future__ import annotations

import json
import os
from typing import Any
from urllib.parse import urlparse

from workers import WorkerEntrypoint, wsgi

os.environ.setdefault("CLOUDFLARE_WORKER", "1")

from linuxbuddy_api.data import INITIAL_COMMUNITY_POSTS  # noqa: E402
from linuxbuddy_api.main import (  # noqa: E402
    app,
    load_community_posts,
    set_community_cache,
)


def _to_py(value: Any) -> Any:
    return value.to_py() if hasattr(value, "to_py") else value


def _row_to_post(row: dict[str, Any]) -> dict[str, Any]:
    raw_steps = row.get("steps_json") or "[]"
    try:
        steps = json.loads(raw_steps) if isinstance(raw_steps, str) else list(raw_steps)
    except (json.JSONDecodeError, TypeError):
        steps = []
    return {
        "id": str(row.get("id", "")),
        "title": str(row.get("title", "")),
        "author": str(row.get("author", "linux_buddy_user")),
        "distro": str(row.get("distro", "ubuntu")),
        "category": str(row.get("category", "Tips & Fixes")),
        "votes": int(row.get("votes", 0)),
        "createdAt": str(row.get("created_at") or row.get("createdAt") or ""),
        "summary": str(row.get("summary", "")),
        "command": str(row.get("command", "")),
        "steps": steps,
    }


async def _sync_from_d1(db: Any) -> None:
    """Hydrate in-memory community cache from Cloudflare D1 when DB binding is present."""
    result = await db.prepare(
        "SELECT id, title, author, distro, category, votes, created_at, summary, command, steps_json "
        "FROM community_posts ORDER BY rowid DESC"
    ).all()
    rows = _to_py(getattr(result, "results", None)) or []

    if not rows:
        for post in reversed(INITIAL_COMMUNITY_POSTS):
            await db.prepare(
                "INSERT OR IGNORE INTO community_posts "
                "(id, title, author, distro, category, votes, created_at, summary, command, steps_json) "
                "VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
            ).bind(
                post["id"],
                post["title"],
                post["author"],
                post["distro"],
                post["category"],
                int(post["votes"]),
                post["createdAt"],
                post["summary"],
                post["command"],
                json.dumps(post.get("steps", [])),
            ).run()
        set_community_cache([dict(p) for p in INITIAL_COMMUNITY_POSTS])
        return

    set_community_cache([_row_to_post(_to_py(r)) for r in rows])


async def _persist_post_to_d1(db: Any, post: dict[str, Any]) -> None:
    await db.prepare(
        "INSERT OR REPLACE INTO community_posts "
        "(id, title, author, distro, category, votes, created_at, summary, command, steps_json) "
        "VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
    ).bind(
        post["id"],
        post["title"],
        post["author"],
        post["distro"],
        post["category"],
        int(post.get("votes", 1)),
        post.get("createdAt", ""),
        post["summary"],
        post.get("command", ""),
        json.dumps(post.get("steps", [])),
    ).run()


async def _persist_vote_to_d1(db: Any, post_id: str, votes: int) -> None:
    await db.prepare(
        "UPDATE community_posts SET votes = ? WHERE id = ?"
    ).bind(int(votes), post_id).run()


class Default(WorkerEntrypoint):
    async def fetch(self, request):
        parsed = urlparse(request.url)
        path = parsed.path or "/"
        method = str(getattr(request, "method", "GET")).upper()

        # Delegate non-API static/SPA routes to Cloudflare Static Assets when available
        assets = getattr(self.env, "ASSETS", None)
        if assets is not None and not path.startswith("/api/"):
            return await assets.fetch(request)

        db = getattr(self.env, "DB", None)
        needs_community_read = (
            path in ("/api/bootstrap", "/api/search", "/api/community")
            or path.startswith("/api/community/")
        )

        if db is not None and needs_community_read:
            try:
                await _sync_from_d1(db)
            except Exception:
                # Fall back to bundled community posts if schema has not been applied yet
                pass

        response = await wsgi.fetch(app, request, self.env)

        if db is not None and method == "POST":
            try:
                if path == "/api/community" and getattr(response, "status", 0) == 201:
                    posts = load_community_posts()
                    if posts:
                        await _persist_post_to_d1(db, posts[0])
                elif path.startswith("/api/community/") and path.endswith("/vote") and getattr(response, "status", 0) == 200:
                    parts = path.strip("/").split("/")
                    if len(parts) == 4 and parts[3] == "vote":
                        post_id = parts[2]
                        for post in load_community_posts():
                            if post.get("id") == post_id:
                                await _persist_vote_to_d1(db, post_id, int(post.get("votes", 0)))
                                break
            except Exception:
                pass

        return response
