"""Cross-distro one-click Linux installer builders:
1. Universal GUI Setup Wizard (.run) with pkexec password prompt + zenity/kdialog progress UI + auto-distro detection
2. Genuine binary Debian meta-package (.deb ar archive) for Ubuntu/Debian/Mint/Pop!_OS Software Center
3. Universal Desktop Bundle (.zip) containing .run + .desktop one-click launcher
4. Arch PKGBUILD & Fedora/openSUSE RPM .spec meta-package recipes
"""

from __future__ import annotations

import gzip
import io
import re
import tarfile
import time
import zipfile
from typing import Any

from .command_engine import build_package_script
from .data import DISTROS, PACKAGES

DISTRO_MAP = {d["id"]: d for d in DISTROS}


def _resolve_selected(package_ids: list[str], available_packages: list[dict[str, Any]] | None) -> list[dict[str, Any]]:
    lookup = {p["id"]: p for p in (available_packages if available_packages is not None else PACKAGES)}
    return [lookup[pid] for pid in package_ids if pid in lookup]


def _split_sources(
    selected: list[dict[str, Any]],
    pm: str,
    source_mode: str,
) -> tuple[list[str], list[str], list[str]]:
    native: list[str] = []
    flatpak: list[str] = []
    snap: list[str] = []

    for app in selected:
        srcs = app.get("packages", {})
        if source_mode == "flatpak":
            if srcs.get("flatpak"):
                flatpak.append(srcs["flatpak"])
            elif srcs.get(pm):
                native.extend(srcs[pm].split())
        elif source_mode == "snap":
            if srcs.get("snap"):
                snap.append(srcs["snap"])
            elif srcs.get(pm):
                native.extend(srcs[pm].split())
        else:
            if srcs.get(pm):
                native.extend(srcs[pm].split())
            elif srcs.get("flatpak"):
                flatpak.append(srcs["flatpak"])
            elif srcs.get("snap"):
                snap.append(srcs["snap"])

    return native, flatpak, snap


def build_gui_wizard_run(
    package_ids: list[str],
    distro_id: str = "ubuntu",
    source_mode: str = "auto",
    available_packages: list[dict[str, Any]] | None = None,
) -> dict[str, Any]:
    """Generates a universal self-contained .run graphical installer wizard for all 8 distros."""
    selected = _resolve_selected(package_ids, available_packages)
    if not selected:
        return {"ok": False, "error": "Select at least one application."}

    apt_pkgs, apt_fp, apt_snap = _split_sources(selected, "apt", source_mode)
    dnf_pkgs, dnf_fp, _ = _split_sources(selected, "dnf", source_mode)
    pac_pkgs, pac_fp, _ = _split_sources(selected, "pacman", source_mode)
    zyp_pkgs, zyp_fp, _ = _split_sources(selected, "zypper", source_mode)

    app_names = ", ".join(a["name"] for a in selected)
    safe_names = app_names.replace('"', "'")

    # Union of flatpaks & snaps per distro family
    script = f"""#!/usr/bin/env bash
set -euo pipefail

# ==============================================================================
# Linux Buddy — Universal One-Click Graphical Setup Wizard (.run)
# Selected apps: {safe_names}
# Supports: Ubuntu, Debian, Linux Mint, Pop!_OS, Fedora, Arch, Manjaro, openSUSE
# ==============================================================================

APP_LIST="{safe_names}"

detect_distro() {{
  if [ -r /etc/os-release ]; then
    . /etc/os-release
    echo "${{ID:-unknown}}"
  else
    echo "unknown"
  fi
}}

has_cmd() {{
  command -v "$1" >/dev/null 2>&1
}}

ui_confirm() {{
  local msg="Linux Buddy Setup Wizard\\n\\nReady to install:\\n$APP_LIST\\n\\nDetected Linux: $DISTRO_ID\\nYou will be asked for your administrator password next."
  if [ -n "${{DISPLAY:-}}${{WAYLAND_DISPLAY:-}}" ]; then
    if has_cmd zenity; then
      zenity --question --title="Linux Buddy Installer" --width=440 --text="$msg" --ok-label="Install Everything" --cancel-label="Cancel"
      return $?
    elif has_cmd kdialog; then
      kdialog --title "Linux Buddy Installer" --yesno "$msg"
      return $?
    fi
  fi
  echo "=========================================="
  echo " Linux Buddy One-Click Setup Wizard"
  echo " Distro: $DISTRO_ID"
  echo " Apps:   $APP_LIST"
  echo "=========================================="
  return 0
}}

ui_notify_done() {{
  local msg="$1"
  if [ -n "${{DISPLAY:-}}${{WAYLAND_DISPLAY:-}}" ]; then
    if has_cmd zenity; then
      zenity --info --title="Linux Buddy — Complete" --width=400 --text="$msg" || true
      return
    elif has_cmd kdialog; then
      kdialog --title "Linux Buddy — Complete" --msgbox "$msg" || true
      return
    fi
  fi
  echo ""
  echo "SUCCESS: $msg"
}}

ui_notify_err() {{
  local msg="$1"
  if [ -n "${{DISPLAY:-}}${{WAYLAND_DISPLAY:-}}" ]; then
    if has_cmd zenity; then
      zenity --error --title="Linux Buddy — Error" --width=420 --text="$msg" || true
      return
    elif has_cmd kdialog; then
      kdialog --title "Linux Buddy — Error" --error "$msg" || true
      return
    fi
  fi
  echo "ERROR: $msg" >&2
}}

run_privileged_install() {{
  local script_body="$1"
  if [ "$(id -u)" -eq 0 ]; then
    bash -c "$script_body"
  elif [ -n "${{DISPLAY:-}}${{WAYLAND_DISPLAY:-}}" ] && has_cmd pkexec; then
    # Native OS PolicyKit graphical password prompt (like Windows UAC)
    pkexec bash -c "$script_body"
  else
    echo "Administrator password required to install system packages:"
    sudo bash -c "$script_body"
  fi
}}

DISTRO_ID="$(detect_distro)"

# Only show confirmation dialog on the outer unprivileged call
if [ "${{LB_ELEVATED:-0}}" != "1" ]; then
  if ! ui_confirm; then
    echo "Installation cancelled by user."
    exit 0
  fi
fi

APT_PKGS="{' '.join(apt_pkgs)}"
DNF_PKGS="{' '.join(dnf_pkgs)}"
PAC_PKGS="{' '.join(pac_pkgs)}"
ZYP_PKGS="{' '.join(zyp_pkgs)}"
FLATPAK_PKGS="{' '.join(sorted(set(apt_fp + dnf_fp + pac_fp + zyp_fp)))}"
SNAP_PKGS="{' ; '.join(f'snap install {s}' for s in apt_snap)}"

INSTALL_CORE=$(cat <<'EOS'
set -euo pipefail
export DEBIAN_FRONTEND=noninteractive
DISTRO="__DISTRO__"
case "$DISTRO" in
  ubuntu|debian|linuxmint|pop|neon|elementary|zorin)
    apt-get update
    if [ -n "__APT_PKGS__" ]; then
      apt-get install -y __APT_PKGS__
    fi
    if [ -n "__FLATPAK_PKGS__" ]; then
      apt-get install -y flatpak
      flatpak remote-add --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo
      flatpak install -y flathub __FLATPAK_PKGS__
    fi
    if [ -n "__SNAP_PKGS__" ] && command -v snap >/dev/null 2>&1; then
      eval "__SNAP_PKGS__"
    fi
    ;;
  fedora|rhel|centos|rocky|almalinux)
    if [ -n "__DNF_PKGS__" ]; then
      dnf install -y __DNF_PKGS__
    fi
    if [ -n "__FLATPAK_PKGS__" ]; then
      dnf install -y flatpak
      flatpak remote-add --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo
      flatpak install -y flathub __FLATPAK_PKGS__
    fi
    ;;
  arch|manjaro|endeavouros|garuda|cachyos)
    pacman -Sy --noconfirm
    if [ -n "__PAC_PKGS__" ]; then
      pacman -S --needed --noconfirm __PAC_PKGS__
    fi
    if [ -n "__FLATPAK_PKGS__" ]; then
      pacman -S --needed --noconfirm flatpak
      flatpak remote-add --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo
      flatpak install -y flathub __FLATPAK_PKGS__
    fi
    ;;
  opensuse*|sles)
    zypper refresh
    if [ -n "__ZYP_PKGS__" ]; then
      zypper install -y __ZYP_PKGS__
    fi
    if [ -n "__FLATPAK_PKGS__" ]; then
      zypper install -y flatpak
      flatpak remote-add --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo
      flatpak install -y flathub __FLATPAK_PKGS__
    fi
    ;;
  *)
    echo "Unsupported or custom distro ID: $DISTRO. Attempting Flatpak fallback..."
    if command -v flatpak >/dev/null 2>&1 && [ -n "__FLATPAK_PKGS__" ]; then
      flatpak remote-add --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo
      flatpak install -y flathub __FLATPAK_PKGS__
    else
      exit 2
    fi
    ;;
esac
EOS
)

INSTALL_CORE="${{INSTALL_CORE//__DISTRO__/$DISTRO_ID}}"
INSTALL_CORE="${{INSTALL_CORE//__APT_PKGS__/$APT_PKGS}}"
INSTALL_CORE="${{INSTALL_CORE//__DNF_PKGS__/$DNF_PKGS}}"
INSTALL_CORE="${{INSTALL_CORE//__PAC_PKGS__/$PAC_PKGS}}"
INSTALL_CORE="${{INSTALL_CORE//__ZYP_PKGS__/$ZYP_PKGS}}"
INSTALL_CORE="${{INSTALL_CORE//__FLATPAK_PKGS__/$FLATPAK_PKGS}}"
INSTALL_CORE="${{INSTALL_CORE//__SNAP_PKGS__/$SNAP_PKGS}}"

if [ -n "${{DISPLAY:-}}${{WAYLAND_DISPLAY:-}}" ] && has_cmd zenity; then
  (
    echo "10" ; echo "# Requesting administrator permission & refreshing repositories..."
    if run_privileged_install "$INSTALL_CORE"; then
      echo "100" ; echo "# All applications installed!"
    else
      exit 1
    fi
  ) | zenity --progress --title="Linux Buddy Setup Wizard" --text="Preparing installation..." --percentage=5 --auto-close --width=440 || {{
    ui_notify_err "Installation was cancelled or failed. Run in terminal to inspect logs."
    exit 1
  }}
else
  run_privileged_install "$INSTALL_CORE" || {{
    ui_notify_err "Installation failed. Please check your network or repository settings."
    exit 1
  }}
fi

ui_notify_done "Installed successfully on $DISTRO_ID:\\n$APP_LIST\\n\\nOne Linux. One Buddy."
"""
    return {
        "ok": True,
        "filename": "linux-buddy-setup.run",
        "script": script,
        "appCount": len(selected),
        "distroHint": distro_id,
    }


def _ar_member(name: str, data: bytes, mode: str = "100644") -> bytes:
    mtime = str(int(time.time())).encode("ascii")
    header = (
        name.encode("ascii").ljust(16, b" ")[:16]
        + mtime.ljust(12, b" ")[:12]
        + b"0     "
        + b"0     "
        + mode.encode("ascii").ljust(8, b" ")[:8]
        + str(len(data)).encode("ascii").ljust(10, b" ")[:10]
        + b"`\n"
    )
    assert len(header) == 60
    pad = b"\n" if (len(data) % 2 == 1) else b""
    return header + data + pad


def _targz_from_files(files: list[tuple[str, bytes, int]]) -> bytes:
    buf = io.BytesIO()
    with gzip.GzipFile(fileobj=buf, mode="wb", mtime=0) as gz:
        with tarfile.open(fileobj=gz, mode="w", format=tarfile.GNU_FORMAT) as tf:
            for arcname, content, mode in files:
                ti = tarfile.TarInfo(name=arcname)
                ti.size = len(content)
                ti.mode = mode
                ti.uid = 0
                ti.gid = 0
                ti.uname = "root"
                ti.gname = "root"
                ti.mtime = int(time.time())
                tf.addfile(ti, io.BytesIO(content))
    return buf.getvalue()


def build_deb_package(
    package_ids: list[str],
    source_mode: str = "auto",
    available_packages: list[dict[str, Any]] | None = None,
) -> tuple[bytes, str] | None:
    """Builds a real binary Debian meta-package (.deb ar archive) that opens in Ubuntu Software / GDebi."""
    selected = _resolve_selected(package_ids, available_packages)
    if not selected:
        return None

    apt_pkgs, flatpak_pkgs, snap_pkgs = _split_sources(selected, "apt", source_mode)
    # Clean depends list (valid Debian package names)
    depends = [p for p in apt_pkgs if re.fullmatch(r"[a-z0-9][a-z0-9+.-]+", p)]
    if flatpak_pkgs and "flatpak" not in depends:
        depends.append("flatpak")

    depends_line = f"Depends: {', '.join(depends)}\n" if depends else ""
    app_names = ", ".join(a["name"] for a in selected)

    control_text = (
        "Package: linux-buddy-bundle\n"
        "Version: 1.0.0\n"
        "Section: metapackages\n"
        "Priority: optional\n"
        "Architecture: all\n"
        "Maintainer: Linux Buddy <support@linuxbuddy.local>\n"
        f"{depends_line}"
        "Description: One-click application bundle generated by Linux Buddy\n"
        f" Installs selected software: {app_names}.\n"
    ).encode("utf-8")

    control_files: list[tuple[str, bytes, int]] = [("./control", control_text, 0o644)]

    if flatpak_pkgs or snap_pkgs:
        postinst_lines = [
            "#!/bin/sh",
            "set -e",
            'if [ "$1" = "configure" ]; then',
        ]
        if flatpak_pkgs:
            postinst_lines.append("  if command -v flatpak >/dev/null 2>&1; then")
            postinst_lines.append("    flatpak remote-add --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo || true")
            postinst_lines.append(f"    flatpak install -y --noninteractive flathub {' '.join(flatpak_pkgs)} || true")
            postinst_lines.append("  fi")
        if snap_pkgs:
            postinst_lines.append("  if command -v snap >/dev/null 2>&1; then")
            for sp in snap_pkgs:
                postinst_lines.append(f"    snap install {sp} || true")
            postinst_lines.append("  fi")
        postinst_lines.append("fi")
        postinst_lines.append("exit 0")
        control_files.append(("./postinst", ("\n".join(postinst_lines) + "\n").encode("utf-8"), 0o755))

    readme_bytes = (
        "Linux Buddy — One-Click Bundle\n"
        f"Included applications: {app_names}\n"
        "Generated by Linux Buddy (One Linux. One Buddy.)\n"
    ).encode("utf-8")

    debian_binary = b"2.0\n"
    control_tar = _targz_from_files(control_files)
    data_tar = _targz_from_files([("./usr/share/doc/linux-buddy-bundle/README.txt", readme_bytes, 0o644)])

    deb_bytes = (
        b"!<arch>\n"
        + _ar_member("debian-binary", debian_binary)
        + _ar_member("control.tar.gz", control_tar)
        + _ar_member("data.tar.gz", data_tar)
    )
    return deb_bytes, "linux-buddy-bundle.deb"


def build_universal_zip_bundle(
    package_ids: list[str],
    distro_id: str = "ubuntu",
    source_mode: str = "auto",
    available_packages: list[dict[str, Any]] | None = None,
) -> tuple[bytes, str] | None:
    """Packages a .zip with executable .run GUI wizard, .desktop launcher, and .deb (for Debian/Ubuntu/Mint/Pop)."""
    wizard = build_gui_wizard_run(package_ids, distro_id, source_mode, available_packages)
    if not wizard.get("ok"):
        return None

    selected = _resolve_selected(package_ids, available_packages)
    app_names = ", ".join(a["name"] for a in selected)
    script_res = build_package_script(package_ids, distro_id, source_mode, available_packages)
    deb_res = build_deb_package(package_ids, source_mode, available_packages)

    desktop_entry = (
        "[Desktop Entry]\n"
        "Version=1.0\n"
        "Type=Application\n"
        "Name=Install Linux Buddy Apps\n"
        f"Comment=One-click setup for: {app_names}\n"
        'Exec=bash -c \'cd "$(dirname "%k")" && chmod +x linux-buddy-setup.run && ./linux-buddy-setup.run\'\n'
        "Icon=system-software-install\n"
        "Terminal=true\n"
        "Categories=System;\n"
    )

    readme = (
        "LINUX BUDDY — ONE-CLICK INSTALLER BUNDLE\n"
        "========================================\n\n"
        f"Selected apps: {app_names}\n\n"
        "HOW TO INSTALL (CHOOSE ONE):\n\n"
        "1) Universal GUI Setup Wizard (Works on ALL 8 Distros — Ubuntu, Fedora, Debian, Arch, Mint, Pop!_OS, openSUSE, Manjaro):\n"
        "   - Extract this ZIP folder.\n"
        "   - Double-click 'Click-To-Install.desktop' (or run: chmod +x linux-buddy-setup.run && ./linux-buddy-setup.run)\n"
        "   - Enter your password in the native OS prompt, and watch the progress bar install everything!\n\n"
        "2) Native .deb Package (Ubuntu / Debian / Linux Mint / Pop!_OS — Windows .msi equivalent):\n"
        "   - Double-click 'linux-buddy-bundle.deb' to open Software Center / GDebi, click Install, and enter your password.\n\n"
        "3) Classic Terminal Script:\n"
        "   - Run: bash install-terminal.sh\n"
    )

    buf = io.BytesIO()
    with zipfile.ZipFile(buf, "w", compression=zipfile.ZIP_DEFLATED) as zf:
        info_run = zipfile.ZipInfo("Linux-Buddy-Installer/linux-buddy-setup.run")
        info_run.external_attr = 0o755 << 16
        zf.writestr(info_run, wizard["script"].encode("utf-8"))

        info_desk = zipfile.ZipInfo("Linux-Buddy-Installer/Click-To-Install.desktop")
        info_desk.external_attr = 0o755 << 16
        zf.writestr(info_desk, desktop_entry.encode("utf-8"))

        if script_res.get("ok"):
            info_sh = zipfile.ZipInfo("Linux-Buddy-Installer/install-terminal.sh")
            info_sh.external_attr = 0o755 << 16
            zf.writestr(info_sh, script_res["script"].encode("utf-8"))

        if deb_res:
            zf.writestr("Linux-Buddy-Installer/linux-buddy-bundle.deb", deb_res[0])

        zf.writestr("Linux-Buddy-Installer/README.txt", readme.encode("utf-8"))

    return buf.getvalue(), f"linux-buddy-{distro_id}-installer.zip"

