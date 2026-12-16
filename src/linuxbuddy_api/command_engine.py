"""Natural-language Linux command generator, distro validator, package script builder, and error decoder."""

from __future__ import annotations

import re
from typing import Any

from .data import DISTROS, ERROR_PATTERNS, PACKAGES

DISTRO_MAP = {d["id"]: d for d in DISTROS}
PACKAGE_MAP = {p["id"]: p for p in PACKAGES}

# Verified CLI & alias mappings per package manager (no invented URLs/names).
PACKAGE_ALIASES: dict[str, dict[str, str]] = {
    "vlc": {"apt": "vlc", "dnf": "vlc", "pacman": "vlc", "zypper": "vlc", "flatpak": "org.videolan.VLC"},
    "git": {"apt": "git", "dnf": "git", "pacman": "git", "zypper": "git"},
    "python": {"apt": "python3", "dnf": "python3", "pacman": "python", "zypper": "python3"},
    "python3": {"apt": "python3", "dnf": "python3", "pacman": "python", "zypper": "python3"},
    "pip": {"apt": "python3-pip", "dnf": "python3-pip", "pacman": "python-pip", "zypper": "python3-pip"},
    "vscode": {"pacman": "code", "flatpak": "com.visualstudio.code", "snap": "code --classic"},
    "visual studio code": {"pacman": "code", "flatpak": "com.visualstudio.code", "snap": "code --classic"},
    "vs code": {"pacman": "code", "flatpak": "com.visualstudio.code", "snap": "code --classic"},
    "gimp": {"apt": "gimp", "dnf": "gimp", "pacman": "gimp", "zypper": "gimp", "flatpak": "org.gimp.GIMP"},
    "docker": {"apt": "docker.io", "dnf": "docker", "pacman": "docker", "zypper": "docker"},
    "node": {"apt": "nodejs", "dnf": "nodejs", "pacman": "nodejs", "zypper": "nodejs"},
    "nodejs": {"apt": "nodejs", "dnf": "nodejs", "pacman": "nodejs", "zypper": "nodejs"},
    "npm": {"apt": "npm", "dnf": "npm", "pacman": "npm", "zypper": "npm"},
    "nginx": {"apt": "nginx", "dnf": "nginx", "pacman": "nginx", "zypper": "nginx"},
    "postgresql": {"apt": "postgresql", "dnf": "postgresql-server", "pacman": "postgresql", "zypper": "postgresql-server"},
    "postgres": {"apt": "postgresql", "dnf": "postgresql-server", "pacman": "postgresql", "zypper": "postgresql-server"},
    "curl": {"apt": "curl", "dnf": "curl", "pacman": "curl", "zypper": "curl"},
    "wget": {"apt": "wget", "dnf": "wget", "pacman": "wget", "zypper": "wget"},
    "htop": {"apt": "htop", "dnf": "htop", "pacman": "htop", "zypper": "htop"},
    "btop": {"apt": "btop", "dnf": "btop", "pacman": "btop", "zypper": "btop"},
    "neovim": {"apt": "neovim", "dnf": "neovim", "pacman": "neovim", "zypper": "neovim"},
    "vim": {"apt": "vim", "dnf": "vim", "pacman": "vim", "zypper": "vim"},
    "nano": {"apt": "nano", "dnf": "nano", "pacman": "nano", "zypper": "nano"},
    "tmux": {"apt": "tmux", "dnf": "tmux", "pacman": "tmux", "zypper": "tmux"},
    "zsh": {"apt": "zsh", "dnf": "zsh", "pacman": "zsh", "zypper": "zsh"},
    "ffmpeg": {"apt": "ffmpeg", "dnf": "ffmpeg", "pacman": "ffmpeg", "zypper": "ffmpeg"},
    "obs": {"apt": "obs-studio", "dnf": "obs-studio", "pacman": "obs-studio", "zypper": "obs-studio", "flatpak": "com.obsproject.Studio"},
    "obs studio": {"apt": "obs-studio", "dnf": "obs-studio", "pacman": "obs-studio", "zypper": "obs-studio", "flatpak": "com.obsproject.Studio"},
    "blender": {"apt": "blender", "dnf": "blender", "pacman": "blender", "zypper": "blender", "flatpak": "org.blender.Blender"},
    "inkscape": {"apt": "inkscape", "dnf": "inkscape", "pacman": "inkscape", "zypper": "inkscape", "flatpak": "org.inkscape.Inkscape"},
    "firefox": {"apt": "firefox", "dnf": "firefox", "pacman": "firefox", "zypper": "MozillaFirefox", "flatpak": "org.mozilla.firefox"},
    "chromium": {"apt": "chromium", "dnf": "chromium", "pacman": "chromium", "zypper": "chromium", "flatpak": "org.chromium.Chromium"},
    "steam": {"apt": "steam-installer", "dnf": "steam", "pacman": "steam", "zypper": "steam", "flatpak": "com.valvesoftware.Steam"},
    "lutris": {"apt": "lutris", "dnf": "lutris", "pacman": "lutris", "zypper": "lutris", "flatpak": "net.lutris.Lutris"},
    "discord": {"pacman": "discord", "zypper": "discord", "flatpak": "com.discordapp.Discord", "snap": "discord"},
    "obsidian": {"pacman": "obsidian", "flatpak": "md.obsidian.Obsidian"},
    "libreoffice": {"apt": "libreoffice", "dnf": "libreoffice", "pacman": "libreoffice-fresh", "zypper": "libreoffice"},
    "timeshift": {"apt": "timeshift", "dnf": "timeshift", "pacman": "timeshift", "zypper": "timeshift"},
    "ufw": {"apt": "ufw", "dnf": "ufw", "pacman": "ufw", "zypper": "ufw"},
    "tree": {"apt": "tree", "dnf": "tree", "pacman": "tree", "zypper": "tree"},
    "unzip": {"apt": "unzip", "dnf": "unzip", "pacman": "unzip", "zypper": "unzip"},
    "jq": {"apt": "jq", "dnf": "jq", "pacman": "jq", "zypper": "jq"},
    "ripgrep": {"apt": "ripgrep", "dnf": "ripgrep", "pacman": "ripgrep", "zypper": "ripgrep"},
    "sqlite": {"apt": "sqlite3", "dnf": "sqlite", "pacman": "sqlite", "zypper": "sqlite3"},
}

DISTRO_KEYWORDS: list[tuple[str, str]] = [
    ("pop!_os", "popos"),
    ("pop os", "popos"),
    ("popos", "popos"),
    ("linux mint", "mint"),
    ("mint", "mint"),
    ("opensuse", "opensuse"),
    ("suse", "opensuse"),
    ("arch linux", "arch"),
    ("arch", "arch"),
    ("manjaro", "manjaro"),
    ("fedora", "fedora"),
    ("debian", "debian"),
    ("ubuntu", "ubuntu"),
]


def detect_distro_from_prompt(prompt: str, fallback_distro: str) -> tuple[str, bool]:
    lower = prompt.lower()
    for kw, distro_id in DISTRO_KEYWORDS:
        if re.search(rf"\b{re.escape(kw)}\b", lower):
            return distro_id, True
    return (fallback_distro if fallback_distro in DISTRO_MAP else "ubuntu"), False


def _format_install_command(pm: str, pkgs: list[str]) -> str:
    joined = " ".join(pkgs)
    if pm == "apt":
        return f"sudo apt update && sudo apt install {joined} -y"
    if pm == "dnf":
        return f"sudo dnf install {joined} -y"
    if pm == "pacman":
        return f"sudo pacman -S --needed {joined}"
    if pm == "zypper":
        return f"sudo zypper install -y {joined}"
    return f"sudo apt install {joined} -y"


def _extract_requested_packages(prompt: str) -> list[str]:
    lower = prompt.lower()
    # Strip trailing distro phrase like "on fedora" / "for ubuntu"
    cleaned = re.sub(
        r"\b(?:on|in|for|using)\s+(?:ubuntu|fedora|debian|arch linux|arch|linux mint|mint|pop!?_?os|opensuse|manjaro)\b.*$",
        "",
        lower,
    ).strip(" .!?")

    # Remove action verbs
    cleaned = re.sub(
        r"^(?:please\s+)?(?:can you\s+)?(?:how to\s+)?(?:install|setup|set up|get|add|download)\s+",
        "",
        cleaned,
    )

    found_with_pos: list[tuple[int, str]] = []
    # Match longest aliases first, recording original string position so order matches user input
    for alias in sorted(PACKAGE_ALIASES.keys(), key=len, reverse=True):
        pattern = rf"\b{re.escape(alias)}\b"
        match = re.search(pattern, cleaned)
        if match:
            if alias == "python" and any(item == "python3" for _, item in found_with_pos):
                continue
            found_with_pos.append((match.start(), alias))
            cleaned = re.sub(pattern, lambda m: " " * len(m.group(0)), cleaned)

    found_with_pos.sort(key=lambda pair: pair[0])
    found = [alias for _, alias in found_with_pos]

    # Check if leftover explicit tokens look like package names (e.g., user asks for a CLI tool)
    leftover_tokens = [
        tok.strip(",.;:")
        for tok in re.split(r"[\s,]+|\band\b", cleaned)
        if tok.strip(",.;:")
    ]
    stopwords = {
        "and", "or", "with", "the", "a", "an", "on", "for", "in", "to", "my",
        "system", "linux", "packages", "package", "apps", "app", "software", "please",
    }
    for tok in leftover_tokens:
        if tok and tok not in stopwords and re.fullmatch(r"[a-z0-9][a-z0-9.+_-]{1,32}", tok):
            if tok not in found:
                found.append(tok)

    return found


def generate_command(prompt: str, distro_id: str = "ubuntu") -> dict[str, Any]:
    raw_prompt = (prompt or "").strip()
    if not raw_prompt:
        return {
            "ok": False,
            "error": "Please enter a task in plain English (for example: 'Install VLC, Git and Python on Fedora').",
        }

    resolved_distro_id, distro_detected_in_text = detect_distro_from_prompt(raw_prompt, distro_id)
    distro = DISTRO_MAP[resolved_distro_id]
    pm = distro["packageManager"]
    lower = raw_prompt.lower()

    # 1. Package installation intent
    if re.search(r"\b(install|setup|set up|add|get)\b", lower) and not re.search(
        r"\b(docker container|ssh key|firewall|cron|nvidia|driver)\b", lower
    ):
        requested = _extract_requested_packages(raw_prompt)
        if requested:
            native_pkgs: list[str] = []
            flatpak_pkgs: list[str] = []
            unverified: list[str] = []
            notes: list[str] = []

            for item in requested:
                alias_entry = PACKAGE_ALIASES.get(item)
                if alias_entry:
                    if pm in alias_entry:
                        native_pkgs.append(alias_entry[pm])
                    elif "flatpak" in alias_entry:
                        flatpak_pkgs.append(alias_entry["flatpak"])
                        notes.append(
                            f"'{item}' is not in default {distro['name']} {pm} repos; Flatpak ({alias_entry['flatpak']}) is recommended."
                        )
                    if item == "vlc" and resolved_distro_id == "fedora":
                        notes.append(
                            "On Fedora, `vlc` via `dnf` requires RPM Fusion Free enabled; otherwise use Flatpak (`org.videolan.VLC`)."
                        )
                    if item == "docker":
                        notes.append(
                            "After installing Docker, run `sudo systemctl enable --now docker` to start the daemon."
                        )
                else:
                    native_pkgs.append(item)
                    unverified.append(item)

            commands: list[str] = []
            if native_pkgs:
                commands.append(_format_install_command(pm, native_pkgs))
            if flatpak_pkgs:
                commands.append(f"flatpak install -y flathub {' '.join(flatpak_pkgs)}")

            primary_cmd = " && ".join(commands) if len(commands) > 1 else commands[0]

            # Build alternatives
            alternatives: list[dict[str, str]] = []
            all_flatpaks = [
                PACKAGE_ALIASES[item]["flatpak"]
                for item in requested
                if item in PACKAGE_ALIASES and "flatpak" in PACKAGE_ALIASES[item]
            ]
            if all_flatpaks:
                alternatives.append({
                    "label": "Install desktop apps via Flathub (sandboxed)",
                    "command": f"flatpak install -y flathub {' '.join(all_flatpaks)}",
                })
            if native_pkgs and pm != "apt":
                alternatives.append({
                    "label": "Search repositories first to verify exact package names",
                    "command": f"{distro['searchCmd']} {native_pkgs[0]}",
                })

            risks = [
                "Always review package lists before confirming `sudo` operations.",
            ]
            if unverified:
                risks.append(
                    f"Unverified package token(s): {', '.join(unverified)}. Run `{distro['searchCmd']} <name>` first if installation reports 'not found'."
                )
            risks.extend(notes)

            syntax_parts = [
                {"token": "sudo", "meaning": "Executes the package manager with root privileges."},
                {"token": pm, "meaning": f"Official package manager for {distro['name']}."},
            ]
            if pm == "apt":
                syntax_parts.append({"token": "apt update", "meaning": "Refreshes local package metadata before installing."})
            if pm in ("apt", "dnf", "zypper"):
                syntax_parts.append({"token": "-y", "meaning": "Automatically confirms installation prompts."})
            elif pm == "pacman":
                syntax_parts.append({"token": "-S --needed", "meaning": "Syncs packages and skips already up-to-date ones."})
            if native_pkgs:
                syntax_parts.append({"token": " ".join(native_pkgs), "meaning": "Verified target package identifiers."})

            return {
                "ok": True,
                "intent": "Package Installation",
                "distro": distro,
                "distroDetectedInPrompt": distro_detected_in_text,
                "command": primary_cmd,
                "syntax": f"{distro['installPrefix']} <package-1> <package-2>",
                "explanation": f"Installs {', '.join(requested)} on {distro['name']} using {pm.upper()}" + (" and Flathub." if flatpak_pkgs else "."),
                "breakdown": syntax_parts,
                "steps": [
                    "Open your terminal (`Ctrl+Alt+T` on most desktops).",
                    "Paste and run the generated command, then enter your sudo password when prompted.",
                    "Wait for package verification and installation to complete.",
                ],
                "riskLevel": "low" if not unverified else "medium",
                "risks": risks,
                "alternatives": alternatives,
                "validated": len(unverified) == 0,
            }

    # 2. System update / upgrade
    if re.search(r"\b(update|upgrade|sync packages|refresh repo)\b", lower):
        return {
            "ok": True,
            "intent": "System Update & Upgrade",
            "distro": distro,
            "distroDetectedInPrompt": distro_detected_in_text,
            "command": distro["upgradeCmd"],
            "syntax": distro["upgradeCmd"],
            "explanation": f"Refreshes repository metadata and upgrades all installed packages on {distro['name']}.",
            "breakdown": [
                {"token": "sudo", "meaning": "Runs the upgrade with administrator privileges."},
                {"token": distro["upgradeCmd"].replace("sudo ", ""), "meaning": f"Standard {distro['name']} full upgrade sequence."},
            ],
            "steps": [
                "Save open work before upgrading core libraries or kernels.",
                "Run the command and review the list of packages to be upgraded.",
                "Reboot if a new Linux kernel or GPU driver was installed.",
            ],
            "riskLevel": "low",
            "risks": [
                "On rolling-release distros (Arch/Manjaro/openSUSE Tumbleweed), check release news or create a snapshot before major upgrades.",
            ],
            "alternatives": [
                {"label": "Check available updates without installing", "command": distro["updateCmd"]},
                {"label": "Also update Flatpak apps", "command": "flatpak update -y"},
            ],
            "validated": True,
        }

    # 3. Remove / uninstall package
    if re.search(r"\b(remove|uninstall|delete package|purge)\b", lower):
        target = _extract_requested_packages(re.sub(r"\b(remove|uninstall|delete|purge)\b", "install", lower))
        pkg_tokens = [PACKAGE_ALIASES.get(t, {}).get(pm, t) for t in target] or ["<package-name>"]
        cmd = f"{distro['removeCmd']} {' '.join(pkg_tokens)}"
        return {
            "ok": True,
            "intent": "Package Removal",
            "distro": distro,
            "distroDetectedInPrompt": distro_detected_in_text,
            "command": cmd,
            "syntax": f"{distro['removeCmd']} <package>",
            "explanation": f"Removes the specified package(s) cleanly on {distro['name']}.",
            "breakdown": [
                {"token": distro["removeCmd"], "meaning": f"{distro['name']} package removal command."},
                {"token": " ".join(pkg_tokens), "meaning": "Target package(s) to uninstall."},
            ],
            "steps": [
                "Inspect the dependency list shown before confirming removal.",
                "Run cleanup afterward if unused dependencies remain.",
            ],
            "riskLevel": "medium",
            "risks": [
                "Always read the list of dependent packages to be removed so you don't accidentally uninstall desktop components.",
            ],
            "alternatives": [
                {"label": "Remove orphaned dependencies and clear cache", "command": distro["cleanCmd"]},
            ],
            "validated": True,
        }

    # 4. Find large files / disk space
    if re.search(r"\b(disk space|storage|large file|biggest file|free space|full disk)\b", lower):
        return {
            "ok": True,
            "intent": "Disk Usage & Large File Audit",
            "distro": distro,
            "distroDetectedInPrompt": distro_detected_in_text,
            "command": "df -h && find ~ -type f -size +100M -exec ls -lh {} + 2>/dev/null",
            "syntax": "df -h && find <path> -type f -size +<size> -exec ls -lh {} +",
            "explanation": "Displays mounted filesystem usage in human-readable units, then lists files over 100 MB in your home directory.",
            "breakdown": [
                {"token": "df -h", "meaning": "Shows used and available space per mounted filesystem."},
                {"token": "find ~ -type f -size +100M", "meaning": "Searches home folder for regular files larger than 100 MB."},
                {"token": "2>/dev/null", "meaning": "Suppresses unreadable-directory warnings."},
            ],
            "steps": [
                "Run the command to identify full partitions and oversized files.",
                "Inspect `/var` separately with `sudo du -xhd1 /var | sort -h` if `/` is full.",
            ],
            "riskLevel": "low",
            "risks": ["Read-only inspection command—safe to run anytime."],
            "alternatives": [
                {"label": "Sort top-level home folders by size", "command": "du -sh ~/* | sort -h"},
            ],
            "validated": True,
        }

    # 5. Find files or search text inside files
    if re.search(r"\b(find file|search file|search text|grep|locate)\b", lower):
        quoted = re.findall(r"['\"]([^'\"]+)['\"]", raw_prompt)
        term = quoted[0] if quoted else "pattern"
        if re.search(r"\b(text|inside|content|string|grep)\b", lower):
            cmd = f'grep -rn "{term}" .'
            syntax = 'grep -rn "<text>" <directory>'
            explain = f'Recursively searches for "{term}" inside files in the current directory with line numbers.'
        else:
            cmd = f'find . -iname "*{term}*" 2>/dev/null'
            syntax = 'find <directory> -iname "*<name>*"'
            explain = f'Recursively finds files matching "{term}" (case-insensitive) starting from the current folder.'
        return {
            "ok": True,
            "intent": "File & Text Search",
            "distro": distro,
            "distroDetectedInPrompt": distro_detected_in_text,
            "command": cmd,
            "syntax": syntax,
            "explanation": explain,
            "breakdown": [
                {"token": cmd.split()[0], "meaning": "Standard POSIX search utility."},
                {"token": "-rn / -iname", "meaning": "Recursive + line numbers (grep) or case-insensitive name match (find)."},
            ],
            "steps": ["Navigate to the target directory (`cd /path`) and run the command."],
            "riskLevel": "low",
            "risks": ["Read-only search; safe to execute."],
            "alternatives": [
                {"label": "Fast recursive search with ripgrep (if installed)", "command": f'rg "{term}"'},
            ],
            "validated": True,
        }

    # 6. Open ports / listening sockets / network diagnostics
    if re.search(r"\b(port|listening|network|ip address|dns|ping|socket)\b", lower):
        port_match = re.search(r"\b(\d{2,5})\b", lower)
        if port_match:
            port = port_match.group(1)
            cmd = f"sudo ss -tulpn | grep :{port}"
            explain = f"Checks which process and PID is listening on port {port}."
        elif "ip" in lower:
            cmd = "ip -br addr"
            explain = "Displays a concise table of network interfaces and IPv4/IPv6 addresses."
        else:
            cmd = "sudo ss -tulpn"
            explain = "Lists all active TCP/UDP listening ports and the programs bound to them."
        return {
            "ok": True,
            "intent": "Network & Port Inspection",
            "distro": distro,
            "distroDetectedInPrompt": distro_detected_in_text,
            "command": cmd,
            "syntax": "sudo ss -tulpn",
            "explanation": explain,
            "breakdown": [
                {"token": "ss", "meaning": "Modern socket statistics utility replacing netstat."},
                {"token": "-tulpn", "meaning": "Show TCP (-t), UDP (-u), Listening (-l), Process (-p), Numeric ports (-n)."},
            ],
            "steps": ["Run the command in terminal to view active network sockets."],
            "riskLevel": "low",
            "risks": ["Read-only diagnostic command."],
            "alternatives": [
                {"label": "Check NetworkManager interface status", "command": "nmcli device status"},
            ],
            "validated": True,
        }

    # 7. Firewall (UFW / Firewalld)
    if re.search(r"\b(firewall|allow port|open port|ufw|firewalld)\b", lower):
        port_match = re.search(r"\b(\d{2,5})\b", lower)
        port = port_match.group(1) if port_match else "8000"
        if resolved_distro_id in ("fedora", "opensuse"):
            cmd = f"sudo firewall-cmd --add-port={port}/tcp --permanent && sudo firewall-cmd --reload"
            syntax = "sudo firewall-cmd --add-port=<port>/tcp --permanent && sudo firewall-cmd --reload"
            explain = f"Opens TCP port {port} permanently in firewalld (default on {distro['name']}) and reloads rules."
        else:
            cmd = f"sudo ufw allow {port}/tcp && sudo ufw status verbose"
            syntax = "sudo ufw allow <port>/tcp"
            explain = f"Allows incoming TCP traffic on port {port} using UFW and prints active firewall rules."
        return {
            "ok": True,
            "intent": "Firewall Rule Management",
            "distro": distro,
            "distroDetectedInPrompt": distro_detected_in_text,
            "command": cmd,
            "syntax": syntax,
            "explanation": explain,
            "breakdown": [
                {"token": "ufw / firewall-cmd", "meaning": f"Standard firewall controller on {distro['name']}."},
                {"token": f"{port}/tcp", "meaning": "Target TCP port number to expose."},
            ],
            "steps": [
                "Run the command to allow traffic on the specified port.",
                "Verify only intended services are exposed on public interfaces.",
            ],
            "riskLevel": "medium",
            "risks": ["Opening ports exposes listening services to your LAN or internet; restrict to trusted ports only."],
            "alternatives": [],
            "validated": True,
        }

    # 8. Systemd services (start/stop/restart/status/logs)
    if re.search(r"\b(service|systemd|systemctl|restart|status|logs|journalctl|daemon)\b", lower):
        svc_match = re.search(r"\b(nginx|docker|ssh|sshd|postgresql|mysql|apache2|httpd|cups|networkmanager)\b", lower)
        svc = svc_match.group(1) if svc_match else "<service-name>"
        if "log" in lower:
            cmd = f"sudo journalctl -xeu {svc} -n 50 --no-pager"
        elif "restart" in lower:
            cmd = f"sudo systemctl restart {svc} && systemctl status {svc}"
        elif "stop" in lower:
            cmd = f"sudo systemctl stop {svc}"
        elif "enable" in lower or "start" in lower:
            cmd = f"sudo systemctl enable --now {svc}"
        else:
            cmd = f"systemctl status {svc}"
        return {
            "ok": True,
            "intent": "Systemd Service Management",
            "distro": distro,
            "distroDetectedInPrompt": distro_detected_in_text,
            "command": cmd,
            "syntax": "sudo systemctl <start|stop|restart|status|enable> <service>",
            "explanation": f"Controls or inspects the `{svc}` systemd unit on {distro['name']}.",
            "breakdown": [
                {"token": "systemctl / journalctl", "meaning": "Systemd service manager and structured log viewer."},
                {"token": svc, "meaning": "Target service unit name."},
            ],
            "steps": ["Replace `<service-name>` if needed and inspect the output status."],
            "riskLevel": "low",
            "risks": ["Stopping critical networking or display services will interrupt active sessions."],
            "alternatives": [
                {"label": "List all failed systemd services", "command": "systemctl --failed"},
            ],
            "validated": True,
        }

    # 9. Permissions (chmod / chown)
    if re.search(r"\b(permission|executable|chmod|chown|owner|ownership)\b", lower):
        if "owner" in lower or "chown" in lower:
            cmd = "sudo chown -R $USER:$USER ./target-folder"
            syntax = "sudo chown -R <user>:<group> <path>"
            explain = "Changes ownership of a folder and its contents to your current user."
        else:
            cmd = "chmod +x ./script.sh"
            syntax = "chmod +x <file>"
            explain = "Marks a script file as executable without making it world-writable."
        return {
            "ok": True,
            "intent": "File Permissions & Ownership",
            "distro": distro,
            "distroDetectedInPrompt": distro_detected_in_text,
            "command": cmd,
            "syntax": syntax,
            "explanation": explain,
            "breakdown": [
                {"token": cmd.split()[0], "meaning": "Changes file mode bits (`chmod`) or owner (`chown`)."},
            ],
            "steps": ["Replace the target file/folder path and verify with `ls -la`."],
            "riskLevel": "medium",
            "risks": ["Avoid `chmod 777`—it allows any local user/process to modify executable files."],
            "alternatives": [
                {"label": "Standard secure file permissions (644 files, 755 dirs)", "command": "chmod 644 file.txt && chmod 755 folder/"},
            ],
            "validated": True,
        }

    # 10. Compress / Extract archives
    if re.search(r"\b(extract|untar|unzip|compress|archive|tar\.gz|zip)\b", lower):
        if "compress" in lower or "create" in lower:
            cmd = "tar -czvf archive.tar.gz ./folder"
            syntax = "tar -czvf <output.tar.gz> <source-folder>"
            explain = "Creates a gzip-compressed tarball archive of a directory."
        elif "zip" in lower and "tar" not in lower:
            cmd = "unzip archive.zip -d ./output-dir"
            syntax = "unzip <file.zip> -d <destination>"
            explain = "Extracts a `.zip` archive cleanly into a dedicated output directory."
        else:
            cmd = "tar -xzvf archive.tar.gz"
            syntax = "tar -xzvf <file.tar.gz>"
            explain = "Extracts a gzip-compressed `.tar.gz` archive into the current directory."
        return {
            "ok": True,
            "intent": "Archive Compression & Extraction",
            "distro": distro,
            "distroDetectedInPrompt": distro_detected_in_text,
            "command": cmd,
            "syntax": syntax,
            "explanation": explain,
            "breakdown": [
                {"token": "-x / -c", "meaning": "Extract (`-x`) or Create (`-c`) archive."},
                {"token": "-zvf", "meaning": "Gzip filter (`z`), verbose output (`v`), target file (`f`)."},
            ],
            "steps": ["Replace the archive filename and run in your target directory."],
            "riskLevel": "low",
            "risks": ["Inspect untrusted archives first with `tar -tzvf archive.tar.gz` before extracting."],
            "alternatives": [],
            "validated": True,
        }

    # 11. SSH key / remote login
    if re.search(r"\b(ssh|keygen|remote login|copy-id)\b", lower):
        cmd = 'ssh-keygen -t ed25519 -C "you@example.com" && ssh-copy-id user@server-ip'
        return {
            "ok": True,
            "intent": "SSH Key Generation & Setup",
            "distro": distro,
            "distroDetectedInPrompt": distro_detected_in_text,
            "command": cmd,
            "syntax": 'ssh-keygen -t ed25519 -C "<comment>"',
            "explanation": "Generates a modern Ed25519 SSH key pair and copies the public key to a remote Linux host.",
            "breakdown": [
                {"token": "-t ed25519", "meaning": "Uses modern, fast, secure Ed25519 cryptography."},
                {"token": "ssh-copy-id", "meaning": "Appends your `.pub` key safely to remote `~/.ssh/authorized_keys`."},
            ],
            "steps": [
                "Run `ssh-keygen`, press Enter for default path, and optionally set a passphrase.",
                "Copy the public key to your server or Git host.",
            ],
            "riskLevel": "low",
            "risks": ["Protect your private key (`~/.ssh/id_ed25519`) and never share it."],
            "alternatives": [
                {"label": "Print public key to clipboard/terminal", "command": "cat ~/.ssh/id_ed25519.pub"},
            ],
            "validated": True,
        }

    # 12. Process / RAM / CPU / kill
    if re.search(r"\b(ram|memory|cpu|process|kill|freeze|top|monitor)\b", lower):
        if "kill" in lower:
            cmd = "ps aux | grep -i <app-name> && kill -15 <PID>"
            explain = "Finds the PID of a process and gracefully requests termination (`SIGTERM`)."
        else:
            cmd = "free -h && ps aux --sort=-%mem | head -n 12"
            explain = "Shows RAM/swap usage and the top memory-consuming processes."
        return {
            "ok": True,
            "intent": "Process & Resource Monitoring",
            "distro": distro,
            "distroDetectedInPrompt": distro_detected_in_text,
            "command": cmd,
            "syntax": cmd,
            "explanation": explain,
            "breakdown": [
                {"token": "free -h", "meaning": "Displays physical memory and swap in human-readable GiB/MiB."},
                {"token": "ps aux --sort=-%mem", "meaning": "Lists processes ordered from highest memory usage."},
            ],
            "steps": ["Run in terminal to inspect live resource usage."],
            "riskLevel": "low",
            "risks": ["Use `kill -15` (graceful) before resorting to `kill -9` (force kill)."],
            "alternatives": [
                {"label": "Launch interactive monitor (if installed)", "command": "htop"},
            ],
            "validated": True,
        }

    # 13. Safety check for destructive commands
    if re.search(r"\b(delete all|wipe|format|rm -rf|dd )\b", lower):
        return {
            "ok": True,
            "intent": "Destructive Operation Safety Guidance",
            "distro": distro,
            "distroDetectedInPrompt": distro_detected_in_text,
            "command": "ls -la <target-directory>  # Preview contents BEFORE deleting",
            "syntax": "rm -ri <specific-directory>",
            "explanation": "Safety-first inspection before running destructive delete or disk commands.",
            "breakdown": [
                {"token": "-i", "meaning": "Prompts before deleting files to prevent accidental data loss."},
            ],
            "steps": [
                "List exact target files first with `ls -la`.",
                "Verify backups exist before removing or formatting any path.",
            ],
            "riskLevel": "high",
            "risks": [
                "Linux `rm -rf` and `dd` permanently overwrite/remove data with no Trash bin recovery.",
            ],
            "alternatives": [],
            "validated": True,
        }

    # Fallback helpful contextual response
    return {
        "ok": True,
        "intent": "General Linux Command Lookup",
        "distro": distro,
        "distroDetectedInPrompt": distro_detected_in_text,
        "command": f"{distro['searchCmd']} \"{raw_prompt}\"",
        "syntax": f"man <command>  |  {distro['searchCmd']} <keyword>",
        "explanation": f"Linux Buddy did not match a narrow template for \"{raw_prompt}\" directly, so here is the safe repository search command for {distro['name']}. Try phrasing as an action like 'Install VLC, Git and Python on Fedora', 'Check open ports', 'Find large files', or 'Restart nginx service'.",
        "breakdown": [
            {"token": distro["searchCmd"], "meaning": f"Searches {distro['name']} repositories safely without modifying the system."},
        ],
        "steps": [
            "Try specific action verbs: install, update, remove, find, check ports, restart service, compress, permissions.",
        ],
        "riskLevel": "low",
        "risks": ["Safe read-only lookup command."],
        "alternatives": [
            {"label": "Show system info", "command": "cat /etc/os-release && uname -r"},
        ],
        "validated": False,
    }


def build_package_script(
    package_ids: list[str],
    distro_id: str = "ubuntu",
    source_mode: str = "auto",
    available_packages: list[dict[str, Any]] | None = None,
) -> dict[str, Any]:
    distro = DISTRO_MAP.get(distro_id, DISTRO_MAP["ubuntu"])
    pm = distro["packageManager"]
    pkg_lookup = {p["id"]: p for p in (available_packages if available_packages is not None else PACKAGES)}
    selected = [pkg_lookup[pid] for pid in package_ids if pid in pkg_lookup]

    if not selected:
        return {"ok": False, "error": "Select at least one application to generate an installation script."}

    native_pkgs: list[str] = []
    flatpak_pkgs: list[str] = []
    snap_pkgs: list[str] = []
    warnings: list[str] = []
    instructions: list[str] = []

    for app in selected:
        srcs = app["packages"]
        note = app["notes"].get(distro["id"]) or app["notes"].get("all")
        if note:
            warnings.append(f"{app['name']}: {note}")

        if source_mode == "flatpak":
            if srcs.get("flatpak"):
                flatpak_pkgs.append(srcs["flatpak"])
            elif srcs.get(pm):
                native_pkgs.append(srcs[pm])
                warnings.append(f"{app['name']} has no official Flathub package; falling back to native {pm.upper()}.")
        elif source_mode == "snap":
            if srcs.get("snap"):
                snap_pkgs.append(srcs["snap"])
            elif srcs.get(pm):
                native_pkgs.append(srcs[pm])
                warnings.append(f"{app['name']} has no official Snap; falling back to native {pm.upper()}.")
        else:
            # auto: prefer native official repo first, then flatpak, then snap
            if srcs.get(pm):
                native_pkgs.append(srcs[pm])
            elif srcs.get("flatpak"):
                flatpak_pkgs.append(srcs["flatpak"])
            elif srcs.get("snap"):
                snap_pkgs.append(srcs["snap"])

    lines = [
        "#!/usr/bin/env bash",
        "set -euo pipefail",
        "",
        f"# Linux Buddy — Verified Installer Script for {distro['name']}",
        f"# Selected apps: {', '.join(a['name'] for a in selected)}",
        "",
    ]

    if native_pkgs:
        lines.append(f"echo '==> Refreshing {distro['name']} package metadata...'")
        lines.append(distro["updateCmd"])
        lines.append(f"echo '==> Installing native packages via {pm.upper()}...'")
        lines.append(f"{distro['installPrefix']} {' '.join(native_pkgs)}")
        lines.append("")
        instructions.append(f"Installs {len(native_pkgs)} native package group(s) via {distro['name']}'s official {pm.upper()} repositories.")

    if flatpak_pkgs:
        lines.append("echo '==> Ensuring Flathub remote is configured...'")
        lines.append(distro["flatpakSetup"])
        lines.append("echo '==> Installing verified Flathub applications...'")
        lines.append(f"flatpak install -y flathub {' '.join(flatpak_pkgs)}")
        lines.append("")
        instructions.append(f"Configures Flathub (if needed) and installs {len(flatpak_pkgs)} verified Flatpak app(s).")

    if snap_pkgs:
        lines.append("echo '==> Installing Snap packages...'")
        for sp in snap_pkgs:
            lines.append(f"sudo snap install {sp}")
        lines.append("")
        instructions.append(f"Installs {len(snap_pkgs)} package(s) via Snapcraft.")

    lines.append("echo 'All selected applications are installed! One Linux. One Buddy.'")

    script_text = "\n".join(lines)
    one_liner_parts: list[str] = []
    if native_pkgs:
        one_liner_parts.append(f"{distro['installPrefix']} {' '.join(native_pkgs)}")
    if flatpak_pkgs:
        one_liner_parts.append(f"flatpak install -y flathub {' '.join(flatpak_pkgs)}")
    for sp in snap_pkgs:
        one_liner_parts.append(f"sudo snap install {sp}")

    return {
        "ok": True,
        "distro": distro,
        "count": len(selected),
        "script": script_text,
        "oneLiner": " && ".join(one_liner_parts),
        "instructions": instructions,
        "warnings": warnings,
    }


def decode_error(error_text: str, distro_id: str = "ubuntu") -> dict[str, Any]:
    raw = (error_text or "").strip()
    if not raw:
        return {"ok": False, "error": "Paste a terminal error message or log snippet to decode it."}

    distro = DISTRO_MAP.get(distro_id, DISTRO_MAP["ubuntu"])
    lower = raw.lower()

    scored: list[tuple[int, dict[str, Any]]] = []
    for item in ERROR_PATTERNS:
        score = 0
        for kw in item["patternKeywords"]:
            if kw in lower:
                score += 3 if len(kw) > 8 else 2
        if distro["id"] in item["distros"]:
            score += 1
        if score > 0:
            scored.append((score, item))

    scored.sort(key=lambda pair: pair[0], reverse=True)

    if not scored:
        return {
            "ok": True,
            "matched": False,
            "distro": distro,
            "title": "Unrecognized or Custom Terminal Error",
            "severity": "medium",
            "category": "General Diagnostics",
            "summary": "This exact error text did not match a built-in signature. Use these safe diagnostic steps to inspect system logs and permissions.",
            "causes": [
                "Application-specific configuration or missing runtime dependency.",
                "Permission mismatch, missing service unit, or network timeout.",
            ],
            "steps": [
                {"title": "Check recent system & service errors", "command": "sudo journalctl -p 3 -xb --no-pager -n 40", "note": "Shows priority-3 (error) messages from the current boot."},
                {"title": "Verify disk space and network status", "command": "df -h && nmcli general status", "note": "Rules out full disks or offline links."},
                {"title": "Refresh package cache", "command": distro["updateCmd"], "note": "Ensures repository metadata is healthy."},
            ],
            "risk": "Inspect logs before applying destructive fixes.",
        }

    best = scored[0][1]
    formatted_steps = []
    for st in best["steps"]:
        cmd = (
            st["command"]
            .replace("{updateCmd}", distro["updateCmd"])
            .replace("{upgradeCmd}", distro["upgradeCmd"])
            .replace("{searchCmd}", distro["searchCmd"])
            .replace("{cleanCmd}", distro["cleanCmd"])
        )
        formatted_steps.append({**st, "command": cmd})

    return {
        "ok": True,
        "matched": True,
        "distro": distro,
        "id": best["id"],
        "title": best["title"],
        "severity": best["severity"],
        "category": best["category"],
        "summary": best["summary"],
        "causes": best["causes"],
        "steps": formatted_steps,
        "risk": best["risk"],
        "related": [
            {"id": m["id"], "title": m["title"], "category": m["category"]}
            for _, m in scored[1:4]
        ],
    }
