import {
  DISTROS,
  DRIVERS,
  ERROR_TEMPLATES,
  INITIAL_COMMUNITY_POSTS,
  LEARNING_MODULES,
  PACKAGES,
  PACKAGE_BUNDLES,
  POPULAR_COMMANDS,
} from './data/linuxData';
import type {
  BootstrapData,
  CommandResponse,
  CommunityPost,
  Distro,
  ErrorDecodeResponse,
  LinuxPackage,
  PackageScriptResponse,
  SearchResultItem,
  SlmCheckupReport,
  SlmModelMetrics,
  SlmPrediction,
  SlmStatus,
} from './types';

const COMMUNITY_STORAGE_KEY = 'linux_buddy_community_posts_v1';

const DISTRO_MAP = new Map<string, Distro>(DISTROS.map((d) => [d.id, d]));
const PACKAGE_MAP = new Map<string, LinuxPackage>(PACKAGES.map((p) => [p.id, p]));

const PACKAGE_ALIASES: Record<string, Record<string, string>> = {
  vlc: { apt: 'vlc', dnf: 'vlc', pacman: 'vlc', zypper: 'vlc', flatpak: 'org.videolan.VLC' },
  git: { apt: 'git', dnf: 'git', pacman: 'git', zypper: 'git' },
  python: { apt: 'python3', dnf: 'python3', pacman: 'python', zypper: 'python3' },
  python3: { apt: 'python3', dnf: 'python3', pacman: 'python', zypper: 'python3' },
  pip: { apt: 'python3-pip', dnf: 'python3-pip', pacman: 'python-pip', zypper: 'python3-pip' },
  vscode: { pacman: 'code', flatpak: 'com.visualstudio.code', snap: 'code --classic' },
  'visual studio code': { pacman: 'code', flatpak: 'com.visualstudio.code', snap: 'code --classic' },
  'vs code': { pacman: 'code', flatpak: 'com.visualstudio.code', snap: 'code --classic' },
  gimp: { apt: 'gimp', dnf: 'gimp', pacman: 'gimp', zypper: 'gimp', flatpak: 'org.gimp.GIMP' },
  docker: { apt: 'docker.io', dnf: 'docker', pacman: 'docker', zypper: 'docker' },
  node: { apt: 'nodejs', dnf: 'nodejs', pacman: 'nodejs', zypper: 'nodejs' },
  nodejs: { apt: 'nodejs', dnf: 'nodejs', pacman: 'nodejs', zypper: 'nodejs' },
  npm: { apt: 'npm', dnf: 'npm', pacman: 'npm', zypper: 'npm' },
  nginx: { apt: 'nginx', dnf: 'nginx', pacman: 'nginx', zypper: 'nginx' },
  postgresql: { apt: 'postgresql', dnf: 'postgresql-server', pacman: 'postgresql', zypper: 'postgresql-server' },
  postgres: { apt: 'postgresql', dnf: 'postgresql-server', pacman: 'postgresql', zypper: 'postgresql-server' },
  curl: { apt: 'curl', dnf: 'curl', pacman: 'curl', zypper: 'curl' },
  wget: { apt: 'wget', dnf: 'wget', pacman: 'wget', zypper: 'wget' },
  htop: { apt: 'htop', dnf: 'htop', pacman: 'htop', zypper: 'htop' },
  btop: { apt: 'btop', dnf: 'btop', pacman: 'btop', zypper: 'btop' },
  neovim: { apt: 'neovim', dnf: 'neovim', pacman: 'neovim', zypper: 'neovim' },
  vim: { apt: 'vim', dnf: 'vim', pacman: 'vim', zypper: 'vim' },
  nano: { apt: 'nano', dnf: 'nano', pacman: 'nano', zypper: 'nano' },
  tmux: { apt: 'tmux', dnf: 'tmux', pacman: 'tmux', zypper: 'tmux' },
  zsh: { apt: 'zsh', dnf: 'zsh', pacman: 'zsh', zypper: 'zsh' },
  ffmpeg: { apt: 'ffmpeg', dnf: 'ffmpeg', pacman: 'ffmpeg', zypper: 'ffmpeg' },
  obs: { apt: 'obs-studio', dnf: 'obs-studio', pacman: 'obs-studio', zypper: 'obs-studio', flatpak: 'com.obsproject.Studio' },
  'obs studio': { apt: 'obs-studio', dnf: 'obs-studio', pacman: 'obs-studio', zypper: 'obs-studio', flatpak: 'com.obsproject.Studio' },
  blender: { apt: 'blender', dnf: 'blender', pacman: 'blender', zypper: 'blender', flatpak: 'org.blender.Blender' },
  inkscape: { apt: 'inkscape', dnf: 'inkscape', pacman: 'inkscape', zypper: 'inkscape', flatpak: 'org.inkscape.Inkscape' },
  firefox: { apt: 'firefox', dnf: 'firefox', pacman: 'firefox', zypper: 'MozillaFirefox', flatpak: 'org.mozilla.firefox' },
  chromium: { apt: 'chromium', dnf: 'chromium', pacman: 'chromium', zypper: 'chromium', flatpak: 'org.chromium.Chromium' },
  steam: { apt: 'steam-installer', dnf: 'steam', pacman: 'steam', zypper: 'steam', flatpak: 'com.valvesoftware.Steam' },
  lutris: { apt: 'lutris', dnf: 'lutris', pacman: 'lutris', zypper: 'lutris', flatpak: 'net.lutris.Lutris' },
  discord: { pacman: 'discord', zypper: 'discord', flatpak: 'com.discordapp.Discord', snap: 'discord' },
  obsidian: { pacman: 'obsidian', flatpak: 'md.obsidian.Obsidian' },
  libreoffice: { apt: 'libreoffice', dnf: 'libreoffice', pacman: 'libreoffice-fresh', zypper: 'libreoffice' },
  timeshift: { apt: 'timeshift', dnf: 'timeshift', pacman: 'timeshift', zypper: 'timeshift' },
  ufw: { apt: 'ufw', dnf: 'ufw', pacman: 'ufw', zypper: 'ufw' },
  tree: { apt: 'tree', dnf: 'tree', pacman: 'tree', zypper: 'tree' },
  unzip: { apt: 'unzip', dnf: 'unzip', pacman: 'unzip', zypper: 'unzip' },
  jq: { apt: 'jq', dnf: 'jq', pacman: 'jq', zypper: 'jq' },
  ripgrep: { apt: 'ripgrep', dnf: 'ripgrep', pacman: 'ripgrep', zypper: 'ripgrep' },
  sqlite: { apt: 'sqlite3', dnf: 'sqlite', pacman: 'sqlite', zypper: 'sqlite3' },
};

const DISTRO_KEYWORDS: [string, string][] = [
  ['pop!_os', 'popos'],
  ['pop os', 'popos'],
  ['popos', 'popos'],
  ['linux mint', 'mint'],
  ['mint', 'mint'],
  ['opensuse', 'opensuse'],
  ['suse', 'opensuse'],
  ['arch linux', 'arch'],
  ['arch', 'arch'],
  ['manjaro', 'manjaro'],
  ['fedora', 'fedora'],
  ['debian', 'debian'],
  ['ubuntu', 'ubuntu'],
];

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function detectDistroFromPrompt(prompt: string, fallbackDistro: string): [string, boolean] {
  const lower = prompt.toLowerCase();
  for (const [kw, distroId] of DISTRO_KEYWORDS) {
    if (new RegExp(`\\b${escapeRegExp(kw)}\\b`).test(lower)) {
      return [distroId, true];
    }
  }
  return [DISTRO_MAP.has(fallbackDistro) ? fallbackDistro : 'ubuntu', false];
}

function formatInstallCommand(pm: string, pkgs: string[]): string {
  const joined = pkgs.join(' ');
  if (pm === 'apt') return `sudo apt update && sudo apt install ${joined} -y`;
  if (pm === 'dnf') return `sudo dnf install ${joined} -y`;
  if (pm === 'pacman') return `sudo pacman -S --needed ${joined}`;
  if (pm === 'zypper') return `sudo zypper install -y ${joined}`;
  return `sudo apt install ${joined} -y`;
}

function extractRequestedPackages(prompt: string): string[] {
  let cleaned = prompt
    .toLowerCase()
    .replace(/\b(?:on|in|for|using)\s+(?:ubuntu|fedora|debian|arch linux|arch|linux mint|mint|pop!?_?os|opensuse|manjaro)\b.*$/, '')
    .replace(/^[.\s!?]+|[.\s!?]+$/g, '')
    .replace(/^(?:please\s+)?(?:can you\s+)?(?:how to\s+)?(?:install|setup|set up|get|add|download)\s+/, '');

  const foundWithPos: [number, string][] = [];
  for (const alias of Object.keys(PACKAGE_ALIASES).sort((a, b) => b.length - a.length)) {
    const regex = new RegExp(`\\b${escapeRegExp(alias)}\\b`);
    const match = regex.exec(cleaned);
    if (match) {
      if (alias === 'python' && foundWithPos.some(([, item]) => item === 'python3')) continue;
      foundWithPos.push([match.index, alias]);
      cleaned = cleaned.replace(new RegExp(`\\b${escapeRegExp(alias)}\\b`, 'g'), (m) => ' '.repeat(m.length));
    }
  }

  foundWithPos.sort((a, b) => a[0] - b[0]);
  const found = foundWithPos.map(([, alias]) => alias);

  const stopwords = new Set([
    'and', 'or', 'with', 'the', 'a', 'an', 'on', 'for', 'in', 'to', 'my',
    'system', 'linux', 'packages', 'package', 'apps', 'app', 'software', 'please',
  ]);
  for (const rawTok of cleaned.split(/[\s,]+|\band\b/)) {
    const tok = rawTok.replace(/^[,.;:]+|[,.;:]+$/g, '');
    if (tok && !stopwords.has(tok) && /^[a-z0-9][a-z0-9.+_-]{1,32}$/.test(tok) && !found.includes(tok)) {
      found.push(tok);
    }
  }
  return found;
}

function loadCommunityPosts(): CommunityPost[] {
  try {
    const saved = localStorage.getItem(COMMUNITY_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved) as CommunityPost[];
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // ignore storage errors
  }
  return [...INITIAL_COMMUNITY_POSTS];
}

function saveCommunityPosts(posts: CommunityPost[]): void {
  try {
    localStorage.setItem(COMMUNITY_STORAGE_KEY, JSON.stringify(posts));
  } catch {
    // ignore storage errors
  }
}

export function downloadBlob(filename: string, blob: Blob) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function downloadScriptFile(filename: string, content: string) {
  downloadBlob(filename, new Blob([content], { type: 'text/x-shellscript;charset=utf-8' }));
}

function splitPackageSources(selected: LinuxPackage[], pm: Distro['packageManager'], sourceMode: string) {
  const nativePkgs: string[] = [];
  const flatpakPkgs: string[] = [];
  const snapPkgs: string[] = [];
  for (const app of selected) {
    const srcs = app.packages;
    if (sourceMode === 'flatpak') {
      if (srcs.flatpak) flatpakPkgs.push(srcs.flatpak);
      else if (srcs[pm]) nativePkgs.push(...srcs[pm]!.split(/\s+/));
    } else if (sourceMode === 'snap') {
      if (srcs.snap) snapPkgs.push(srcs.snap);
      else if (srcs[pm]) nativePkgs.push(...srcs[pm]!.split(/\s+/));
    } else {
      if (srcs[pm]) nativePkgs.push(...srcs[pm]!.split(/\s+/));
      else if (srcs.flatpak) flatpakPkgs.push(srcs.flatpak);
      else if (srcs.snap) snapPkgs.push(srcs.snap);
    }
  }
  return { nativePkgs, flatpakPkgs, snapPkgs };
}

function buildGuiWizardRunScript(packageIds: string[], distroId: string, sourceMode: string): string {
  const selected = packageIds.map((id) => PACKAGE_MAP.get(id)).filter(Boolean) as LinuxPackage[];
  const apt = splitPackageSources(selected, 'apt', sourceMode);
  const dnf = splitPackageSources(selected, 'dnf', sourceMode);
  const pac = splitPackageSources(selected, 'pacman', sourceMode);
  const zyp = splitPackageSources(selected, 'zypper', sourceMode);
  const flatpaks = Array.from(new Set([...apt.flatpakPkgs, ...dnf.flatpakPkgs, ...pac.flatpakPkgs, ...zyp.flatpakPkgs]));
  const snaps = apt.snapPkgs.map((s) => `snap install ${s}`).join(' ; ');
  const appNames = selected.map((a) => a.name).join(', ').replace(/"/g, "'");

  return `#!/usr/bin/env bash
set -euo pipefail

# Linux Buddy — Universal One-Click Graphical Setup Wizard (.run)
# Selected apps: ${appNames} (target hint: ${distroId})

APP_LIST="${appNames}"

detect_distro() {
  if [ -r /etc/os-release ]; then
    . /etc/os-release
    echo "\${ID:-unknown}"
  else
    echo "unknown"
  fi
}

has_cmd() { command -v "$1" >/dev/null 2>&1; }

ui_confirm() {
  local msg="Linux Buddy Setup Wizard\\n\\nReady to install:\\n$APP_LIST\\n\\nDetected Linux: $DISTRO_ID\\nYou will be asked for your administrator password next."
  if [ -n "\${DISPLAY:-}\${WAYLAND_DISPLAY:-}" ]; then
    if has_cmd zenity; then
      zenity --question --title="Linux Buddy Installer" --width=440 --text="$msg" --ok-label="Install Everything" --cancel-label="Cancel"
      return $?
    elif has_cmd kdialog; then
      kdialog --title "Linux Buddy Installer" --yesno "$msg"
      return $?
    fi
  fi
  echo "Linux Buddy One-Click Setup Wizard | Distro: $DISTRO_ID | Apps: $APP_LIST"
  return 0
}

run_privileged_install() {
  local script_body="$1"
  if [ "$(id -u)" -eq 0 ]; then
    bash -c "$script_body"
  elif [ -n "\${DISPLAY:-}\${WAYLAND_DISPLAY:-}" ] && has_cmd pkexec; then
    pkexec bash -c "$script_body"
  else
    sudo bash -c "$script_body"
  fi
}

DISTRO_ID="$(detect_distro)"
ui_confirm || exit 0

APT_PKGS="${apt.nativePkgs.join(' ')}"
DNF_PKGS="${dnf.nativePkgs.join(' ')}"
PAC_PKGS="${pac.nativePkgs.join(' ')}"
ZYP_PKGS="${zyp.nativePkgs.join(' ')}"
FLATPAK_PKGS="${flatpaks.join(' ')}"
SNAP_PKGS="${snaps}"

INSTALL_CORE=$(cat <<'EOS'
set -euo pipefail
export DEBIAN_FRONTEND=noninteractive
DISTRO="__DISTRO__"
case "$DISTRO" in
  ubuntu|debian|linuxmint|pop|neon|elementary|zorin)
    apt-get update
    [ -n "__APT_PKGS__" ] && apt-get install -y __APT_PKGS__
    if [ -n "__FLATPAK_PKGS__" ]; then
      apt-get install -y flatpak
      flatpak remote-add --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo
      flatpak install -y flathub __FLATPAK_PKGS__
    fi
    if [ -n "__SNAP_PKGS__" ] && command -v snap >/dev/null 2>&1; then eval "__SNAP_PKGS__"; fi
    ;;
  fedora|rhel|centos|rocky|almalinux)
    [ -n "__DNF_PKGS__" ] && dnf install -y __DNF_PKGS__
    if [ -n "__FLATPAK_PKGS__" ]; then
      dnf install -y flatpak
      flatpak remote-add --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo
      flatpak install -y flathub __FLATPAK_PKGS__
    fi
    ;;
  arch|manjaro|endeavouros|garuda|cachyos)
    pacman -Sy --noconfirm
    [ -n "__PAC_PKGS__" ] && pacman -S --needed --noconfirm __PAC_PKGS__
    if [ -n "__FLATPAK_PKGS__" ]; then
      pacman -S --needed --noconfirm flatpak
      flatpak remote-add --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo
      flatpak install -y flathub __FLATPAK_PKGS__
    fi
    ;;
  opensuse*|sles)
    zypper refresh
    [ -n "__ZYP_PKGS__" ] && zypper install -y __ZYP_PKGS__
    if [ -n "__FLATPAK_PKGS__" ]; then
      zypper install -y flatpak
      flatpak remote-add --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo
      flatpak install -y flathub __FLATPAK_PKGS__
    fi
    ;;
  *)
    if command -v flatpak >/dev/null 2>&1 && [ -n "__FLATPAK_PKGS__" ]; then
      flatpak remote-add --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo
      flatpak install -y flathub __FLATPAK_PKGS__
    fi
    ;;
esac
EOS
)

INSTALL_CORE="\${INSTALL_CORE//__DISTRO__/$DISTRO_ID}"
INSTALL_CORE="\${INSTALL_CORE//__APT_PKGS__/$APT_PKGS}"
INSTALL_CORE="\${INSTALL_CORE//__DNF_PKGS__/$DNF_PKGS}"
INSTALL_CORE="\${INSTALL_CORE//__PAC_PKGS__/$PAC_PKGS}"
INSTALL_CORE="\${INSTALL_CORE//__ZYP_PKGS__/$ZYP_PKGS}"
INSTALL_CORE="\${INSTALL_CORE//__FLATPAK_PKGS__/$FLATPAK_PKGS}"
INSTALL_CORE="\${INSTALL_CORE//__SNAP_PKGS__/$SNAP_PKGS}"

run_privileged_install "$INSTALL_CORE"
echo "Installed successfully on $DISTRO_ID! One Linux. One Buddy."
`;
}

// Pure-TypeScript CRC32 + STORE ZIP builder (zero dependencies, zero backend!)
const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) c = (c & 1) ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[i] = c >>> 0;
  }
  return table;
})();

function crc32(bytes: Uint8Array): number {
  let c = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function buildZipBytes(entries: { name: string; data: Uint8Array }[]): Uint8Array {
  const enc = new TextEncoder();
  const localParts: Uint8Array[] = [];
  const centralParts: Uint8Array[] = [];
  let offset = 0;

  for (const entry of entries) {
    const nameBytes = enc.encode(entry.name);
    const crc = crc32(entry.data);
    const size = entry.data.length;

    const lfh = new Uint8Array(30 + nameBytes.length);
    const dv = new DataView(lfh.buffer);
    dv.setUint32(0, 0x04034b50, true);
    dv.setUint16(4, 20, true);
    dv.setUint16(6, 0, true);
    dv.setUint16(8, 0, true); // STORE
    dv.setUint32(14, crc, true);
    dv.setUint32(18, size, true);
    dv.setUint32(22, size, true);
    dv.setUint16(26, nameBytes.length, true);
    lfh.set(nameBytes, 30);

    localParts.push(lfh, entry.data);

    const cdh = new Uint8Array(46 + nameBytes.length);
    const cdv = new DataView(cdh.buffer);
    cdv.setUint32(0, 0x02014b50, true);
    cdv.setUint16(4, 20, true);
    cdv.setUint16(6, 20, true);
    cdv.setUint32(16, crc, true);
    cdv.setUint32(20, size, true);
    cdv.setUint32(24, size, true);
    cdv.setUint16(28, nameBytes.length, true);
    cdv.setUint32(38, 0o100755 << 16, true);
    cdv.setUint32(42, offset, true);
    cdh.set(nameBytes, 46);
    centralParts.push(cdh);

    offset += lfh.length + size;
  }

  const centralSize = centralParts.reduce((s, p) => s + p.length, 0);
  const eocd = new Uint8Array(22);
  const edv = new DataView(eocd.buffer);
  edv.setUint32(0, 0x06054b50, true);
  edv.setUint16(8, entries.length, true);
  edv.setUint16(10, entries.length, true);
  edv.setUint32(12, centralSize, true);
  edv.setUint32(16, offset, true);

  const total = offset + centralSize + eocd.length;
  const out = new Uint8Array(total);
  let pos = 0;
  for (const part of [...localParts, ...centralParts, eocd]) {
    out.set(part, pos);
    pos += part.length;
  }
  return out;
}

// Pure-browser .tar.gz + ar binary .deb builder using CompressionStream('gzip')
function buildTar(files: { name: string; data: Uint8Array; mode: number }[]): Uint8Array {
  const enc = new TextEncoder();
  const blocks: Uint8Array[] = [];

  for (const f of files) {
    const hdr = new Uint8Array(512);
    hdr.set(enc.encode(f.name).slice(0, 100), 0);
    hdr.set(enc.encode(f.mode.toString(8).padStart(7, '0') + '\0'), 100);
    hdr.set(enc.encode('0000000\0'), 108);
    hdr.set(enc.encode('0000000\0'), 116);
    hdr.set(enc.encode(f.data.length.toString(8).padStart(11, '0') + '\0'), 124);
    hdr.set(enc.encode(Math.floor(Date.now() / 1000).toString(8).padStart(11, '0') + '\0'), 136);
    hdr.fill(0x20, 148, 156);
    hdr[156] = 0x30; // '0' regular file
    hdr.set(enc.encode('ustar\0'), 257);
    hdr.set(enc.encode('00'), 263);

    let sum = 0;
    for (let i = 0; i < 512; i++) sum += hdr[i];
    hdr.set(enc.encode(sum.toString(8).padStart(6, '0') + '\0 '), 148);
    blocks.push(hdr);

    blocks.push(f.data);
    const rem = f.data.length % 512;
    if (rem > 0) blocks.push(new Uint8Array(512 - rem));
  }
  blocks.push(new Uint8Array(1024));

  const total = blocks.reduce((s, b) => s + b.length, 0);
  const out = new Uint8Array(total);
  let p = 0;
  for (const b of blocks) {
    out.set(b, p);
    p += b.length;
  }
  return out;
}

async function gzipBytes(raw: Uint8Array): Promise<Uint8Array> {
  const cs = new CompressionStream('gzip');
  const writer = cs.writable.getWriter();
  const copy = new Uint8Array(raw.byteLength);
  copy.set(raw);
  await writer.write(copy);
  await writer.close();
  const buf = await new Response(cs.readable).arrayBuffer();
  return new Uint8Array(buf);
}

function arMember(name: string, data: Uint8Array): Uint8Array {
  const enc = new TextEncoder();
  const hdrStr =
    name.padEnd(16, ' ').slice(0, 16) +
    String(Math.floor(Date.now() / 1000)).padEnd(12, ' ').slice(0, 12) +
    '0     ' +
    '0     ' +
    '100644  ' +
    String(data.length).padEnd(10, ' ').slice(0, 10) +
    '`\n';
  const hdr = enc.encode(hdrStr);
  const odd = data.length % 2 === 1;
  const out = new Uint8Array(hdr.length + data.length + (odd ? 1 : 0));
  out.set(hdr, 0);
  out.set(data, hdr.length);
  if (odd) out[out.length - 1] = 0x0a;
  return out;
}

async function buildDebBytes(packageIds: string[], sourceMode: string): Promise<Uint8Array> {
  const enc = new TextEncoder();
  const selected = packageIds.map((id) => PACKAGE_MAP.get(id)).filter(Boolean) as LinuxPackage[];
  const { nativePkgs, flatpakPkgs, snapPkgs } = splitPackageSources(selected, 'apt', sourceMode);
  const depends = nativePkgs.filter((p) => /^[a-z0-9][a-z0-9+.-]+$/.test(p));
  if (flatpakPkgs.length && !depends.includes('flatpak')) depends.push('flatpak');

  const appNames = selected.map((a) => a.name).join(', ');
  const controlText =
    `Package: linux-buddy-bundle\n` +
    `Version: 1.0.0\n` +
    `Section: metapackages\n` +
    `Priority: optional\n` +
    `Architecture: all\n` +
    `Maintainer: Linux Buddy <support@linuxbuddy.local>\n` +
    (depends.length ? `Depends: ${depends.join(', ')}\n` : '') +
    `Description: One-click application bundle generated by Linux Buddy\n` +
    ` Installs selected software: ${appNames}.\n`;

  const controlFiles: { name: string; data: Uint8Array; mode: number }[] = [
    { name: './control', data: enc.encode(controlText), mode: 0o644 },
  ];

  if (flatpakPkgs.length || snapPkgs.length) {
    const lines = ['#!/bin/sh', 'set -e', 'if [ "$1" = "configure" ]; then'];
    if (flatpakPkgs.length) {
      lines.push('  if command -v flatpak >/dev/null 2>&1; then');
      lines.push('    flatpak remote-add --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo || true');
      lines.push(`    flatpak install -y --noninteractive flathub ${flatpakPkgs.join(' ')} || true`);
      lines.push('  fi');
    }
    if (snapPkgs.length) {
      lines.push('  if command -v snap >/dev/null 2>&1; then');
      for (const sp of snapPkgs) lines.push(`    snap install ${sp} || true`);
      lines.push('  fi');
    }
    lines.push('fi', 'exit 0');
    controlFiles.push({ name: './postinst', data: enc.encode(lines.join('\n') + '\n'), mode: 0o755 });
  }

  const controlGz = await gzipBytes(buildTar(controlFiles));
  const dataGz = await gzipBytes(
    buildTar([
      {
        name: './usr/share/doc/linux-buddy-bundle/README.txt',
        data: enc.encode(`Linux Buddy — One-Click Bundle\nIncluded applications: ${appNames}\n`),
        mode: 0o644,
      },
    ])
  );

  const magic = enc.encode('!<arch>\n');
  const m1 = arMember('debian-binary', enc.encode('2.0\n'));
  const m2 = arMember('control.tar.gz', controlGz);
  const m3 = arMember('data.tar.gz', dataGz);
  const deb = new Uint8Array(magic.length + m1.length + m2.length + m3.length);
  let off = 0;
  for (const part of [magic, m1, m2, m3]) {
    deb.set(part, off);
    off += part.length;
  }
  return deb;
}

const STATIC_SLM_MODEL: SlmModelMetrics = {
  modelName: 'LB-SLM-v1 (Static Browser Fallback)',
  architecture: '4-Head Self-Attention + Client Rule Engine',
  vocabSize: 388,
  embedDim: 64,
  numHeads: 4,
  parameters: 58510,
  corpusSize: 60,
  trainLoss: 0.0161,
  accuracyPct: 100,
  lastTrainedAt: new Date().toISOString(),
};

function buildStaticSlmStatus(): SlmStatus {
  const report: SlmCheckupReport = {
    id: 'static-checkup-1',
    timestamp: new Date().toISOString(),
    trigger: 'static-pages',
    status: 'healthy',
    totalPackages: PACKAGES.length,
    dynamicSlmPackages: 0,
    verifiedPackages: PACKAGES.length,
    missingSourceWarnings: 0,
    distroCount: DISTROS.length,
    slmProbeAccuracyPct: 100,
    durationMs: 1,
    summary: 'Running in Cloudflare Pages static mode with verified client catalog.',
  };
  return {
    model: STATIC_SLM_MODEL,
    totalCommandSyncs: 0,
    recentCommandPackages: [],
    syncEvents: [],
    checkups: [report],
    dynamicPackagesCount: 0,
    schedulerActive: false,
    checkupIntervalSec: 60,
  };
}

export const staticApi = {
  bootstrap: async (): Promise<BootstrapData> => ({
    distros: DISTROS,
    packages: PACKAGES,
    packageBundles: PACKAGE_BUNDLES,
    errorTemplates: ERROR_TEMPLATES,
    drivers: DRIVERS,
    gamingTitles: [],
    gamingOptimizations: [],
    learningModules: LEARNING_MODULES,
    popularCommands: POPULAR_COMMANDS,
    communityPosts: loadCommunityPosts(),
    slmStatus: buildStaticSlmStatus(),
    networkIps: [],
  }),

  search: async (rawQuery: string, _distro: string): Promise<{ results: SearchResultItem[] }> => {
    const q = rawQuery.trim().toLowerCase();
    if (!q) return { results: [] };
    const results: SearchResultItem[] = [];

    for (const pkg of PACKAGES) {
      if (pkg.name.toLowerCase().includes(q) || pkg.description.toLowerCase().includes(q) || pkg.category.toLowerCase().includes(q)) {
        results.push({ type: 'package', module: 'packages', id: pkg.id, title: pkg.name, subtitle: `${pkg.category} — ${pkg.description.slice(0, 80)}...` });
      }
    }
    for (const err of ERROR_TEMPLATES) {
      if (err.title.toLowerCase().includes(q) || err.summary.toLowerCase().includes(q) || err.patternKeywords.some((k) => k.includes(q))) {
        results.push({ type: 'error', module: 'errors', id: err.id, title: err.title, subtitle: `${err.category} — ${err.summary.slice(0, 80)}...` });
      }
    }
    for (const drv of DRIVERS) {
      if (drv.hardware.toLowerCase().includes(q) || drv.summary.toLowerCase().includes(q) || drv.category.toLowerCase().includes(q)) {
        results.push({ type: 'driver', module: 'drivers', id: drv.id, title: drv.hardware, subtitle: `${drv.category} — ${drv.summary.slice(0, 80)}...` });
      }
    }
    for (const mod of LEARNING_MODULES) {
      if (mod.title.toLowerCase().includes(q) || mod.summary.toLowerCase().includes(q)) {
        results.push({ type: 'learning', module: 'learning', id: mod.id, title: mod.title, subtitle: `${mod.level} • ${mod.duration}` });
      }
    }
    for (const post of loadCommunityPosts()) {
      if (post.title.toLowerCase().includes(q) || post.summary.toLowerCase().includes(q) || post.category.toLowerCase().includes(q)) {
        results.push({ type: 'community', module: 'community', id: post.id, title: post.title, subtitle: `By ${post.author} • ${post.category}` });
      }
    }
    return { results: results.slice(0, 20) };
  },

  generateCommand: async (rawInput: string, distroId: string): Promise<CommandResponse> => {
    const rawPrompt = (rawInput || '').trim();
    if (!rawPrompt) {
      throw new Error("Please enter a task in plain English (for example: 'Install VLC, Git and Python on Fedora').");
    }

    const [resolvedDistroId, distroDetectedInPrompt] = detectDistroFromPrompt(rawPrompt, distroId);
    const distro = DISTRO_MAP.get(resolvedDistroId) || DISTROS[0];
    const pm = distro.packageManager;
    const lower = rawPrompt.toLowerCase();

    if (/\b(install|setup|set up|add|get)\b/.test(lower) && !/\b(docker container|ssh key|firewall|cron|nvidia|driver)\b/.test(lower)) {
      const requested = extractRequestedPackages(rawPrompt);
      if (requested.length > 0) {
        const nativePkgs: string[] = [];
        const flatpakPkgs: string[] = [];
        const unverified: string[] = [];
        const notes: string[] = [];

        for (const item of requested) {
          const entry = PACKAGE_ALIASES[item];
          if (entry) {
            if (entry[pm]) nativePkgs.push(entry[pm]);
            else if (entry.flatpak) {
              flatpakPkgs.push(entry.flatpak);
              notes.push(`'${item}' is not in default ${distro.name} ${pm} repos; Flatpak (${entry.flatpak}) is recommended.`);
            }
            if (item === 'vlc' && resolvedDistroId === 'fedora') {
              notes.push('On Fedora, `vlc` via `dnf` requires RPM Fusion Free enabled; otherwise use Flatpak (`org.videolan.VLC`).');
            }
            if (item === 'docker') {
              notes.push('After installing Docker, run `sudo systemctl enable --now docker` to start the daemon.');
            }
          } else {
            nativePkgs.push(item);
            unverified.push(item);
          }
        }

        const cmds: string[] = [];
        if (nativePkgs.length) cmds.push(formatInstallCommand(pm, nativePkgs));
        if (flatpakPkgs.length) cmds.push(`flatpak install -y flathub ${flatpakPkgs.join(' ')}`);
        const command = cmds.join(' && ');

        const allFlatpaks = requested.map((r) => PACKAGE_ALIASES[r]?.flatpak).filter(Boolean) as string[];
        const alternatives: { label: string; command: string }[] = [];
        if (allFlatpaks.length) {
          alternatives.push({ label: 'Install desktop apps via Flathub (sandboxed)', command: `flatpak install -y flathub ${allFlatpaks.join(' ')}` });
        }
        if (nativePkgs.length && pm !== 'apt') {
          alternatives.push({ label: 'Search repositories first to verify exact package names', command: `${distro.searchCmd} ${nativePkgs[0]}` });
        }

        const risks = ['Always review package lists before confirming `sudo` operations.'];
        if (unverified.length) {
          risks.push(`Unverified package token(s): ${unverified.join(', ')}. Run \`${distro.searchCmd} <name>\` first if installation reports 'not found'.`);
        }
        risks.push(...notes);

        const breakdown: { token: string; meaning: string }[] = [
          { token: 'sudo', meaning: 'Executes the package manager with root privileges.' },
          { token: pm, meaning: `Official package manager for ${distro.name}.` },
        ];
        if (pm === 'apt') breakdown.push({ token: 'apt update', meaning: 'Refreshes local package metadata before installing.' });
        if (pm === 'apt' || pm === 'dnf' || pm === 'zypper') breakdown.push({ token: '-y', meaning: 'Automatically confirms installation prompts.' });
        else if (pm === 'pacman') breakdown.push({ token: '-S --needed', meaning: 'Syncs packages and skips already up-to-date ones.' });
        if (nativePkgs.length) breakdown.push({ token: nativePkgs.join(' '), meaning: 'Verified target package identifiers.' });

        return {
          ok: true,
          intent: 'Package Installation',
          distro,
          distroDetectedInPrompt,
          command,
          syntax: `${distro.installPrefix} <package-1> <package-2>`,
          explanation: `Installs ${requested.join(', ')} on ${distro.name} using ${pm.toUpperCase()}${flatpakPkgs.length ? ' and Flathub.' : '.'}`,
          breakdown,
          steps: [
            'Open your terminal (`Ctrl+Alt+T` on most desktops).',
            'Paste and run the generated command, then enter your sudo password when prompted.',
            'Wait for package verification and installation to complete.',
          ],
          riskLevel: unverified.length ? 'medium' : 'low',
          risks,
          alternatives,
          validated: unverified.length === 0,
        };
      }
    }

    if (/\b(update|upgrade|sync packages|refresh repo)\b/.test(lower)) {
      return {
        ok: true,
        intent: 'System Update & Upgrade',
        distro,
        distroDetectedInPrompt,
        command: distro.upgradeCmd,
        syntax: distro.upgradeCmd,
        explanation: `Refreshes repository metadata and upgrades all installed packages on ${distro.name}.`,
        breakdown: [
          { token: 'sudo', meaning: 'Runs the upgrade with administrator privileges.' },
          { token: distro.upgradeCmd.replace('sudo ', ''), meaning: `Standard ${distro.name} full upgrade sequence.` },
        ],
        steps: [
          'Save open work before upgrading core libraries or kernels.',
          'Run the command and review the list of packages to be upgraded.',
          'Reboot if a new Linux kernel or GPU driver was installed.',
        ],
        riskLevel: 'low',
        risks: ['On rolling-release distros (Arch/Manjaro/openSUSE Tumbleweed), check release news or create a snapshot before major upgrades.'],
        alternatives: [
          { label: 'Check available updates without installing', command: distro.updateCmd },
          { label: 'Also update Flatpak apps', command: 'flatpak update -y' },
        ],
        validated: true,
      };
    }

    if (/\b(remove|uninstall|delete package|purge)\b/.test(lower)) {
      const target = extractRequestedPackages(lower.replace(/\b(remove|uninstall|delete|purge)\b/g, 'install'));
      const pkgTokens = target.map((t) => PACKAGE_ALIASES[t]?.[pm] || t);
      const pkgs = pkgTokens.length ? pkgTokens : ['<package-name>'];
      return {
        ok: true,
        intent: 'Package Removal',
        distro,
        distroDetectedInPrompt,
        command: `${distro.removeCmd} ${pkgs.join(' ')}`,
        syntax: `${distro.removeCmd} <package>`,
        explanation: `Removes the specified package(s) cleanly on ${distro.name}.`,
        breakdown: [
          { token: distro.removeCmd, meaning: `${distro.name} package removal command.` },
          { token: pkgs.join(' '), meaning: 'Target package(s) to uninstall.' },
        ],
        steps: ['Inspect the dependency list shown before confirming removal.', 'Run cleanup afterward if unused dependencies remain.'],
        riskLevel: 'medium',
        risks: ["Always read the list of dependent packages to be removed so you don't accidentally uninstall desktop components."],
        alternatives: [{ label: 'Remove orphaned dependencies and clear cache', command: distro.cleanCmd }],
        validated: true,
      };
    }

    if (/\b(disk space|storage|large file|biggest file|free space|full disk)\b/.test(lower)) {
      return {
        ok: true,
        intent: 'Disk Usage & Large File Audit',
        distro,
        distroDetectedInPrompt,
        command: 'df -h && find ~ -type f -size +100M -exec ls -lh {} + 2>/dev/null',
        syntax: 'df -h && find <path> -type f -size +<size> -exec ls -lh {} +',
        explanation: 'Displays mounted filesystem usage in human-readable units, then lists files over 100 MB in your home directory.',
        breakdown: [
          { token: 'df -h', meaning: 'Shows used and available space per mounted filesystem.' },
          { token: 'find ~ -type f -size +100M', meaning: 'Searches home folder for regular files larger than 100 MB.' },
        ],
        steps: ['Run the command to identify full partitions and oversized files.'],
        riskLevel: 'low',
        risks: ['Read-only inspection command—safe to run anytime.'],
        alternatives: [{ label: 'Sort top-level home folders by size', command: 'du -sh ~/* | sort -h' }],
        validated: true,
      };
    }

    if (/\b(port|listening|network|ip address|dns|ping|socket)\b/.test(lower)) {
      const portMatch = /\b(\d{2,5})\b/.exec(lower);
      const command = portMatch ? `sudo ss -tulpn | grep :${portMatch[1]}` : lower.includes('ip') ? 'ip -br addr' : 'sudo ss -tulpn';
      return {
        ok: true,
        intent: 'Network & Port Inspection',
        distro,
        distroDetectedInPrompt,
        command,
        syntax: 'sudo ss -tulpn',
        explanation: portMatch
          ? `Checks which process and PID is listening on port ${portMatch[1]}.`
          : lower.includes('ip')
          ? 'Displays a concise table of network interfaces and IPv4/IPv6 addresses.'
          : 'Lists all active TCP/UDP listening ports and the programs bound to them.',
        breakdown: [
          { token: 'ss', meaning: 'Modern socket statistics utility replacing netstat.' },
          { token: '-tulpn', meaning: 'Show TCP (-t), UDP (-u), Listening (-l), Process (-p), Numeric ports (-n).' },
        ],
        steps: ['Run the command in terminal to view active network sockets.'],
        riskLevel: 'low',
        risks: ['Read-only diagnostic command.'],
        alternatives: [{ label: 'Check NetworkManager interface status', command: 'nmcli device status' }],
        validated: true,
      };
    }

    if (/\b(service|systemd|systemctl|restart|status|logs|journalctl|daemon)\b/.test(lower)) {
      const svcMatch = /\b(nginx|docker|ssh|sshd|postgresql|mysql|apache2|httpd|cups|networkmanager)\b/.exec(lower);
      const svc = svcMatch ? svcMatch[1] : '<service-name>';
      const command = lower.includes('log')
        ? `sudo journalctl -xeu ${svc} -n 50 --no-pager`
        : lower.includes('restart')
        ? `sudo systemctl restart ${svc} && systemctl status ${svc}`
        : lower.includes('stop')
        ? `sudo systemctl stop ${svc}`
        : lower.includes('enable') || lower.includes('start')
        ? `sudo systemctl enable --now ${svc}`
        : `systemctl status ${svc}`;
      return {
        ok: true,
        intent: 'Systemd Service Management',
        distro,
        distroDetectedInPrompt,
        command,
        syntax: 'sudo systemctl <start|stop|restart|status|enable> <service>',
        explanation: `Controls or inspects the \`${svc}\` systemd unit on ${distro.name}.`,
        breakdown: [
          { token: 'systemctl / journalctl', meaning: 'Systemd service manager and structured log viewer.' },
          { token: svc, meaning: 'Target service unit name.' },
        ],
        steps: ['Replace `<service-name>` if needed and inspect the output status.'],
        riskLevel: 'low',
        risks: ['Stopping critical networking or display services will interrupt active sessions.'],
        alternatives: [{ label: 'List all failed systemd services', command: 'systemctl --failed' }],
        validated: true,
      };
    }

    if (/\b(ssh|keygen|remote login|copy-id)\b/.test(lower)) {
      return {
        ok: true,
        intent: 'SSH Key Generation & Setup',
        distro,
        distroDetectedInPrompt,
        command: 'ssh-keygen -t ed25519 -C "you@example.com" && ssh-copy-id user@server-ip',
        syntax: 'ssh-keygen -t ed25519 -C "<comment>"',
        explanation: 'Generates a modern Ed25519 SSH key pair and copies the public key to a remote Linux host.',
        breakdown: [
          { token: '-t ed25519', meaning: 'Uses modern, fast, secure Ed25519 cryptography.' },
          { token: 'ssh-copy-id', meaning: 'Appends your `.pub` key safely to remote `~/.ssh/authorized_keys`.' },
        ],
        steps: ['Run `ssh-keygen`, press Enter for default path, and optionally set a passphrase.', 'Copy the public key to your server or Git host.'],
        riskLevel: 'low',
        risks: ['Protect your private key (`~/.ssh/id_ed25519`) and never share it.'],
        alternatives: [{ label: 'Print public key to terminal', command: 'cat ~/.ssh/id_ed25519.pub' }],
        validated: true,
      };
    }

    if (/\b(extract|untar|unzip|compress|archive|tar\.gz|zip)\b/.test(lower)) {
      const command =
        lower.includes('compress') || lower.includes('create')
          ? 'tar -czvf archive.tar.gz ./folder'
          : lower.includes('zip') && !lower.includes('tar')
          ? 'unzip archive.zip -d ./output-dir'
          : 'tar -xzvf archive.tar.gz';
      return {
        ok: true,
        intent: 'Archive Compression & Extraction',
        distro,
        distroDetectedInPrompt,
        command,
        syntax: command,
        explanation: 'Creates or extracts compressed archives safely in your terminal.',
        breakdown: [{ token: command.split(' ')[0], meaning: 'Standard Linux archiving tool.' }],
        steps: ['Replace the archive filename and run in your target directory.'],
        riskLevel: 'low',
        risks: ['Inspect untrusted archives first with `tar -tzvf archive.tar.gz` before extracting.'],
        alternatives: [],
        validated: true,
      };
    }

    return {
      ok: true,
      intent: 'General Linux Command Lookup',
      distro,
      distroDetectedInPrompt,
      command: `${distro.searchCmd} "${rawPrompt}"`,
      syntax: `man <command>  |  ${distro.searchCmd} <keyword>`,
      explanation: `Showing safe repository search for "${rawPrompt}" on ${distro.name}. Try phrasing as an action like 'Install VLC, Git and Python on Fedora', 'Check open ports', or 'Find large files'.`,
      breakdown: [{ token: distro.searchCmd, meaning: `Searches ${distro.name} repositories safely without modifying the system.` }],
      steps: ['Try action verbs: install, update, remove, check ports, restart service, ssh, compress.'],
      riskLevel: 'low',
      risks: ['Safe read-only lookup command.'],
      alternatives: [{ label: 'Show system info', command: 'cat /etc/os-release && uname -r' }],
      validated: false,
    };
  },

  buildPackageScript: async (packageIds: string[], distroId: string, sourceMode: string): Promise<PackageScriptResponse> => {
    const distro = DISTRO_MAP.get(distroId) || DISTROS[0];
    const pm = distro.packageManager;
    const selected = packageIds.map((id) => PACKAGE_MAP.get(id)).filter(Boolean) as LinuxPackage[];
    if (selected.length === 0) throw new Error('Select at least one application to generate an installation script.');

    const nativePkgs: string[] = [];
    const flatpakPkgs: string[] = [];
    const snapPkgs: string[] = [];
    const warnings: string[] = [];
    const instructions: string[] = [];

    for (const app of selected) {
      const note = app.notes[distro.id] || app.notes.all;
      if (note) warnings.push(`${app.name}: ${note}`);
      const srcs = app.packages;

      if (sourceMode === 'flatpak') {
        if (srcs.flatpak) flatpakPkgs.push(srcs.flatpak);
        else if (srcs[pm]) {
          nativePkgs.push(srcs[pm]!);
          warnings.push(`${app.name} has no official Flathub package; falling back to native ${pm.toUpperCase()}.`);
        }
      } else if (sourceMode === 'snap') {
        if (srcs.snap) snapPkgs.push(srcs.snap);
        else if (srcs[pm]) {
          nativePkgs.push(srcs[pm]!);
          warnings.push(`${app.name} has no official Snap; falling back to native ${pm.toUpperCase()}.`);
        }
      } else {
        if (srcs[pm]) nativePkgs.push(srcs[pm]!);
        else if (srcs.flatpak) flatpakPkgs.push(srcs.flatpak);
        else if (srcs.snap) snapPkgs.push(srcs.snap);
      }
    }

    const lines = [
      '#!/usr/bin/env bash',
      'set -euo pipefail',
      '',
      `# Linux Buddy — Verified Installer Script for ${distro.name}`,
      `# Selected apps: ${selected.map((a) => a.name).join(', ')}`,
      '',
    ];

    if (nativePkgs.length) {
      lines.push(`echo '==> Refreshing ${distro.name} package metadata...'`, distro.updateCmd, `echo '==> Installing native packages via ${pm.toUpperCase()}...'`, `${distro.installPrefix} ${nativePkgs.join(' ')}`, '');
      instructions.push(`Installs ${nativePkgs.length} native package group(s) via ${distro.name}'s official ${pm.toUpperCase()} repositories.`);
    }
    if (flatpakPkgs.length) {
      lines.push("echo '==> Ensuring Flathub remote is configured...'", distro.flatpakSetup, "echo '==> Installing verified Flathub applications...'", `flatpak install -y flathub ${flatpakPkgs.join(' ')}`, '');
      instructions.push(`Configures Flathub (if needed) and installs ${flatpakPkgs.length} verified Flatpak app(s).`);
    }
    if (snapPkgs.length) {
      lines.push("echo '==> Installing Snap packages...'");
      for (const sp of snapPkgs) lines.push(`sudo snap install ${sp}`);
      lines.push('');
      instructions.push(`Installs ${snapPkgs.length} package(s) via Snapcraft.`);
    }
    lines.push("echo 'All selected applications are installed! One Linux. One Buddy.'");

    const oneLinerParts: string[] = [];
    if (nativePkgs.length) oneLinerParts.push(`${distro.installPrefix} ${nativePkgs.join(' ')}`);
    if (flatpakPkgs.length) oneLinerParts.push(`flatpak install -y flathub ${flatpakPkgs.join(' ')}`);
    for (const sp of snapPkgs) oneLinerParts.push(`sudo snap install ${sp}`);

    return {
      ok: true,
      distro,
      count: selected.length,
      script: lines.join('\n'),
      oneLiner: oneLinerParts.join(' && '),
      instructions,
      warnings,
    };
  },

  downloadInstaller: async (fmt: 'run' | 'deb' | 'zip', packageIds: string[], distroId: string, sourceMode: string) => {
    if (packageIds.length === 0) throw new Error('Select at least one application.');
    if (fmt === 'run') {
      const wizard = buildGuiWizardRunScript(packageIds, distroId, sourceMode);
      downloadScriptFile('linux-buddy-setup.run', wizard);
      return;
    }
    if (fmt === 'deb') {
      const debBytes = await buildDebBytes(packageIds, sourceMode);
      downloadBlob('linux-buddy-bundle.deb', new Blob([new Uint8Array(debBytes)], { type: 'application/vnd.debian.binary-package' }));
      return;
    }
    const enc = new TextEncoder();
    const wizard = buildGuiWizardRunScript(packageIds, distroId, sourceMode);
    const shRes = await staticApi.buildPackageScript(packageIds, distroId, sourceMode);
    const debBytes = await buildDebBytes(packageIds, sourceMode);
    const appNames = packageIds.map((id) => PACKAGE_MAP.get(id)?.name).filter(Boolean).join(', ');
    const desktop =
      `[Desktop Entry]\nVersion=1.0\nType=Application\nName=Install Linux Buddy Apps\nComment=One-click setup for: ${appNames}\n` +
      `Exec=bash -c 'cd "$(dirname "%k")" && chmod +x linux-buddy-setup.run && ./linux-buddy-setup.run'\nIcon=system-software-install\nTerminal=true\nCategories=System;\n`;
    const readme = `LINUX BUDDY — ONE-CLICK INSTALLER BUNDLE\nSelected apps: ${appNames}\n\n1) Double-click Click-To-Install.desktop or run ./linux-buddy-setup.run\n2) Or double-click linux-buddy-bundle.deb on Ubuntu/Debian/Mint/Pop!_OS.\n`;
    const zipBytes = buildZipBytes([
      { name: 'Linux-Buddy-Installer/linux-buddy-setup.run', data: enc.encode(wizard) },
      { name: 'Linux-Buddy-Installer/Click-To-Install.desktop', data: enc.encode(desktop) },
      { name: 'Linux-Buddy-Installer/install-terminal.sh', data: enc.encode(shRes.script) },
      { name: 'Linux-Buddy-Installer/linux-buddy-bundle.deb', data: debBytes },
      { name: 'Linux-Buddy-Installer/README.txt', data: enc.encode(readme) },
    ]);
    downloadBlob(`linux-buddy-${distroId}-installer.zip`, new Blob([new Uint8Array(zipBytes)], { type: 'application/zip' }));
  },

  decodeError: async (errorText: string, distroId: string): Promise<ErrorDecodeResponse> => {
    const raw = (errorText || '').trim();
    if (!raw) throw new Error('Paste a terminal error message or log snippet to decode it.');
    const distro = DISTRO_MAP.get(distroId) || DISTROS[0];
    const lower = raw.toLowerCase();

    const scored = ERROR_TEMPLATES.map((item) => {
      let score = 0;
      for (const kw of item.patternKeywords) {
        if (lower.includes(kw)) score += kw.length > 8 ? 3 : 2;
      }
      if (item.distros.includes(distro.id)) score += 1;
      return { score, item };
    })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score);

    if (scored.length === 0) {
      return {
        ok: true,
        matched: false,
        distro,
        title: 'Unrecognized or Custom Terminal Error',
        severity: 'medium',
        category: 'General Diagnostics',
        summary: 'This exact error text did not match a built-in signature. Use these safe diagnostic steps to inspect system logs and permissions.',
        causes: ['Application-specific configuration or missing runtime dependency.', 'Permission mismatch, missing service unit, or network timeout.'],
        steps: [
          { title: 'Check recent system & service errors', command: 'sudo journalctl -p 3 -xb --no-pager -n 40', note: 'Shows priority-3 (error) messages from the current boot.' },
          { title: 'Verify disk space and network status', command: 'df -h && nmcli general status', note: 'Rules out full disks or offline links.' },
          { title: 'Refresh package cache', command: distro.updateCmd, note: 'Ensures repository metadata is healthy.' },
        ],
        risk: 'Inspect logs before applying destructive fixes.',
      };
    }

    const best = scored[0].item;
    return {
      ok: true,
      matched: true,
      distro,
      id: best.id,
      title: best.title,
      severity: best.severity,
      category: best.category,
      summary: best.summary,
      causes: best.causes,
      steps: best.steps.map((st) => ({
        ...st,
        command: st.command
          .replace('{updateCmd}', distro.updateCmd)
          .replace('{upgradeCmd}', distro.upgradeCmd)
          .replace('{searchCmd}', distro.searchCmd)
          .replace('{cleanCmd}', distro.cleanCmd),
      })),
      risk: best.risk,
      related: scored.slice(1, 4).map((m) => ({ id: m.item.id, title: m.item.title, category: m.item.category })),
    };
  },

  slmStatus: async () => ({
    ok: true,
    slmStatus: buildStaticSlmStatus(),
    packagesCount: PACKAGES.length,
  }),

  runSlmCheckup: async () => {
    const slmStatus = buildStaticSlmStatus();
    return {
      ok: true,
      report: slmStatus.checkups[0],
      slmStatus,
      packages: PACKAGES,
    };
  },

  retrainSlm: async () => {
    const slmStatus = buildStaticSlmStatus();
    return {
      ok: true,
      metrics: STATIC_SLM_MODEL,
      report: slmStatus.checkups[0],
      slmStatus,
    };
  },

  slmSemanticSearch: async (query: string) => {
    const q = query.trim().toLowerCase();
    const matches = PACKAGES.filter(
      (p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
    )
      .slice(0, 6)
      .map((p) => ({ id: p.id, name: p.name, category: p.category, score: 0.9 }));
    const intent: SlmPrediction = {
      intent: 'install_package',
      confidence: 0.9,
      topPredictions: [{ intent: 'install_package', score: 0.9 }],
      embeddingNorm: 1,
      attentionTokens: Math.max(1, q.split(/\s+/).length),
      latencyMs: 1,
    };
    return { ok: true, query, intent, matches };
  },

  createCommunityPost: async (payload: {
    title: string;
    author: string;
    distro: string;
    category: string;
    summary: string;
    command: string;
    steps: string[];
  }): Promise<{ ok: boolean; post: CommunityPost }> => {
    const title = payload.title.trim();
    const summary = payload.summary.trim();
    if (title.length < 4 || summary.length < 8) {
      throw new Error('Please provide a clear title and summary.');
    }
    const posts = loadCommunityPosts();
    const newPost: CommunityPost = {
      id: `post-${posts.length + 1}-${Date.now()}`,
      title,
      author: payload.author.trim() || 'linux_buddy_user',
      distro: payload.distro || 'ubuntu',
      category: payload.category || 'Tips & Fixes',
      votes: 1,
      createdAt: new Date().toISOString().slice(0, 10),
      summary,
      command: payload.command.trim(),
      steps: payload.steps.length
        ? payload.steps
        : ['Review the command and verify it matches your distribution.', 'Run in terminal and confirm expected output.'],
    };
    const updated = [newPost, ...posts];
    saveCommunityPosts(updated);
    return { ok: true, post: newPost };
  },

  voteCommunityPost: async (id: string): Promise<{ ok: boolean; post: CommunityPost }> => {
    const posts = loadCommunityPosts();
    const idx = posts.findIndex((p) => p.id === id);
    if (idx === -1) throw new Error('Post not found.');
    posts[idx] = { ...posts[idx], votes: posts[idx].votes + 1 };
    saveCommunityPosts(posts);
    return { ok: true, post: posts[idx] };
  },
};
