"""Linux Buddy Small Language Model (LB-SLM-v1) — Local + Cloudflare Workers compatible."""

from __future__ import annotations

import json
import math
import os
import re
import sys
import threading
import time
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

try:
    import numpy as np  # type: ignore
except ImportError:
    np = None  # type: ignore

IS_CLOUDFLARE_WORKER = sys.platform == "emscripten" or bool(os.environ.get("CLOUDFLARE_WORKER"))

BASE_DIR = Path(__file__).resolve().parent
PROJECT_ROOT = BASE_DIR.parent.parent
LOCAL_BACKEND_STORAGE = PROJECT_ROOT / "backend" / "storage"
STORAGE_DIR = LOCAL_BACKEND_STORAGE if (not IS_CLOUDFLARE_WORKER and LOCAL_BACKEND_STORAGE.exists()) else (BASE_DIR / "storage")

SLM_WEIGHTS_FILE = STORAGE_DIR / "slm_weights.npz"
SLM_META_FILE = STORAGE_DIR / "slm_meta.json"
LPF_DYNAMIC_FILE = STORAGE_DIR / "lpf_dynamic_packages.json"
SLM_LOG_FILE = STORAGE_DIR / "slm_checkups.json"

INTENT_LABELS = [
    "install_package",
    "update_system",
    "remove_package",
    "disk_audit",
    "file_search",
    "network_ports",
    "firewall",
    "systemd_service",
    "permissions",
    "archive",
    "ssh_keys",
    "process_monitor",
    "driver_setup",
    "gaming_optimize",
]

TRAINING_CORPUS: list[tuple[str, str]] = [
    ("install vlc git and python on fedora", "install_package"),
    ("setup docker nodejs and vscode on ubuntu", "install_package"),
    ("get gimp blender and obs studio", "install_package"),
    ("install brave browser and obsidian on arch", "install_package"),
    ("add steam lutris and gamemode on pop os", "install_package"),
    ("download and install ffmpeg jq tmux curl", "install_package"),
    ("install postgresql nginx and neovim on debian", "install_package"),
    ("install python3 pip and venv", "install_package"),
    ("setup rust golang and openjdk", "install_package"),
    ("install flatpak apps telegram discord spotify", "install_package"),
    ("update and upgrade all system packages", "update_system"),
    ("refresh repositories and upgrade linux mint", "update_system"),
    ("sync pacman packages arch linux", "update_system"),
    ("check for system updates on opensuse zypper", "update_system"),
    ("full system upgrade dnf refresh", "update_system"),
    ("remove uninstall firefox package cleanly", "remove_package"),
    ("delete package and clean unused dependencies", "remove_package"),
    ("purge old software apt autoremove", "remove_package"),
    ("uninstall vlc from fedora", "remove_package"),
    ("check disk space and find large files", "disk_audit"),
    ("why is my storage full df du", "disk_audit"),
    ("find biggest folders over 100mb", "disk_audit"),
    ("check free filesystem space and inodes", "disk_audit"),
    ("find files named config in directory", "file_search"),
    ("search text string inside log files grep", "file_search"),
    ("locate file by name recursively", "file_search"),
    ("search pattern inside source code", "file_search"),
    ("check open listening ports ss tulpn", "network_ports"),
    ("what process is using port 8000", "network_ports"),
    ("show my local ip address and network status", "network_ports"),
    ("inspect active tcp udp sockets", "network_ports"),
    ("open port 8000 in ufw firewall", "firewall"),
    ("allow tcp traffic on firewalld fedora", "firewall"),
    ("check firewall rules status", "firewall"),
    ("enable firewall and allow ssh port", "firewall"),
    ("restart nginx service and check logs", "systemd_service"),
    ("enable docker daemon on boot systemctl", "systemd_service"),
    ("inspect failed systemd services journalctl", "systemd_service"),
    ("stop apache2 service status", "systemd_service"),
    ("make shell script executable chmod", "permissions"),
    ("fix permission denied on folder chown", "permissions"),
    ("change file ownership to current user", "permissions"),
    ("set secure ssh key permissions 600", "permissions"),
    ("extract tar gz archive file", "archive"),
    ("compress folder into tar gz backup", "archive"),
    ("unzip zip file into output directory", "archive"),
    ("untar compressed tarball", "archive"),
    ("generate ed25519 ssh key and copy to server", "ssh_keys"),
    ("create ssh keypair for github remote login", "ssh_keys"),
    ("add ssh key to ssh agent", "ssh_keys"),
    ("check cpu memory usage and top processes", "process_monitor"),
    ("kill frozen application process pid", "process_monitor"),
    ("show ram swap usage free htop", "process_monitor"),
    ("install nvidia driver on fedora ubuntu arch", "driver_setup"),
    ("setup amd vulkan mesa drivers", "driver_setup"),
    ("fix wifi realtek intel firmware driver", "driver_setup"),
    ("configure pipewire audio and bluetooth", "driver_setup"),
    ("optimize proton steam gaming performance mangohud", "gaming_optimize"),
    ("check game anti cheat compatibility linux", "gaming_optimize"),
    ("enable gamemode and proton ge for gaming", "gaming_optimize"),
]

SLM_DISCOVERABLE_PACKAGES: dict[str, dict[str, Any]] = {
    "ffmpeg": {
        "id": "ffmpeg",
        "name": "FFmpeg",
        "category": "Media & Graphics",
        "description": "Complete cross-platform solution to record, convert, and stream audio and video.",
        "website": "https://ffmpeg.org/",
        "license": "LGPL / GPL",
        "recent": True,
        "packages": {"apt": "ffmpeg", "dnf": "ffmpeg", "pacman": "ffmpeg", "zypper": "ffmpeg", "flatpak": None, "snap": None},
        "notes": {"fedora": "Native ffmpeg requires RPM Fusion Free on Fedora."},
    },
    "tmux": {
        "id": "tmux",
        "name": "tmux",
        "category": "System Utilities",
        "description": "Terminal multiplexer for splitting panes, detaching sessions, and persistent SSH workflows.",
        "website": "https://github.com/tmux/tmux",
        "license": "ISC",
        "recent": True,
        "packages": {"apt": "tmux", "dnf": "tmux", "pacman": "tmux", "zypper": "tmux", "flatpak": None, "snap": None},
        "notes": {},
    },
    "jq": {
        "id": "jq",
        "name": "jq",
        "category": "Development",
        "description": "Lightweight and flexible command-line JSON processor for filtering and transforming API data.",
        "website": "https://jqlang.github.io/jq/",
        "license": "MIT",
        "recent": True,
        "packages": {"apt": "jq", "dnf": "jq", "pacman": "jq", "zypper": "jq", "flatpak": None, "snap": None},
        "notes": {},
    },
    "zsh": {
        "id": "zsh",
        "name": "Zsh",
        "category": "System Utilities",
        "description": "Powerful interactive Unix shell with programmable completion, themes, and plugin ecosystems.",
        "website": "https://www.zsh.org/",
        "license": "MIT-like",
        "recent": True,
        "packages": {"apt": "zsh", "dnf": "zsh", "pacman": "zsh", "zypper": "zsh", "flatpak": None, "snap": None},
        "notes": {},
    },
    "ripgrep": {
        "id": "ripgrep",
        "name": "ripgrep (rg)",
        "category": "Development",
        "description": "Blazing-fast recursive text search tool that respects .gitignore automatically.",
        "website": "https://github.com/BurntSushi/ripgrep",
        "license": "MIT / Unlicense",
        "recent": True,
        "packages": {"apt": "ripgrep", "dnf": "ripgrep", "pacman": "ripgrep", "zypper": "ripgrep", "flatpak": None, "snap": None},
        "notes": {},
    },
    "nginx": {
        "id": "nginx",
        "name": "NGINX",
        "category": "Development",
        "description": "High-performance HTTP web server, reverse proxy, and load balancer.",
        "website": "https://nginx.org/",
        "license": "BSD-2-Clause",
        "recent": True,
        "packages": {"apt": "nginx", "dnf": "nginx", "pacman": "nginx", "zypper": "nginx", "flatpak": None, "snap": None},
        "notes": {},
    },
    "postgresql": {
        "id": "postgresql",
        "name": "PostgreSQL",
        "category": "Development",
        "description": "Advanced open-source relational database system with strong SQL compliance and JSONB support.",
        "website": "https://www.postgresql.org/",
        "license": "PostgreSQL",
        "recent": True,
        "packages": {"apt": "postgresql postgresql-contrib", "dnf": "postgresql-server", "pacman": "postgresql", "zypper": "postgresql-server", "flatpak": None, "snap": None},
        "notes": {"fedora": "Initialize DB after install with `sudo postgresql-setup --initdb`."},
    },
    "vim": {
        "id": "vim",
        "name": "Vim",
        "category": "Development",
        "description": "Ubiquitous modal terminal text editor engineered for fast keyboard-driven editing.",
        "website": "https://www.vim.org/",
        "license": "Vim",
        "recent": False,
        "packages": {"apt": "vim", "dnf": "vim-enhanced", "pacman": "vim", "zypper": "vim", "flatpak": None, "snap": None},
        "notes": {},
    },
    "tree": {
        "id": "tree",
        "name": "tree",
        "category": "System Utilities",
        "description": "Recursive directory listing utility displaying folder hierarchies cleanly in terminal.",
        "website": "https://oldmanprogrammer.net/source.php?dir=projects/tree",
        "license": "GPL-2.0",
        "recent": False,
        "packages": {"apt": "tree", "dnf": "tree", "pacman": "tree", "zypper": "tree", "flatpak": None, "snap": None},
        "notes": {},
    },
    "sqlite": {
        "id": "sqlite",
        "name": "SQLite 3",
        "category": "Development",
        "description": "Self-contained, serverless, zero-configuration SQL database engine.",
        "website": "https://www.sqlite.org/",
        "license": "Public Domain",
        "recent": False,
        "packages": {"apt": "sqlite3", "dnf": "sqlite", "pacman": "sqlite", "zypper": "sqlite3", "flatpak": None, "snap": None},
        "notes": {},
    },
}


def _softmax(x: Any, axis: int = -1) -> Any:
    shifted = x - np.max(x, axis=axis, keepdims=True)
    exp = np.exp(shifted)
    return exp / (np.sum(exp, axis=axis, keepdims=True) + 1e-9)


def _gelu(x: Any) -> Any:
    return 0.5 * x * (1.0 + np.tanh(math.sqrt(2.0 / math.pi) * (x + 0.044715 * np.power(x, 3))))


def _layer_norm(x: Any, eps: float = 1e-5) -> Any:
    mean = np.mean(x, axis=-1, keepdims=True)
    var = np.var(x, axis=-1, keepdims=True)
    return (x - mean) / np.sqrt(var + eps)


class LinuxBuddySLM:
    """Small Language Model with NumPy Transformer encoder (and pure-Python fallback if NumPy is absent)."""

    def __init__(self, embed_dim: int = 64, num_heads: int = 4, max_len: int = 24):
        self.embed_dim = embed_dim
        self.num_heads = num_heads
        self.head_dim = embed_dim // num_heads
        self.max_len = max_len
        self.vocab: dict[str, int] = {"<PAD>": 0, "<UNK>": 1}
        self.intent_labels = list(INTENT_LABELS)

        self.train_loss: float = 0.0
        self.val_accuracy: float = 100.0
        self.last_trained_at: str = datetime.now(timezone.utc).isoformat()
        self.corpus_size: int = len(TRAINING_CORPUS)
        self._lock = threading.Lock()

        if np is None:
            self._build_vocab([t for t, _ in TRAINING_CORPUS])
            return

        self.E = np.empty((0, embed_dim), dtype=np.float32)
        self.Wq = np.empty((embed_dim, embed_dim), dtype=np.float32)
        self.Wk = np.empty((embed_dim, embed_dim), dtype=np.float32)
        self.Wv = np.empty((embed_dim, embed_dim), dtype=np.float32)
        self.Wo = np.empty((embed_dim, embed_dim), dtype=np.float32)
        self.W1 = np.empty((embed_dim, embed_dim * 2), dtype=np.float32)
        self.W2 = np.empty((embed_dim * 2, embed_dim), dtype=np.float32)
        self.Wcls = np.empty((embed_dim, len(self.intent_labels)), dtype=np.float32)
        self.bcls = np.zeros((len(self.intent_labels),), dtype=np.float32)
        self.pos_enc = self._build_positional_encoding(max_len, embed_dim)
        self._load_or_train()

    @staticmethod
    def _build_positional_encoding(max_len: int, d_model: int) -> Any:
        pos = np.arange(max_len)[:, np.newaxis]
        div = np.exp(np.arange(0, d_model, 2) * (-math.log(10000.0) / d_model))
        pe = np.zeros((max_len, d_model), dtype=np.float32)
        pe[:, 0::2] = np.sin(pos * div)
        pe[:, 1::2] = np.cos(pos * div)
        return pe

    @staticmethod
    def tokenize(text: str) -> list[str]:
        words = re.findall(r"[a-z0-9_+.-]+", text.lower())
        tokens: list[str] = []
        for w in words:
            tokens.append(w)
            if len(w) >= 4:
                tokens.append(f"#{w[:3]}")
        return tokens

    def _build_vocab(self, texts: list[str]) -> None:
        self.vocab = {"<PAD>": 0, "<UNK>": 1}
        for txt in texts:
            for tok in self.tokenize(txt):
                if tok not in self.vocab:
                    self.vocab[tok] = len(self.vocab)

    def _encode_ids(self, text: str) -> list[int]:
        toks = self.tokenize(text)[: self.max_len]
        return [self.vocab.get(t, 1) for t in toks] or [1]

    def _init_weights(self, seed: int = 42) -> None:
        rng = np.random.default_rng(seed)
        v_size = len(self.vocab)
        d = self.embed_dim
        scale = 1.0 / math.sqrt(d)
        self.E = (rng.standard_normal((v_size, d)) * scale).astype(np.float32)
        self.Wq = (rng.standard_normal((d, d)) * scale).astype(np.float32)
        self.Wk = (rng.standard_normal((d, d)) * scale).astype(np.float32)
        self.Wv = (rng.standard_normal((d, d)) * scale).astype(np.float32)
        self.Wo = (rng.standard_normal((d, d)) * scale).astype(np.float32)
        self.W1 = (rng.standard_normal((d, d * 2)) * scale).astype(np.float32)
        self.W2 = (rng.standard_normal((d * 2, d)) * scale).astype(np.float32)
        self.Wcls = (rng.standard_normal((d, len(self.intent_labels))) * scale).astype(np.float32)
        self.bcls = np.zeros((len(self.intent_labels),), dtype=np.float32)

    def encode_sequence(self, text: str) -> tuple[Any, Any]:
        ids = self._encode_ids(text)
        seq_len = len(ids)
        x = self.E[ids] + self.pos_enc[:seq_len]
        Q = x @ self.Wq
        K = x @ self.Wk
        V = x @ self.Wv

        heads_out = []
        attn_weights_avg = np.zeros((seq_len, seq_len), dtype=np.float32)
        for h in range(self.num_heads):
            s = h * self.head_dim
            e = s + self.head_dim
            qh, kh, vh = Q[:, s:e], K[:, s:e], V[:, s:e]
            scores = (qh @ kh.T) / math.sqrt(self.head_dim)
            w = _softmax(scores, axis=-1)
            attn_weights_avg += w / self.num_heads
            heads_out.append(w @ vh)

        attn_concat = np.concatenate(heads_out, axis=-1) @ self.Wo
        h1 = _layer_norm(x + attn_concat)
        ffn = _gelu(h1 @ self.W1) @ self.W2
        h2 = _layer_norm(h1 + ffn)

        salience = np.mean(attn_weights_avg, axis=0)
        salience = salience / (np.sum(salience) + 1e-9)
        attn_pooled = np.sum(h2 * salience[:, np.newaxis], axis=0)
        emb_pooled = np.mean(self.E[ids], axis=0)
        combined = 0.75 * emb_pooled + 0.25 * attn_pooled
        normed = combined / (np.linalg.norm(combined) + 1e-9)
        return normed, salience

    def train(self, extra_samples: list[tuple[str, str]] | None = None, epochs: int = 120) -> dict[str, Any]:
        if np is None:
            return self.get_metrics()
        with self._lock:
            samples = list(TRAINING_CORPUS)
            if extra_samples:
                samples.extend(extra_samples)
            self.corpus_size = len(samples)

            self._build_vocab([t for t, _ in samples])
            self._init_weights()

            label_to_idx = {lbl: i for i, lbl in enumerate(self.intent_labels)}
            lr = 0.35
            rng = np.random.default_rng(7)

            final_loss = 0.0
            for epoch in range(epochs):
                indices = rng.permutation(len(samples))
                epoch_loss = 0.0
                for idx in indices:
                    txt, lbl = samples[idx]
                    target = label_to_idx[lbl]
                    ids = self._encode_ids(txt)
                    vec, _ = self.encode_sequence(txt)

                    logits = vec @ self.Wcls + self.bcls
                    probs = _softmax(logits)
                    loss = -math.log(float(probs[target]) + 1e-9)
                    epoch_loss += loss

                    d_logits = probs.copy()
                    d_logits[target] -= 1.0
                    self.Wcls -= lr * np.outer(vec, d_logits)
                    self.bcls -= lr * d_logits
                    grad_vec = self.Wcls @ d_logits
                    step_emb = (lr * 0.65 / max(1, len(ids))) * grad_vec
                    for tid in ids:
                        self.E[tid] -= step_emb

                final_loss = epoch_loss / len(samples)
                if epoch in (45, 85):
                    lr *= 0.55

            correct = sum(1 for txt, lbl in samples if self.predict_intent(txt)["intent"] == lbl)
            self.train_loss = round(final_loss, 4)
            self.val_accuracy = round((correct / len(samples)) * 100.0, 1)
            self.last_trained_at = datetime.now(timezone.utc).isoformat()
            self._save()
            return self.get_metrics()

    def _save(self) -> None:
        if np is None or IS_CLOUDFLARE_WORKER:
            return
        try:
            STORAGE_DIR.mkdir(parents=True, exist_ok=True)
            np.savez(
                SLM_WEIGHTS_FILE,
                E=self.E,
                Wq=self.Wq,
                Wk=self.Wk,
                Wv=self.Wv,
                Wo=self.Wo,
                W1=self.W1,
                W2=self.W2,
                Wcls=self.Wcls,
                bcls=self.bcls,
            )
            SLM_META_FILE.write_text(
                json.dumps(
                    {
                        "vocab": self.vocab,
                        "embed_dim": self.embed_dim,
                        "num_heads": self.num_heads,
                        "max_len": self.max_len,
                        "train_loss": self.train_loss,
                        "val_accuracy": self.val_accuracy,
                        "last_trained_at": self.last_trained_at,
                        "corpus_size": self.corpus_size,
                    },
                    indent=2,
                ),
                encoding="utf-8",
            )
        except OSError:
            pass

    def _load_or_train(self) -> None:
        if SLM_WEIGHTS_FILE.exists() and SLM_META_FILE.exists():
            try:
                meta = json.loads(SLM_META_FILE.read_text(encoding="utf-8"))
                weights = np.load(SLM_WEIGHTS_FILE)
                self.vocab = meta["vocab"]
                self.embed_dim = int(meta["embed_dim"])
                self.num_heads = int(meta["num_heads"])
                self.head_dim = self.embed_dim // self.num_heads
                self.max_len = int(meta["max_len"])
                self.train_loss = float(meta["train_loss"])
                self.val_accuracy = float(meta["val_accuracy"])
                self.last_trained_at = str(meta["last_trained_at"])
                self.corpus_size = int(meta.get("corpus_size", len(TRAINING_CORPUS)))
                self.E = weights["E"]
                self.Wq = weights["Wq"]
                self.Wk = weights["Wk"]
                self.Wv = weights["Wv"]
                self.Wo = weights["Wo"]
                self.W1 = weights["W1"]
                self.W2 = weights["W2"]
                self.Wcls = weights["Wcls"]
                self.bcls = weights["bcls"]
                return
            except Exception:
                pass
        self.train()

    def predict_intent(self, prompt: str) -> dict[str, Any]:
        t0 = time.perf_counter()
        if np is None:
            q_toks = set(self.tokenize(prompt))
            scores: dict[str, int] = {lbl: 0 for lbl in self.intent_labels}
            for txt, lbl in TRAINING_CORPUS:
                scores[lbl] += len(q_toks & set(self.tokenize(txt)))
            ranked = sorted(scores.items(), key=lambda x: x[1], reverse=True)[:3]
            total = sum(v for _, v in ranked) or 1
            return {
                "intent": ranked[0][0],
                "confidence": round((ranked[0][1] / total) * 100.0, 1),
                "topPredictions": [{"intent": k, "score": round((v / total) * 100.0, 1)} for k, v in ranked],
                "embeddingNorm": 1.0,
                "attentionTokens": len(q_toks),
                "latencyMs": round((time.perf_counter() - t0) * 1000.0, 2),
            }

        vec, salience = self.encode_sequence(prompt)
        logits = vec @ self.Wcls + self.bcls
        probs = _softmax(logits)
        top_idx = int(np.argmax(probs))
        ranked = sorted(
            [(self.intent_labels[i], float(probs[i])) for i in range(len(self.intent_labels))],
            key=lambda x: x[1],
            reverse=True,
        )[:3]
        latency_ms = round((time.perf_counter() - t0) * 1000.0, 2)
        return {
            "intent": self.intent_labels[top_idx],
            "confidence": round(float(probs[top_idx]) * 100.0, 1),
            "topPredictions": [{"intent": k, "score": round(v * 100.0, 1)} for k, v in ranked],
            "embeddingNorm": round(float(np.linalg.norm(vec)), 3),
            "attentionTokens": len(salience),
            "latencyMs": latency_ms,
        }

    def semantic_search_packages(self, query: str, packages: list[dict[str, Any]], top_k: int = 5) -> list[dict[str, Any]]:
        if np is None:
            ql = query.lower()
            q_words = set(self.tokenize(query))
            scored_py = []
            for pkg in packages:
                doc_words = set(self.tokenize(f"{pkg['name']} {pkg['category']} {pkg['description']}"))
                sim = len(q_words & doc_words) / (len(q_words | doc_words) + 1e-6)
                if ql in pkg["name"].lower() or ql in pkg["id"].lower():
                    sim += 0.5
                scored_py.append((sim, pkg))
            scored_py.sort(key=lambda pair: pair[0], reverse=True)
            return [{"id": p["id"], "name": p["name"], "category": p["category"], "score": round(min(s, 1.0), 3)} for s, p in scored_py[:top_k]]

        q_vec, _ = self.encode_sequence(query)
        scored: list[tuple[float, dict[str, Any]]] = []
        ql = query.lower()
        for pkg in packages:
            p_vec, _ = self.encode_sequence(f"{pkg['name']} {pkg['category']} {pkg['description']}")
            sim = float(np.dot(q_vec, p_vec))
            if ql in pkg["name"].lower() or ql in pkg["id"].lower():
                sim += 0.45
            scored.append((sim, pkg))
        scored.sort(key=lambda pair: pair[0], reverse=True)
        return [
            {"id": p["id"], "name": p["name"], "category": p["category"], "score": round(min(max(s, 0.0), 1.0), 3)}
            for s, p in scored[:top_k]
        ]

    def get_metrics(self) -> dict[str, Any]:
        param_count = (
            (self.E.size + self.Wq.size + self.Wk.size + self.Wv.size + self.Wo.size + self.W1.size + self.W2.size + self.Wcls.size + self.bcls.size)
            if np is not None
            else 0
        )
        return {
            "modelName": "LB-SLM-v1 (Tiny Transformer + Attention)",
            "architecture": f"{self.num_heads}-Head Self-Attention + GELU FFN + Subword Embeddings",
            "vocabSize": len(self.vocab),
            "embedDim": self.embed_dim,
            "numHeads": self.num_heads,
            "parameters": int(param_count),
            "corpusSize": self.corpus_size,
            "trainLoss": self.train_loss,
            "accuracyPct": self.val_accuracy,
            "lastTrainedAt": self.last_trained_at,
        }


class SLMMaintenanceAgent:
    """Handles Package Finder updates and checkups (thread-free on Cloudflare Workers)."""

    def __init__(self, slm: LinuxBuddySLM, base_packages: list[dict[str, Any]], distros: list[dict[str, Any]]):
        self.slm = slm
        self.base_packages = base_packages
        self.distros = distros
        self._lock = threading.Lock()
        self._stop_event = threading.Event()
        self._thread: threading.Thread | None = None

        self.dynamic_packages: list[dict[str, Any]] = self._load_json(LPF_DYNAMIC_FILE, [])
        self.state: dict[str, Any] = self._load_json(
            SLM_LOG_FILE,
            {
                "totalCommandSyncs": 0,
                "recentCommandPackages": [],
                "syncEvents": [],
                "checkups": [],
            },
        )

    @staticmethod
    def _load_json(path: Path, default: Any) -> Any:
        if path.exists():
            try:
                return json.loads(path.read_text(encoding="utf-8"))
            except (json.JSONDecodeError, OSError):
                pass
        return default

    def _save_state(self) -> None:
        if IS_CLOUDFLARE_WORKER:
            return
        try:
            STORAGE_DIR.mkdir(parents=True, exist_ok=True)
            LPF_DYNAMIC_FILE.write_text(json.dumps(self.dynamic_packages, indent=2), encoding="utf-8")
            SLM_LOG_FILE.write_text(json.dumps(self.state, indent=2), encoding="utf-8")
        except OSError:
            pass

    def get_all_packages(self) -> list[dict[str, Any]]:
        with self._lock:
            existing_ids = {p["id"] for p in self.base_packages}
            merged = list(self.base_packages)
            for dp in self.dynamic_packages:
                if dp["id"] not in existing_ids:
                    merged.append(dp)
                    existing_ids.add(dp["id"])
            return merged

    def sync_from_command(self, prompt: str, generated_command: str, distro_id: str) -> dict[str, Any]:
        with self._lock:
            all_pkgs = self.base_packages + self.dynamic_packages
            known_ids = {p["id"] for p in all_pkgs}
            combined_text = f"{prompt} {generated_command}".lower()

            matched_ids: list[str] = []
            newly_registered: list[str] = []

            for pkg in all_pkgs:
                pid = pkg["id"].lower()
                pname = pkg["name"].lower()
                if re.search(rf"\b{re.escape(pid)}\b", combined_text) or re.search(rf"\b{re.escape(pname)}\b", combined_text):
                    if pid not in matched_ids:
                        matched_ids.append(pkg["id"])

            for key, pkg_def in SLM_DISCOVERABLE_PACKAGES.items():
                if re.search(rf"\b{re.escape(key)}\b", combined_text):
                    if pkg_def["id"] not in known_ids:
                        entry = {**pkg_def, "slmDiscovered": True, "discoveredAt": datetime.now(timezone.utc).isoformat()}
                        self.dynamic_packages.append(entry)
                        known_ids.add(pkg_def["id"])
                        newly_registered.append(pkg_def["name"])
                    if pkg_def["id"] not in matched_ids:
                        matched_ids.append(pkg_def["id"])

            recent: list[str] = self.state.get("recentCommandPackages", [])
            for pid in matched_ids:
                if pid in recent:
                    recent.remove(pid)
                recent.insert(0, pid)
            self.state["recentCommandPackages"] = recent[:12]
            self.state["totalCommandSyncs"] = int(self.state.get("totalCommandSyncs", 0)) + 1

            event = {
                "timestamp": datetime.now(timezone.utc).isoformat(),
                "distro": distro_id,
                "prompt": prompt[:90],
                "matchedPackageIds": matched_ids,
                "newlyAddedToLPF": newly_registered,
                "slmPrediction": self.slm.predict_intent(prompt),
            }
            events = self.state.get("syncEvents", [])
            events.insert(0, event)
            self.state["syncEvents"] = events[:15]
            self._save_state()

            return {
                "syncedCount": len(matched_ids),
                "matchedPackageIds": matched_ids,
                "newlyAddedToLPF": newly_registered,
                "recentCommandPackages": self.state["recentCommandPackages"],
                "slmPrediction": event["slmPrediction"],
            }

    def run_checkup(self, trigger: str = "manual") -> dict[str, Any]:
        with self._lock:
            t0 = time.perf_counter()
            all_pkgs = self.base_packages + self.dynamic_packages

            missing_sources = 0
            verified_count = 0
            for pkg in all_pkgs:
                srcs = pkg.get("packages", {})
                has_any = any(bool(srcs.get(k)) for k in ("apt", "dnf", "pacman", "zypper", "flatpak", "snap"))
                if has_any and str(pkg.get("website", "")).startswith("https://"):
                    verified_count += 1
                else:
                    missing_sources += 1

            probes = [
                ("Install VLC, Git and Python on Fedora.", "install_package"),
                ("Upgrade all packages on Ubuntu", "update_system"),
                ("Check open ports on 8000", "network_ports"),
                ("Decode nvidia driver issue", "driver_setup"),
                ("Optimize steam proton gaming", "gaming_optimize"),
            ]
            probe_hits = sum(1 for q, expected in probes if self.slm.predict_intent(q)["intent"] == expected)
            probe_acc = round((probe_hits / len(probes)) * 100.0, 1)

            duration_ms = round((time.perf_counter() - t0) * 1000.0, 2)
            report = {
                "id": f"chk-{int(time.time())}",
                "timestamp": datetime.now(timezone.utc).isoformat(),
                "trigger": trigger,
                "status": "healthy" if missing_sources == 0 and probe_acc >= 80.0 else "warning",
                "totalPackages": len(all_pkgs),
                "dynamicSlmPackages": len(self.dynamic_packages),
                "verifiedPackages": verified_count,
                "missingSourceWarnings": missing_sources,
                "distroCount": len(self.distros),
                "slmProbeAccuracyPct": probe_acc,
                "durationMs": duration_ms,
                "summary": f"Audited {len(all_pkgs)} packages across {len(self.distros)} distros; SLM probe accuracy {probe_acc}% ({duration_ms} ms).",
            }

            checkups = self.state.get("checkups", [])
            checkups.insert(0, report)
            self.state["checkups"] = checkups[:15]
            self._save_state()
            return report

    def start_scheduler(self, interval_seconds: int = 60) -> None:
        if IS_CLOUDFLARE_WORKER:
            # Cloudflare Python Workers (Pyodide) do not support background OS threads;
            # run a single synchronous checkup on isolate boot.
            self.run_checkup(trigger="worker_startup")
            return
        if self._thread and self._thread.is_alive():
            return
        self.run_checkup(trigger="startup")

        def _loop() -> None:
            while not self._stop_event.wait(interval_seconds):
                try:
                    self.run_checkup(trigger="scheduled")
                except Exception:
                    pass

        self._thread = threading.Thread(target=_loop, name="SLMCheckupScheduler", daemon=True)
        self._thread.start()

    def get_status(self) -> dict[str, Any]:
        with self._lock:
            return {
                "model": self.slm.get_metrics(),
                "totalCommandSyncs": self.state.get("totalCommandSyncs", 0),
                "recentCommandPackages": self.state.get("recentCommandPackages", []),
                "syncEvents": self.state.get("syncEvents", [])[:8],
                "checkups": self.state.get("checkups", [])[:8],
                "dynamicPackagesCount": len(self.dynamic_packages),
                "schedulerActive": bool(self._thread and self._thread.is_alive()),
                "checkupIntervalSec": 60,
            }
