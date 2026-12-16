# Linux Buddy

**One Linux. One Buddy.**

Linux Buddy is an all-in-one web platform built with a **Python (Flask)** backend and a **React + TypeScript + Tailwind CSS** frontend, featuring a crisp white background with green and black accents (plus an optional dark mode toggle).

## Supported Distributions
- Ubuntu (`apt`)
- Fedora (`dnf`)
- Debian (`apt`)
- Arch Linux (`pacman`)
- Linux Mint (`apt`)
- Pop!_OS (`apt`)
- openSUSE (`zypper`)
- Manjaro (`pacman`)

## Modules Included
1. **Home / Dashboard**: Global search (`Ctrl+K`), distribution selector, quick-access tools, popular commands, recently added software, trending fixes, community posts, and learning tracks.
2. **Linux Command Generator**: Translates plain English tasks into distro-validated commands with token breakdown, step-by-step guide, risks, alternatives, copy, and `.sh` download.
3. **Linux Package Finder (LPF)**: Search & filter verified official packages across APT, DNF, Pacman, Zypper, Flatpak, and Snap, multi-select apps, and export combined `.sh` scripts.
4. **Linux Error Decoder**: Paste terminal errors to identify root causes and copyable distro-specific resolution steps.
5. **Hardware & Driver Compatibility**: NVIDIA, AMD, Intel, Wi-Fi, PipeWire Audio/Bluetooth, and CUPS Printers per distro.
6. **Linux Gaming Hub**: Proton compatibility, anti-cheat notes, launch flags, and one-click gaming stack scripts.
7. **Learning Center**: Interactive lessons, command references, and quizzes with progress tracking.
8. **Community Knowledge Base**: Share, filter, upvote, and bookmark fixes persisted in `backend/storage/community.json`.

## Running on Local & Network Address (`0.0.0.0`)

### Production Mode (Single Python Server via `app.py`)
```bash
npm run build
python app.py
```
Serves both the Python API and the built UI on `http://0.0.0.0:8000` (reachable at `http://localhost:8000` and `http://<your-lan-ip>:8000`).

### Development Mode (Vite + Python Backend)
```bash
npm run dev
```
Starts Python Flask on `0.0.0.0:8000` and Vite on `0.0.0.0:5173` (proxying `/api` to Python).

