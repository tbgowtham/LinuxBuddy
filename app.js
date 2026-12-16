'use strict';
(() => {


const DISTROS = [
  {
    "id": "ubuntu",
    "name": "Ubuntu",
    "family": "Debian",
    "packageManager": "apt",
    "updateCmd": "sudo apt update",
    "upgradeCmd": "sudo apt update && sudo apt upgrade -y",
    "installPrefix": "sudo apt install -y",
    "searchCmd": "apt search",
    "removeCmd": "sudo apt remove",
    "cleanCmd": "sudo apt autoremove -y && sudo apt clean",
    "flatpakSetup": "sudo apt install -y flatpak && flatpak remote-add --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo",
    "snapSupport": "Built-in",
    "releaseModel": "Fixed / LTS (6 months & 2-year LTS)",
    "beginnerLevel": "Beginner-Friendly",
    "tagline": "World's most widely supported desktop & server Linux distribution.",
    "badge": "APT / Snap"
  },
  {
    "id": "fedora",
    "name": "Fedora",
    "family": "RHEL / Red Hat",
    "packageManager": "dnf",
    "updateCmd": "sudo dnf check-update",
    "upgradeCmd": "sudo dnf upgrade --refresh -y",
    "installPrefix": "sudo dnf install -y",
    "searchCmd": "dnf search",
    "removeCmd": "sudo dnf remove",
    "cleanCmd": "sudo dnf autoremove -y && sudo dnf clean all",
    "flatpakSetup": "flatpak remote-add --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo",
    "snapSupport": "Optional (sudo dnf install snapd)",
    "releaseModel": "Leading-edge (6-month cycle)",
    "beginnerLevel": "Intermediate / Modern",
    "tagline": "Cutting-edge workstation Linux with upstream GNOME, Wayland, and PipeWire.",
    "badge": "DNF / Flatpak"
  },
  {
    "id": "debian",
    "name": "Debian",
    "family": "Debian",
    "packageManager": "apt",
    "updateCmd": "sudo apt update",
    "upgradeCmd": "sudo apt update && sudo apt upgrade -y",
    "installPrefix": "sudo apt install -y",
    "searchCmd": "apt search",
    "removeCmd": "sudo apt remove",
    "cleanCmd": "sudo apt autoremove -y && sudo apt clean",
    "flatpakSetup": "sudo apt install -y flatpak && flatpak remote-add --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo",
    "snapSupport": "Optional (sudo apt install snapd)",
    "releaseModel": "Rock-solid Stable (~2-year cycle)",
    "beginnerLevel": "Intermediate",
    "tagline": "The universal operating system prized for unmatched stability and reliability.",
    "badge": "APT"
  },
  {
    "id": "arch",
    "name": "Arch Linux",
    "family": "Arch",
    "packageManager": "pacman",
    "updateCmd": "sudo pacman -Sy",
    "upgradeCmd": "sudo pacman -Syu",
    "installPrefix": "sudo pacman -S --needed",
    "searchCmd": "pacman -Ss",
    "removeCmd": "sudo pacman -Rns",
    "cleanCmd": "sudo pacman -Sc",
    "flatpakSetup": "sudo pacman -S --needed flatpak && flatpak remote-add --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo",
    "snapSupport": "AUR (snapd)",
    "releaseModel": "Rolling Release",
    "beginnerLevel": "Advanced",
    "tagline": "Lightweight, DIY rolling-release Linux with the Pacman & AUR ecosystem.",
    "badge": "Pacman / AUR"
  },
  {
    "id": "mint",
    "name": "Linux Mint",
    "family": "Debian / Ubuntu",
    "packageManager": "apt",
    "updateCmd": "sudo apt update",
    "upgradeCmd": "sudo apt update && sudo apt upgrade -y",
    "installPrefix": "sudo apt install -y",
    "searchCmd": "apt search",
    "removeCmd": "sudo apt remove",
    "cleanCmd": "sudo apt autoremove -y && sudo apt clean",
    "flatpakSetup": "flatpak remote-add --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo",
    "snapSupport": "Disabled by default (Flatpak preferred)",
    "releaseModel": "LTS (Ubuntu LTS base)",
    "beginnerLevel": "Very Beginner-Friendly",
    "tagline": "Familiar, polished Cinnamon desktop with Flathub pre-integrated.",
    "badge": "APT / Flatpak"
  },
  {
    "id": "popos",
    "name": "Pop!_OS",
    "family": "Debian / Ubuntu",
    "packageManager": "apt",
    "updateCmd": "sudo apt update",
    "upgradeCmd": "sudo apt update && sudo apt full-upgrade -y",
    "installPrefix": "sudo apt install -y",
    "searchCmd": "apt search",
    "removeCmd": "sudo apt remove",
    "cleanCmd": "sudo apt autoremove -y && sudo apt clean",
    "flatpakSetup": "flatpak remote-add --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo",
    "snapSupport": "Optional (Flatpak built-in)",
    "releaseModel": "Fixed / LTS (System76)",
    "beginnerLevel": "Beginner-Friendly",
    "tagline": "Creator & developer powerhouse with first-class NVIDIA and gaming support.",
    "badge": "APT / Flatpak"
  },
  {
    "id": "opensuse",
    "name": "openSUSE",
    "family": "SUSE",
    "packageManager": "zypper",
    "updateCmd": "sudo zypper refresh",
    "upgradeCmd": "sudo zypper refresh && sudo zypper dup -y",
    "installPrefix": "sudo zypper install -y",
    "searchCmd": "zypper search",
    "removeCmd": "sudo zypper remove",
    "cleanCmd": "sudo zypper clean --all",
    "flatpakSetup": "sudo zypper install -y flatpak && flatpak remote-add --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo",
    "snapSupport": "Optional via OBS repo",
    "releaseModel": "Tumbleweed (Rolling) / Leap (Fixed)",
    "beginnerLevel": "Intermediate",
    "tagline": "Enterprise-grade reliability with YaST, Btrfs snapshots, and Zypper.",
    "badge": "Zypper"
  },
  {
    "id": "manjaro",
    "name": "Manjaro",
    "family": "Arch",
    "packageManager": "pacman",
    "updateCmd": "sudo pacman -Sy",
    "upgradeCmd": "sudo pacman -Syu",
    "installPrefix": "sudo pacman -S --needed",
    "searchCmd": "pacman -Ss",
    "removeCmd": "sudo pacman -Rns",
    "cleanCmd": "sudo pacman -Sc",
    "flatpakSetup": "sudo pacman -S --needed flatpak && flatpak remote-add --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo",
    "snapSupport": "Optional via Pamac",
    "releaseModel": "Curated Rolling Release",
    "beginnerLevel": "Beginner / Intermediate",
    "tagline": "Accessible Arch-based desktop with Pamac GUI and MHWD hardware detection.",
    "badge": "Pacman / Pamac"
  }
];
const PACKAGES = [
  {
    "id": "vlc",
    "name": "VLC Media Player",
    "category": "Media & Graphics",
    "description": "Free and open-source cross-platform multimedia player supporting virtually all audio and video codecs.",
    "website": "https://www.videolan.org/vlc/",
    "license": "GPL-2.0",
    "recent": true,
    "packages": {
      "apt": "vlc",
      "dnf": "vlc",
      "pacman": "vlc",
      "zypper": "vlc",
      "flatpak": "org.videolan.VLC",
      "snap": "vlc"
    },
    "notes": {
      "fedora": "Requires RPM Fusion Free repository for native dnf install vlc, or use Flatpak from Flathub.",
      "opensuse": "For full proprietary codecs on openSUSE, consider Packman repo or Flathub Flatpak."
    }
  },
  {
    "id": "git",
    "name": "Git",
    "category": "Development",
    "description": "Fast, scalable, distributed version control system for tracking source code changes.",
    "website": "https://git-scm.com/",
    "license": "GPL-2.0",
    "recent": false,
    "packages": {
      "apt": "git",
      "dnf": "git",
      "pacman": "git",
      "zypper": "git",
      "flatpak": null,
      "snap": null
    },
    "notes": {}
  },
  {
    "id": "python",
    "name": "Python 3",
    "category": "Development",
    "description": "High-level general-purpose programming language and standard tooling (pip/venv).",
    "website": "https://www.python.org/",
    "license": "PSF",
    "recent": false,
    "packages": {
      "apt": "python3 python3-pip python3-venv",
      "dnf": "python3 python3-pip",
      "pacman": "python python-pip",
      "zypper": "python3 python3-pip",
      "flatpak": null,
      "snap": null
    },
    "notes": {
      "arch": "Arch Linux packages Python 3 under the package name 'python' rather than 'python3'.",
      "manjaro": "Manjaro uses the Arch package name 'python'."
    }
  },
  {
    "id": "vscode",
    "name": "Visual Studio Code",
    "category": "Development",
    "description": "Feature-rich code editor with IntelliSense, built-in Git, debugging, and massive extension marketplace.",
    "website": "https://code.visualstudio.com/",
    "license": "Proprietary (MIT core)",
    "recent": true,
    "packages": {
      "apt": null,
      "dnf": null,
      "pacman": "code",
      "zypper": null,
      "flatpak": "com.visualstudio.code",
      "snap": "code --classic"
    },
    "notes": {
      "ubuntu": "Install via Snap ('sudo snap install code --classic'), Flathub ('com.visualstudio.code'), or Microsoft's official apt repository.",
      "fedora": "Install via Flathub ('com.visualstudio.code') or Microsoft's official RPM repository.",
      "debian": "Install via Flathub ('com.visualstudio.code') or official .deb package from code.visualstudio.com.",
      "arch": "'code' in Arch official repos is Code - OSS; official Microsoft VS Code is on Flathub or AUR (visual-studio-code-bin)."
    }
  },
  {
    "id": "gimp",
    "name": "GIMP",
    "category": "Media & Graphics",
    "description": "GNU Image Manipulation Program for photo retouching, image composition, and graphic design.",
    "website": "https://www.gimp.org/",
    "license": "GPL-3.0",
    "recent": false,
    "packages": {
      "apt": "gimp",
      "dnf": "gimp",
      "pacman": "gimp",
      "zypper": "gimp",
      "flatpak": "org.gimp.GIMP",
      "snap": "gimp"
    },
    "notes": {}
  },
  {
    "id": "obs",
    "name": "OBS Studio",
    "category": "Media & Graphics",
    "description": "Industry-standard open-source software for video recording and live streaming.",
    "website": "https://obsproject.com/",
    "license": "GPL-2.0",
    "recent": true,
    "packages": {
      "apt": "obs-studio",
      "dnf": "obs-studio",
      "pacman": "obs-studio",
      "zypper": "obs-studio",
      "flatpak": "com.obsproject.Studio",
      "snap": "obs-studio"
    },
    "notes": {
      "fedora": "Available via RPM Fusion or officially supported Flathub package (com.obsproject.Studio)."
    }
  },
  {
    "id": "blender",
    "name": "Blender",
    "category": "Media & Graphics",
    "description": "Complete open-source 3D creation suite for modeling, sculpting, animation, and rendering.",
    "website": "https://www.blender.org/",
    "license": "GPL-3.0",
    "recent": false,
    "packages": {
      "apt": "blender",
      "dnf": "blender",
      "pacman": "blender",
      "zypper": "blender",
      "flatpak": "org.blender.Blender",
      "snap": "blender --classic"
    },
    "notes": {}
  },
  {
    "id": "inkscape",
    "name": "Inkscape",
    "category": "Media & Graphics",
    "description": "Professional open-source vector graphics editor using the W3C standard SVG format.",
    "website": "https://inkscape.org/",
    "license": "GPL-2.0+",
    "recent": false,
    "packages": {
      "apt": "inkscape",
      "dnf": "inkscape",
      "pacman": "inkscape",
      "zypper": "inkscape",
      "flatpak": "org.inkscape.Inkscape",
      "snap": "inkscape"
    },
    "notes": {}
  },
  {
    "id": "kdenlive",
    "name": "Kdenlive",
    "category": "Media & Graphics",
    "description": "Powerful open-source non-linear video editor supporting multi-track editing and effects.",
    "website": "https://kdenlive.org/",
    "license": "GPL-3.0",
    "recent": true,
    "packages": {
      "apt": "kdenlive",
      "dnf": "kdenlive",
      "pacman": "kdenlive",
      "zypper": "kdenlive",
      "flatpak": "org.kde.kdenlive",
      "snap": "kdenlive"
    },
    "notes": {}
  },
  {
    "id": "firefox",
    "name": "Mozilla Firefox",
    "category": "Internet & Comms",
    "description": "Privacy-focused, open-source web browser backed by Mozilla.",
    "website": "https://www.mozilla.org/firefox/",
    "license": "MPL-2.0",
    "recent": false,
    "packages": {
      "apt": "firefox",
      "dnf": "firefox",
      "pacman": "firefox",
      "zypper": "MozillaFirefox",
      "flatpak": "org.mozilla.firefox",
      "snap": "firefox"
    },
    "notes": {
      "debian": "Debian Stable ships 'firefox-esr' in official apt repos; standard Firefox is available via Flathub."
    }
  },
  {
    "id": "chromium",
    "name": "Chromium",
    "category": "Internet & Comms",
    "description": "Open-source browser project forming the foundation of Chrome and Edge.",
    "website": "https://www.chromium.org/",
    "license": "BSD",
    "recent": false,
    "packages": {
      "apt": "chromium",
      "dnf": "chromium",
      "pacman": "chromium",
      "zypper": "chromium",
      "flatpak": "org.chromium.Chromium",
      "snap": "chromium"
    },
    "notes": {
      "ubuntu": "On Ubuntu, 'apt install chromium-browser' installs the Snap transition package; Flatpak is an alternative."
    }
  },
  {
    "id": "discord",
    "name": "Discord",
    "category": "Internet & Comms",
    "description": "Voice, video, and text chat platform widely used by Linux, developer, and gaming communities.",
    "website": "https://discord.com/",
    "license": "Proprietary",
    "recent": false,
    "packages": {
      "apt": null,
      "dnf": null,
      "pacman": "discord",
      "zypper": "discord",
      "flatpak": "com.discordapp.Discord",
      "snap": "discord"
    },
    "notes": {
      "ubuntu": "Install cleanly via Flatpak ('com.discordapp.Discord'), Snap ('discord'), or official .deb from discord.com.",
      "fedora": "Available via RPM Fusion Nonfree or Flathub ('com.discordapp.Discord')."
    }
  },
  {
    "id": "obsidian",
    "name": "Obsidian",
    "category": "Productivity",
    "description": "Private, local-first Markdown knowledge base and note-taking application.",
    "website": "https://obsidian.md/",
    "license": "Proprietary",
    "recent": true,
    "packages": {
      "apt": null,
      "dnf": null,
      "pacman": "obsidian",
      "zypper": null,
      "flatpak": "md.obsidian.Obsidian",
      "snap": "obsidian --classic"
    },
    "notes": {}
  },
  {
    "id": "libreoffice",
    "name": "LibreOffice",
    "category": "Productivity",
    "description": "Full-featured open-source office suite (Writer, Calc, Impress, Draw).",
    "website": "https://www.libreoffice.org/",
    "license": "MPL-2.0",
    "recent": false,
    "packages": {
      "apt": "libreoffice",
      "dnf": "libreoffice",
      "pacman": "libreoffice-fresh",
      "zypper": "libreoffice",
      "flatpak": "org.libreoffice.LibreOffice",
      "snap": "libreoffice"
    },
    "notes": {}
  },
  {
    "id": "docker",
    "name": "Docker Engine",
    "category": "Development",
    "description": "Container runtime and CLI for building, packaging, and running isolated applications.",
    "website": "https://www.docker.com/",
    "license": "Apache-2.0",
    "recent": false,
    "packages": {
      "apt": "docker.io docker-compose-v2",
      "dnf": "docker docker-compose",
      "pacman": "docker docker-compose",
      "zypper": "docker docker-compose",
      "flatpak": null,
      "snap": null
    },
    "notes": {
      "all": "After installing Docker, enable the service ('sudo systemctl enable --now docker') and add your user ('sudo usermod -aG docker $USER')."
    }
  },
  {
    "id": "nodejs",
    "name": "Node.js & npm",
    "category": "Development",
    "description": "JavaScript runtime built on Chrome's V8 engine along with the npm package manager.",
    "website": "https://nodejs.org/",
    "license": "MIT",
    "recent": false,
    "packages": {
      "apt": "nodejs npm",
      "dnf": "nodejs npm",
      "pacman": "nodejs npm",
      "zypper": "nodejs npm",
      "flatpak": null,
      "snap": "node --classic"
    },
    "notes": {}
  },
  {
    "id": "neovim",
    "name": "Neovim",
    "category": "Development",
    "description": "Hyperextensible Vim-based terminal text editor with Lua plugin ecosystem and LSP support.",
    "website": "https://neovim.io/",
    "license": "Apache-2.0",
    "recent": false,
    "packages": {
      "apt": "neovim",
      "dnf": "neovim",
      "pacman": "neovim",
      "zypper": "neovim",
      "flatpak": "io.neovim.nvim",
      "snap": "nvim --classic"
    },
    "notes": {}
  },
  {
    "id": "btop",
    "name": "btop++",
    "category": "System Utilities",
    "description": "Modern terminal resource monitor showing CPU, memory, disks, network, and processes.",
    "website": "https://github.com/aristocratos/btop",
    "license": "Apache-2.0",
    "recent": true,
    "packages": {
      "apt": "btop",
      "dnf": "btop",
      "pacman": "btop",
      "zypper": "btop",
      "flatpak": null,
      "snap": "btop"
    },
    "notes": {}
  },
  {
    "id": "htop",
    "name": "htop",
    "category": "System Utilities",
    "description": "Interactive process viewer and system monitor for Unix/Linux terminals.",
    "website": "https://htop.dev/",
    "license": "GPL-2.0",
    "recent": false,
    "packages": {
      "apt": "htop",
      "dnf": "htop",
      "pacman": "htop",
      "zypper": "htop",
      "flatpak": null,
      "snap": null
    },
    "notes": {}
  },
  {
    "id": "timeshift",
    "name": "Timeshift",
    "category": "System Utilities",
    "description": "System restore utility creating incremental filesystem snapshots via RSYNC or BTRFS.",
    "website": "https://github.com/linuxmint/timeshift",
    "license": "GPL-3.0",
    "recent": false,
    "packages": {
      "apt": "timeshift",
      "dnf": "timeshift",
      "pacman": "timeshift",
      "zypper": "timeshift",
      "flatpak": null,
      "snap": null
    },
    "notes": {}
  },
  {
    "id": "curl",
    "name": "cURL & wget",
    "category": "System Utilities",
    "description": "Essential command-line utilities for transferring data and testing APIs over HTTP/HTTPS.",
    "website": "https://curl.se/",
    "license": "MIT",
    "recent": false,
    "packages": {
      "apt": "curl wget",
      "dnf": "curl wget",
      "pacman": "curl wget",
      "zypper": "curl wget",
      "flatpak": null,
      "snap": null
    },
    "notes": {}
  },
  {
    "id": "steam",
    "name": "Steam",
    "category": "Gaming & Emulation",
    "description": "Valve's PC gaming platform with integrated Proton compatibility layer for Windows games.",
    "website": "https://store.steampowered.com/",
    "license": "Proprietary",
    "recent": false,
    "packages": {
      "apt": "steam-installer",
      "dnf": "steam",
      "pacman": "steam",
      "zypper": "steam",
      "flatpak": "com.valvesoftware.Steam",
      "snap": "steam"
    },
    "notes": {
      "arch": "Enable [multilib] in /etc/pacman.conf before installing steam via pacman.",
      "manjaro": "Multilib is enabled by default on Manjaro.",
      "fedora": "Requires RPM Fusion Nonfree repository for native DNF install, or install via Flathub."
    }
  },
  {
    "id": "lutris",
    "name": "Lutris",
    "category": "Gaming & Emulation",
    "description": "Open gaming platform for managing Steam, GOG, Epic, Wine, and emulator games in one library.",
    "website": "https://lutris.net/",
    "license": "GPL-3.0",
    "recent": false,
    "packages": {
      "apt": "lutris",
      "dnf": "lutris",
      "pacman": "lutris",
      "zypper": "lutris",
      "flatpak": "net.lutris.Lutris",
      "snap": null
    },
    "notes": {}
  },
  {
    "id": "heroic",
    "name": "Heroic Games Launcher",
    "category": "Gaming & Emulation",
    "description": "Open-source launcher for Epic Games Store, GOG, and Amazon Prime Gaming on Linux.",
    "website": "https://heroicgameslauncher.com/",
    "license": "GPL-3.0",
    "recent": true,
    "packages": {
      "apt": null,
      "dnf": null,
      "pacman": null,
      "zypper": null,
      "flatpak": "com.heroicgameslauncher.hgl",
      "snap": null
    },
    "notes": {
      "all": "Recommended installation on all distros is the verified Flatpak from Flathub."
    }
  },
  {
    "id": "mangohud",
    "name": "MangoHud & GameMode",
    "category": "Gaming & Emulation",
    "description": "Real-time FPS/GPU/CPU overlay (MangoHud) paired with Feral GameMode performance governor.",
    "website": "https://github.com/flightlessmango/MangoHud",
    "license": "MIT",
    "recent": false,
    "packages": {
      "apt": "mangohud gamemode",
      "dnf": "mangohud gamemode",
      "pacman": "mangohud gamemode",
      "zypper": "mangohud gamemode",
      "flatpak": "org.freedesktop.Platform.VulkanLayer.MangoHud",
      "snap": null
    },
    "notes": {}
  },
  {
    "id": "bitwarden",
    "name": "Bitwarden",
    "category": "Security",
    "description": "Open-source, end-to-end encrypted password manager for desktop and browser.",
    "website": "https://bitwarden.com/",
    "license": "GPL-3.0",
    "recent": false,
    "packages": {
      "apt": null,
      "dnf": null,
      "pacman": "bitwarden",
      "zypper": null,
      "flatpak": "com.bitwarden.desktop",
      "snap": "bitwarden"
    },
    "notes": {}
  },
  {
    "id": "ufw",
    "name": "UFW / GUFW Firewall",
    "category": "Security",
    "description": "Uncomplicated Firewall CLI and graphical interface for managing iptables/nftables rules.",
    "website": "https://launchpad.net/ufw",
    "license": "GPL-3.0",
    "recent": false,
    "packages": {
      "apt": "ufw gufw",
      "dnf": "ufw",
      "pacman": "ufw gufw",
      "zypper": "ufw",
      "flatpak": null,
      "snap": null
    },
    "notes": {
      "fedora": "Fedora uses firewalld by default; avoid running ufw and firewalld simultaneously.",
      "opensuse": "openSUSE uses firewalld by default."
    }
  },
  {
    "id": "brave",
    "name": "Brave Browser",
    "category": "Internet & Comms",
    "description": "Chromium-based privacy browser with built-in ad and tracker blocking.",
    "website": "https://brave.com/linux/",
    "license": "MPL-2.0",
    "recent": true,
    "packages": {
      "apt": null,
      "dnf": null,
      "pacman": null,
      "zypper": null,
      "flatpak": "com.brave.Browser",
      "snap": "brave"
    },
    "notes": {
      "all": "Recommended via verified Flathub Flatpak (`com.brave.Browser`) or official repository from brave.com/linux."
    }
  },
  {
    "id": "telegram",
    "name": "Telegram Desktop",
    "category": "Internet & Comms",
    "description": "Fast, cloud-synced desktop messaging client with end-to-end secret chats and channels.",
    "website": "https://desktop.telegram.org/",
    "license": "GPL-3.0",
    "recent": false,
    "packages": {
      "apt": "telegram-desktop",
      "dnf": "telegram-desktop",
      "pacman": "telegram-desktop",
      "zypper": "telegram-desktop",
      "flatpak": "org.telegram.desktop",
      "snap": "telegram-desktop"
    },
    "notes": {}
  },
  {
    "id": "thunderbird",
    "name": "Mozilla Thunderbird",
    "category": "Internet & Comms",
    "description": "Open-source email, calendar, and RSS client maintained by the Thunderbird community.",
    "website": "https://www.thunderbird.net/",
    "license": "MPL-2.0",
    "recent": false,
    "packages": {
      "apt": "thunderbird",
      "dnf": "thunderbird",
      "pacman": "thunderbird",
      "zypper": "MozillaThunderbird",
      "flatpak": "org.mozilla.Thunderbird",
      "snap": "thunderbird"
    },
    "notes": {}
  },
  {
    "id": "spotify",
    "name": "Spotify",
    "category": "Media & Graphics",
    "description": "Desktop music streaming client with podcasts and offline playlist support.",
    "website": "https://www.spotify.com/",
    "license": "Proprietary",
    "recent": false,
    "packages": {
      "apt": null,
      "dnf": null,
      "pacman": null,
      "zypper": null,
      "flatpak": "com.spotify.Client",
      "snap": "spotify"
    },
    "notes": {
      "all": "Official Linux builds are distributed via Flathub (`com.spotify.Client`) and Snapcraft (`spotify`)."
    }
  },
  {
    "id": "audacity",
    "name": "Audacity",
    "category": "Media & Graphics",
    "description": "Free, open-source multi-track audio editor and recorder.",
    "website": "https://www.audacityteam.org/",
    "license": "GPL-3.0",
    "recent": false,
    "packages": {
      "apt": "audacity",
      "dnf": "audacity",
      "pacman": "audacity",
      "zypper": "audacity",
      "flatpak": "org.audacityteam.Audacity",
      "snap": "audacity"
    },
    "notes": {}
  },
  {
    "id": "handbrake",
    "name": "HandBrake",
    "category": "Media & Graphics",
    "description": "Open-source video transcoder supporting modern hardware-accelerated codecs (H.265/AV1).",
    "website": "https://handbrake.fr/",
    "license": "GPL-2.0",
    "recent": false,
    "packages": {
      "apt": "handbrake",
      "dnf": "HandBrake",
      "pacman": "handbrake",
      "zypper": "handbrake",
      "flatpak": "fr.handbrake.ghb",
      "snap": null
    },
    "notes": {}
  },
  {
    "id": "mpv",
    "name": "mpv Media Player",
    "category": "Media & Graphics",
    "description": "Minimalist, hardware-accelerated command-line & GUI media player with crisp playback.",
    "website": "https://mpv.io/",
    "license": "GPL-2.0+",
    "recent": false,
    "packages": {
      "apt": "mpv",
      "dnf": "mpv",
      "pacman": "mpv",
      "zypper": "mpv",
      "flatpak": "io.mpv.Mpv",
      "snap": null
    },
    "notes": {}
  },
  {
    "id": "golang",
    "name": "Go (Golang)",
    "category": "Development",
    "description": "Statically typed, compiled language designed at Google for fast backend services and CLIs.",
    "website": "https://go.dev/",
    "license": "BSD-3-Clause",
    "recent": false,
    "packages": {
      "apt": "golang-go",
      "dnf": "golang",
      "pacman": "go",
      "zypper": "go",
      "flatpak": null,
      "snap": "go --classic"
    },
    "notes": {}
  },
  {
    "id": "rust",
    "name": "Rust & Cargo",
    "category": "Development",
    "description": "Memory-safe systems programming language toolchain (rustc and cargo package manager).",
    "website": "https://www.rust-lang.org/",
    "license": "MIT / Apache-2.0",
    "recent": true,
    "packages": {
      "apt": "rustc cargo",
      "dnf": "rust cargo",
      "pacman": "rust",
      "zypper": "rust cargo",
      "flatpak": null,
      "snap": null
    },
    "notes": {
      "all": "For the very latest toolchain versions, developers often use `rustup` from rust-lang.org."
    }
  },
  {
    "id": "openjdk",
    "name": "OpenJDK 21 (Java)",
    "category": "Development",
    "description": "Open-source implementation of the Java Platform, Standard Edition LTS.",
    "website": "https://openjdk.org/",
    "license": "GPL-2.0",
    "recent": false,
    "packages": {
      "apt": "openjdk-21-jdk",
      "dnf": "java-21-openjdk-devel",
      "pacman": "jdk21-openjdk",
      "zypper": "java-21-openjdk-devel",
      "flatpak": null,
      "snap": null
    },
    "notes": {}
  },
  {
    "id": "virtmanager",
    "name": "QEMU / KVM & Virt-Manager",
    "category": "System Utilities",
    "description": "Native Linux kernel virtualization stack with graphical VM manager.",
    "website": "https://virt-manager.org/",
    "license": "GPL-2.0+",
    "recent": false,
    "packages": {
      "apt": "qemu-kvm libvirt-daemon-system virt-manager",
      "dnf": "qemu-kvm libvirt virt-manager",
      "pacman": "qemu-full libvirt virt-manager",
      "zypper": "qemu-kvm libvirt virt-manager",
      "flatpak": null,
      "snap": null
    },
    "notes": {
      "all": "Enable libvirtd after install: `sudo systemctl enable --now libvirtd`."
    }
  },
  {
    "id": "flameshot",
    "name": "Flameshot",
    "category": "Productivity",
    "description": "Powerful yet simple screenshot tool with built-in annotations, blur, and arrows.",
    "website": "https://flameshot.org/",
    "license": "GPL-3.0",
    "recent": false,
    "packages": {
      "apt": "flameshot",
      "dnf": "flameshot",
      "pacman": "flameshot",
      "zypper": "flameshot",
      "flatpak": "org.flameshot.Flameshot",
      "snap": "flameshot"
    },
    "notes": {}
  },
  {
    "id": "flatseal",
    "name": "Flatseal",
    "category": "System Utilities",
    "description": "Graphical utility to review and fine-tune permissions of installed Flatpak applications.",
    "website": "https://github.com/tchx84/Flatseal",
    "license": "GPL-3.0",
    "recent": true,
    "packages": {
      "apt": null,
      "dnf": null,
      "pacman": null,
      "zypper": null,
      "flatpak": "com.github.tchx84.Flatseal",
      "snap": null
    },
    "notes": {}
  },
  {
    "id": "bottles",
    "name": "Bottles",
    "category": "Gaming & Emulation",
    "description": "Modern Wine prefix manager for running Windows software and games in isolated sandboxes.",
    "website": "https://usebottles.com/",
    "license": "GPL-3.0",
    "recent": true,
    "packages": {
      "apt": null,
      "dnf": null,
      "pacman": null,
      "zypper": null,
      "flatpak": "com.usebottles.bottles",
      "snap": null
    },
    "notes": {
      "all": "Officially supported solely as the Flathub Flatpak (`com.usebottles.bottles`)."
    }
  },
  {
    "id": "protonup",
    "name": "ProtonUp-Qt",
    "category": "Gaming & Emulation",
    "description": "Install and manage Proton-GE and Wine-GE versions for Steam, Lutris, and Heroic.",
    "website": "https://davidotek.github.io/protonup-qt/",
    "license": "GPL-3.0",
    "recent": true,
    "packages": {
      "apt": null,
      "dnf": null,
      "pacman": null,
      "zypper": null,
      "flatpak": "net.davidotek.pupgui2",
      "snap": null
    },
    "notes": {}
  },
  {
    "id": "keepassxc",
    "name": "KeePassXC",
    "category": "Security",
    "description": "Cross-platform, offline-first open-source password manager compatible with KeePass databases.",
    "website": "https://keepassxc.org/",
    "license": "GPL-3.0",
    "recent": false,
    "packages": {
      "apt": "keepassxc",
      "dnf": "keepassxc",
      "pacman": "keepassxc",
      "zypper": "keepassxc",
      "flatpak": "org.keepassxc.KeePassXC",
      "snap": "keepassxc"
    },
    "notes": {}
  },
  {
    "id": "qbittorrent",
    "name": "qBittorrent",
    "category": "Internet & Comms",
    "description": "Lightweight, ad-free open-source BitTorrent client ideal for downloading Linux ISO images.",
    "website": "https://www.qbittorrent.org/",
    "license": "GPL-2.0",
    "recent": false,
    "packages": {
      "apt": "qbittorrent",
      "dnf": "qbittorrent",
      "pacman": "qbittorrent",
      "zypper": "qbittorrent",
      "flatpak": "org.qbittorrent.qBittorrent",
      "snap": null
    },
    "notes": {}
  },
  {
    "id": "syncthing",
    "name": "Syncthing",
    "category": "Productivity",
    "description": "Continuous peer-to-peer encrypted file synchronization across your devices without cloud lock-in.",
    "website": "https://syncthing.net/",
    "license": "MPL-2.0",
    "recent": false,
    "packages": {
      "apt": "syncthing",
      "dnf": "syncthing",
      "pacman": "syncthing",
      "zypper": "syncthing",
      "flatpak": null,
      "snap": null
    },
    "notes": {}
  }
];
const PACKAGE_BUNDLES = [
  {
    "id": "starter",
    "name": "Beginner Starter Pack",
    "description": "Essential browser, media player, office suite, backups, and screenshot tool.",
    "packageIds": [
      "firefox",
      "vlc",
      "libreoffice",
      "timeshift",
      "flameshot"
    ]
  },
  {
    "id": "developer",
    "name": "Developer Essentials",
    "description": "Git, Python 3, VS Code, Docker, Node.js, Neovim, and cURL.",
    "packageIds": [
      "git",
      "python",
      "vscode",
      "docker",
      "nodejs",
      "neovim",
      "curl"
    ]
  },
  {
    "id": "creator",
    "name": "Creator & Media Studio",
    "description": "GIMP, OBS Studio, Blender, Inkscape, Kdenlive, Audacity, and HandBrake.",
    "packageIds": [
      "gimp",
      "obs",
      "blender",
      "inkscape",
      "kdenlive",
      "audacity",
      "handbrake"
    ]
  },
  {
    "id": "gaming",
    "name": "Linux Gaming Rig",
    "description": "Steam, Lutris, Heroic, MangoHud & GameMode, ProtonUp-Qt, and Bottles.",
    "packageIds": [
      "steam",
      "lutris",
      "heroic",
      "mangohud",
      "protonup",
      "bottles"
    ]
  },
  {
    "id": "security",
    "name": "Privacy & Security Kit",
    "description": "Brave Browser, Bitwarden, KeePassXC, UFW Firewall, and Flatseal.",
    "packageIds": [
      "brave",
      "bitwarden",
      "keepassxc",
      "ufw",
      "flatseal"
    ]
  }
];
const ERROR_TEMPLATES = [
  {
    "id": "apt-lock",
    "title": "APT / DPKG Frontend Lock Held",
    "patternKeywords": [
      "lock-frontend",
      "could not get lock",
      "/var/lib/dpkg/lock",
      "unable to lock directory"
    ],
    "sampleInput": "E: Could not get lock /var/lib/dpkg/lock-frontend. It is held by process 4182 (unattended-upgr)",
    "category": "Package Manager",
    "severity": "medium",
    "distros": [
      "ubuntu",
      "debian",
      "mint",
      "popos"
    ],
    "summary": "Another package manager process (such as Software Updater or unattended-upgrades) is currently installing or updating packages.",
    "causes": [
      "Automatic background security updates (unattended-upgrades) are running.",
      "A previous terminal update was closed before finishing.",
      "GUI Software Center is open and holding the APT lock."
    ],
    "steps": [
      {
        "title": "Check which process holds the lock",
        "command": "ps aux | grep -E 'apt|dpkg'",
        "note": "Wait 1-2 minutes if unattended-upgrades is actively finishing."
      },
      {
        "title": "Repair interrupted package configuration (if needed)",
        "command": "sudo dpkg --configure -a",
        "note": "Safely resumes any partially configured packages."
      },
      {
        "title": "Only if the process is truly frozen/stale, clear lock and refresh",
        "command": "sudo rm -f /var/lib/dpkg/lock-frontend /var/lib/apt/lists/lock && sudo apt update",
        "note": "Never delete lock files while an active update is writing packages."
      }
    ],
    "risk": "Deleting lock files while apt/dpkg is actively installing can corrupt package state; always check `ps` first."
  },
  {
    "id": "pacman-lock",
    "title": "Pacman Database Lock (/var/lib/pacman/db.lck)",
    "patternKeywords": [
      "unable to lock database",
      "/var/lib/pacman/db.lck",
      "failed to init transaction"
    ],
    "sampleInput": "error: failed to init transaction (unable to lock database)\nerror: could not lock database: File exists",
    "category": "Package Manager",
    "severity": "medium",
    "distros": [
      "arch",
      "manjaro"
    ],
    "summary": "Pacman or Pamac exited unexpectedly or is still running, leaving the database lock file behind.",
    "causes": [
      "Pamac GUI or another terminal is actively running pacman.",
      "A previous update was interrupted with Ctrl+C or power loss."
    ],
    "steps": [
      {
        "title": "Verify no pacman/pamac process is running",
        "command": "pgrep -a 'pacman|pamac'",
        "note": "If no output is returned, no transaction is active."
      },
      {
        "title": "Remove the stale database lock file",
        "command": "sudo rm /var/lib/pacman/db.lck",
        "note": "Only run once confirmed no package process is running."
      },
      {
        "title": "Synchronize and update cleanly",
        "command": "sudo pacman -Syu",
        "note": "Completes system sync safely."
      }
    ],
    "risk": "Do not remove db.lck if Pamac or pacman is actively writing to disk."
  },
  {
    "id": "unable-to-locate",
    "title": "Package Not Found in Repositories",
    "patternKeywords": [
      "unable to locate package",
      "target not found",
      "no match for argument",
      "nothing provides"
    ],
    "sampleInput": "E: Unable to locate package docker-compose-v2",
    "category": "Package Manager",
    "severity": "low",
    "distros": [
      "ubuntu",
      "fedora",
      "debian",
      "arch",
      "mint",
      "popos",
      "opensuse",
      "manjaro"
    ],
    "summary": "Your local package index is stale, the package has a different name on your distro, or an extra repository (Universe / RPM Fusion / Multilib / Flathub) is required.",
    "causes": [
      "Package cache hasn't been refreshed recently.",
      "Package name differs across distros (e.g., python3 vs python, docker.io vs docker).",
      "Proprietary/third-party app requires Flathub or vendor repository."
    ],
    "steps": [
      {
        "title": "Refresh package metadata",
        "command": "{updateCmd}",
        "note": "Updates available package lists from mirrors."
      },
      {
        "title": "Search the exact package name",
        "command": "{searchCmd} <keyword>",
        "note": "Check exact spelling in your distro's repository."
      },
      {
        "title": "Check Flathub as a universal fallback",
        "command": "flatpak search <keyword>",
        "note": "Great for desktop apps not in native repos."
      }
    ],
    "risk": "Low risk. Avoid adding untrusted random PPAs or third-party scripts."
  },
  {
    "id": "ssh-publickey",
    "title": "SSH Permission Denied (publickey)",
    "patternKeywords": [
      "permission denied (publickey)",
      "publickey",
      "agent refused operation"
    ],
    "sampleInput": "git@github.com: Permission denied (publickey).\nfatal: Could not read from remote repository.",
    "category": "Networking & SSH",
    "severity": "medium",
    "distros": [
      "ubuntu",
      "fedora",
      "debian",
      "arch",
      "mint",
      "popos",
      "opensuse",
      "manjaro"
    ],
    "summary": "The remote SSH server rejected authentication because your SSH key isn't loaded, isn't added to the remote account, or has loose permissions.",
    "causes": [
      "No SSH key pair generated yet in ~/.ssh/.",
      "Public key not added to GitHub/GitLab or ~/.ssh/authorized_keys on server.",
      "Wrong permissions on ~/.ssh (must be 700) or private key (must be 600)."
    ],
    "steps": [
      {
        "title": "Check existing SSH keys and fix permissions",
        "command": "ls -la ~/.ssh && chmod 700 ~/.ssh && chmod 600 ~/.ssh/id_* 2>/dev/null || true",
        "note": "SSH refuses keys readable by other users."
      },
      {
        "title": "Generate a modern Ed25519 key if none exists",
        "command": "ssh-keygen -t ed25519 -C \"your_email@example.com\"",
        "note": "Press Enter to save to default ~/.ssh/id_ed25519."
      },
      {
        "title": "Start ssh-agent and add your key",
        "command": "eval \"$(ssh-agent -s)\" && ssh-add ~/.ssh/id_ed25519",
        "note": "Then copy ~/.ssh/id_ed25519.pub to your remote service."
      }
    ],
    "risk": "Never share or commit private key files (id_ed25519 without .pub)."
  },
  {
    "id": "permission-denied",
    "title": "Permission Denied / EACCES",
    "patternKeywords": [
      "permission denied",
      "eacces",
      "operation not permitted"
    ],
    "sampleInput": "bash: /etc/hosts: Permission denied",
    "category": "Permissions",
    "severity": "low",
    "distros": [
      "ubuntu",
      "fedora",
      "debian",
      "arch",
      "mint",
      "popos",
      "opensuse",
      "manjaro"
    ],
    "summary": "Your user account lacks write, execute, or root privileges for the target file, directory, or socket.",
    "causes": [
      "Editing system files under /etc or /usr without sudo.",
      "Script file missing executable (+x) bit.",
      "Docker/serial device access requires group membership (e.g. docker, dialout)."
    ],
    "steps": [
      {
        "title": "Inspect current file ownership and permissions",
        "command": "ls -la <target-path>",
        "note": "Check owner, group, and rwx flags."
      },
      {
        "title": "Make a local script executable",
        "command": "chmod +x ./script.sh",
        "note": "Use this for scripts you intend to execute."
      },
      {
        "title": "Use sudo only for system-owned paths",
        "command": "sudo <command>",
        "note": "Avoid running npm or pip globally with sudo if a user-local env works."
      }
    ],
    "risk": "Never run `chmod -R 777 /` or `chmod 777` on system directories\u2014this breaks SSH, sudo, and security boundaries."
  },
  {
    "id": "disk-full",
    "title": "No Space Left on Device (ENOSPC)",
    "patternKeywords": [
      "no space left on device",
      "enospc",
      "not enough space",
      "filesystem full"
    ],
    "sampleInput": "write error: No space left on device",
    "category": "Storage & Filesystem",
    "severity": "high",
    "distros": [
      "ubuntu",
      "fedora",
      "debian",
      "arch",
      "mint",
      "popos",
      "opensuse",
      "manjaro"
    ],
    "summary": "A mounted partition (often `/` or `/boot`) has reached 100% disk capacity or exhausted inodes.",
    "causes": [
      "Accumulated package cache, old kernels, or Snap/Flatpak runtimes.",
      "Oversized systemd journal logs in /var/log/journal.",
      "Unpruned Docker images, volumes, or build caches."
    ],
    "steps": [
      {
        "title": "Check disk space and inode usage",
        "command": "df -h && df -i",
        "note": "Identifies which mount point is at 100%."
      },
      {
        "title": "Find largest folders in /var or home",
        "command": "sudo du -xhd1 /var | sort -h",
        "note": "Pinpoints large log, cache, or container directories."
      },
      {
        "title": "Clean package cache and trim journal logs to 200MB",
        "command": "{cleanCmd} && sudo journalctl --vacuum-size=200M",
        "note": "Reclaims gigabytes safely without touching user files."
      }
    ],
    "risk": "If `/` is completely full, GUI login can fail; switch to TTY (`Ctrl+Alt+F3`) to clean space."
  },
  {
    "id": "dns-failure",
    "title": "Temporary Failure in Name Resolution (DNS)",
    "patternKeywords": [
      "temporary failure in name resolution",
      "could not resolve host",
      "name or service not known"
    ],
    "sampleInput": "ping: archlinux.org: Temporary failure in name resolution",
    "category": "Networking & SSH",
    "severity": "medium",
    "distros": [
      "ubuntu",
      "fedora",
      "debian",
      "arch",
      "mint",
      "popos",
      "opensuse",
      "manjaro"
    ],
    "summary": "Your system has network connectivity issues or DNS resolver misconfiguration (/etc/resolv.conf / systemd-resolved).",
    "causes": [
      "Wi-Fi/Ethernet link is disconnected or VPN killed DNS routes.",
      "systemd-resolved service is stopped or /etc/resolv.conf points to an unreachable DNS."
    ],
    "steps": [
      {
        "title": "Test raw IP connectivity vs DNS",
        "command": "ping -c 3 1.1.1.1 && nmcli general status",
        "note": "If 1.1.1.1 responds but domains fail, the issue is strictly DNS."
      },
      {
        "title": "Inspect DNS configuration",
        "command": "resolvectl status || cat /etc/resolv.conf",
        "note": "Checks active DNS servers per interface."
      },
      {
        "title": "Restart NetworkManager & DNS resolver",
        "command": "sudo systemctl restart NetworkManager && sudo systemctl restart systemd-resolved",
        "note": "Restores clean DHCP DNS leases."
      }
    ],
    "risk": "Low risk. Disconnecting an active VPN before restarting NetworkManager prevents stale routes."
  },
  {
    "id": "nvidia-smi-failed",
    "title": "NVIDIA Driver Communication Failed",
    "patternKeywords": [
      "nvidia-smi has failed",
      "couldn't communicate with the nvidia driver",
      "nvidia kernel module"
    ],
    "sampleInput": "NVIDIA-SMI has failed because it couldn't communicate with the NVIDIA driver. Make sure that the latest NVIDIA driver is installed and running.",
    "category": "Hardware & Drivers",
    "severity": "high",
    "distros": [
      "ubuntu",
      "fedora",
      "debian",
      "arch",
      "mint",
      "popos",
      "opensuse",
      "manjaro"
    ],
    "summary": "The Linux kernel updated and the NVIDIA DKMS module wasn't rebuilt, Secure Boot blocked the unsigned module, or the driver isn't installed.",
    "causes": [
      "Kernel upgraded without rebooting or rebuilding DKMS modules.",
      "UEFI Secure Boot is enabled and blocking unsigned nvidia.ko modules.",
      "nouveau open-source module is loaded instead of proprietary nvidia."
    ],
    "steps": [
      {
        "title": "Check loaded GPU modules and Secure Boot state",
        "command": "lsmod | grep -E 'nvidia|nouveau' && mokutil --sb-state 2>/dev/null || true",
        "note": "Checks if Secure Boot is blocking unsigned kernel drivers."
      },
      {
        "title": "Rebuild DKMS kernel modules (if using DKMS)",
        "command": "sudo dkms autoinstall",
        "note": "Compiles the NVIDIA module for the currently running kernel."
      },
      {
        "title": "Check hardware driver recommendations",
        "command": "lspci -k | grep -EA3 'VGA|3D'",
        "note": "Confirms active kernel driver in use; see Drivers hub for distro install command."
      }
    ],
    "risk": "On Secure Boot systems, enroll a MOK key or disable Secure Boot in UEFI before rebooting."
  },
  {
    "id": "systemd-unit-not-found",
    "title": "Systemd Unit Not Found or Failed to Start",
    "patternKeywords": [
      "unit",
      "not found",
      "failed to start",
      "exit-code"
    ],
    "sampleInput": "Failed to start nginx.service: Unit nginx.service not found.",
    "category": "Systemd & Services",
    "severity": "medium",
    "distros": [
      "ubuntu",
      "fedora",
      "debian",
      "arch",
      "mint",
      "popos",
      "opensuse",
      "manjaro"
    ],
    "summary": "Systemd cannot find the requested service name, or the service crashed during startup.",
    "causes": [
      "Service package is not installed, or uses a different unit name (e.g., ssh vs sshd, apache2 vs httpd).",
      "Syntax error in service configuration file."
    ],
    "steps": [
      {
        "title": "Search matching systemd unit names",
        "command": "systemctl list-unit-files | grep -i <service>",
        "note": "Finds exact service unit spelling (e.g., ssh.service vs sshd.service)."
      },
      {
        "title": "Inspect detailed crash logs",
        "command": "sudo journalctl -xeu <service> --no-pager -n 40",
        "note": "Shows the exact configuration line or error causing startup failure."
      },
      {
        "title": "Reload systemd daemon after editing unit files",
        "command": "sudo systemctl daemon-reload && sudo systemctl restart <service>",
        "note": "Applies modified .service definitions."
      }
    ],
    "risk": "Low risk."
  },
  {
    "id": "port-in-use",
    "title": "Address Already in Use (Port Conflict)",
    "patternKeywords": [
      "address already in use",
      "eaddrinuse",
      "bind: address already in use"
    ],
    "sampleInput": "Error: listen EADDRINUSE: address already in use :::8000",
    "category": "Networking & SSH",
    "severity": "low",
    "distros": [
      "ubuntu",
      "fedora",
      "debian",
      "arch",
      "mint",
      "popos",
      "opensuse",
      "manjaro"
    ],
    "summary": "Another background process or container is already listening on the requested TCP/UDP port.",
    "causes": [
      "A previous dev server or daemon is still running in the background.",
      "Docker container or systemd service already bound that port."
    ],
    "steps": [
      {
        "title": "Identify the process holding the port",
        "command": "sudo ss -tulpn | grep :8000",
        "note": "Displays PID and program name bound to port 8000."
      },
      {
        "title": "Stop the conflicting service or process",
        "command": "kill <PID>",
        "note": "Replace <PID> with the number shown by ss."
      }
    ],
    "risk": "Verify the PID belongs to your dev app before killing a production service."
  }
];
const DRIVERS = [
  {
    "id": "nvidia",
    "category": "GPU & Graphics",
    "hardware": "NVIDIA GeForce / RTX GPUs",
    "summary": "Proprietary NVIDIA drivers deliver full Vulkan, CUDA, DLSS, and Wayland performance; open-source Nouveau is basic display fallback only.",
    "kernelNote": "Kernel 6.8+ recommended; use DKMS or distro-packaged drivers so modules rebuild automatically on kernel updates.",
    "diagnosticCmd": "lspci -k | grep -EA3 'VGA|3D' && nvidia-smi",
    "commandsByDistro": {
      "ubuntu": "sudo ubuntu-drivers install && sudo reboot",
      "popos": "System76 Pop!_OS NVIDIA ISO includes drivers out of the box; update via: sudo apt update && sudo apt install system76-driver-nvidia",
      "mint": "Open Driver Manager (mintdrivers) or run: sudo ubuntu-drivers install",
      "debian": "Enable non-free & contrib in /etc/apt/sources.list, then: sudo apt update && sudo apt install -y nvidia-driver firmware-misc-nonfree",
      "fedora": "Enable RPM Fusion Nonfree, then: sudo dnf install -y akmod-nvidia xorg-x11-drv-nvidia-cuda",
      "arch": "sudo pacman -S --needed nvidia nvidia-utils lib32-nvidia-utils",
      "manjaro": "sudo mhwd -a pci nonfree 0300",
      "opensuse": "sudo zypper install-new-recommends --repo NVIDIA (after adding openSUSE NVIDIA repo via YaST)"
    },
    "tips": [
      "On Fedora, wait 2-3 minutes after `dnf install akmod-nvidia` before rebooting so the kernel module compiles.",
      "Disable Secure Boot or enroll MOK keys if `nvidia-smi` fails after reboot."
    ]
  },
  {
    "id": "amd-gpu",
    "category": "GPU & Graphics",
    "hardware": "AMD Radeon RX (RDNA / GCN)",
    "summary": "Best-in-class plug-and-play Linux support: AMDGPU kernel driver + Mesa RADV Vulkan are open-source and built right into the kernel.",
    "kernelNote": "Newer RX 7000/8000 GPUs benefit from Kernel 6.6+ and Mesa 24+.",
    "diagnosticCmd": "lspci -k | grep -EA3 'VGA|3D' && vulkaninfo --summary",
    "commandsByDistro": {
      "ubuntu": "Built into kernel; add 32-bit Vulkan for Steam gaming: sudo apt install -y mesa-vulkan-drivers mesa-vulkan-drivers:i386",
      "popos": "Pre-configured out of the box with Mesa Vulkan.",
      "mint": "Pre-configured; install latest Mesa via: sudo apt install -y mesa-vulkan-drivers",
      "debian": "sudo apt install -y firmware-amd-graphics libgl1-mesa-dri mesa-vulkan-drivers",
      "fedora": "Built into kernel + Mesa. Optional hardware video codecs via RPM Fusion: sudo dnf swap mesa-va-drivers mesa-va-drivers-freeworld",
      "arch": "sudo pacman -S --needed mesa lib32-mesa vulkan-radeon lib32-vulkan-radeon",
      "manjaro": "Pre-installed; verify with: sudo pacman -S --needed vulkan-radeon lib32-vulkan-radeon",
      "opensuse": "Pre-installed; ensure Mesa-vulkan-radeon is present: sudo zypper install -y libvulkan_radeon"
    },
    "tips": [
      "No proprietary installer needed for gaming\u2014Mesa RADV outperforms AMDVLK in almost all Proton games."
    ]
  },
  {
    "id": "intel-gpu",
    "category": "GPU & Graphics",
    "hardware": "Intel Arc / Iris Xe / UHD Graphics",
    "summary": "Fully open-source i915 / Xe kernel driver and Mesa ANV Vulkan built into modern Linux distributions.",
    "kernelNote": "Intel Arc discrete GPUs require Kernel 6.2+ (6.8+ recommended for Xe driver).",
    "diagnosticCmd": "lspci -k | grep -EA3 'VGA|3D' && glxinfo | grep 'OpenGL renderer'",
    "commandsByDistro": {
      "ubuntu": "sudo apt install -y mesa-vulkan-drivers intel-media-va-driver",
      "popos": "Included by default; update Mesa normally via apt.",
      "mint": "sudo apt install -y mesa-vulkan-drivers intel-media-va-driver",
      "debian": "sudo apt install -y firmware-misc-nonfree mesa-vulkan-drivers intel-media-va-driver",
      "fedora": "sudo dnf install -y mesa-vulkan-drivers intel-media-driver",
      "arch": "sudo pacman -S --needed mesa lib32-mesa vulkan-intel lib32-vulkan-intel intel-media-driver",
      "manjaro": "sudo pacman -S --needed vulkan-intel lib32-vulkan-intel intel-media-driver",
      "opensuse": "sudo zypper install -y libvulkan_intel intel-media-driver"
    },
    "tips": [
      "Enable Resizable BAR (ReBAR) in BIOS for Intel Arc discrete GPUs to unlock full performance."
    ]
  },
  {
    "id": "wifi",
    "category": "Wi-Fi & Networking",
    "hardware": "Intel AX200/AX210, Realtek & Broadcom Wi-Fi",
    "summary": "Intel AX-series adapters work natively via `iwlwifi`. Realtek/Broadcom USB or laptop chips sometimes need non-free firmware or DKMS drivers.",
    "kernelNote": "Wi-Fi 6E / Wi-Fi 7 cards need Kernel 6.5+ and up-to-date `linux-firmware`.",
    "diagnosticCmd": "lspci -nnk | grep -iA3 net && nmcli device status",
    "commandsByDistro": {
      "ubuntu": "sudo apt update && sudo apt install -y linux-firmware",
      "popos": "sudo apt update && sudo apt install -y linux-firmware",
      "mint": "sudo apt update && sudo apt install -y linux-firmware",
      "debian": "sudo apt install -y firmware-iwlwifi firmware-realtek",
      "fedora": "sudo dnf install -y linux-firmware",
      "arch": "sudo pacman -S --needed linux-firmware networkmanager",
      "manjaro": "sudo pacman -S --needed linux-firmware networkmanager",
      "opensuse": "sudo zypper install -y kernel-firmware-iwlwifi kernel-firmware-realtek"
    },
    "tips": [
      "If Wi-Fi drops repeatedly on Intel cards, disable power saving in `/etc/NetworkManager/conf.d/default-wifi-powersave-on.conf` (set `wifi.powersave = 2`)."
    ]
  },
  {
    "id": "audio",
    "category": "Audio & Bluetooth",
    "hardware": "PipeWire Audio, ALSA & Bluetooth Headsets",
    "summary": "PipeWire is the modern Linux audio/video server replacing PulseAudio and JACK with ultra-low latency and superior Bluetooth AAC/LDAC codecs.",
    "kernelNote": "Kernel 6.1+ improves Sound Open Firmware (SOF) support on modern Intel/AMD laptops.",
    "diagnosticCmd": "pactl info | grep 'Server Name' && bluetoothctl show",
    "commandsByDistro": {
      "ubuntu": "sudo apt install -y pipewire pipewire-audio wireplumber bluez",
      "popos": "PipeWire is enabled by default in modern Pop!_OS.",
      "mint": "sudo apt install -y pipewire pipewire-pulse wireplumber",
      "debian": "sudo apt install -y pipewire-audio wireplumber bluez",
      "fedora": "PipeWire + WirePlumber are pre-installed and default on Fedora.",
      "arch": "sudo pacman -S --needed pipewire pipewire-pulse pipewire-alsa wireplumber bluez bluez-utils",
      "manjaro": "sudo pacman -S --needed manjaro-pipewire bluez bluez-utils",
      "opensuse": "sudo zypper install -y pipewire pipewire-pulseaudio wireplumber bluez"
    },
    "tips": [
      "Run `alsamixer` if speakers appear unmuted in desktop settings but produce no sound."
    ]
  },
  {
    "id": "printers",
    "category": "Printers & Peripherals",
    "hardware": "CUPS Network Printers & Scanners",
    "summary": "Most modern IPP Everywhere / AirPrint printers work driverlessly on Linux via CUPS; HP printers additionally use `hplip`.",
    "kernelNote": "Driverless IPP works across all kernels via `cups-browsed` and `sane-airscan`.",
    "diagnosticCmd": "lpstat -p && scanimage -L",
    "commandsByDistro": {
      "ubuntu": "sudo apt install -y cups hplip sane-airscan && sudo systemctl enable --now cups",
      "popos": "sudo apt install -y cups hplip system-config-printer",
      "mint": "sudo apt install -y cups hplip sane-airscan",
      "debian": "sudo apt install -y cups hplip sane-airscan",
      "fedora": "sudo dnf install -y cups hplip sane-airscan && sudo systemctl enable --now cups",
      "arch": "sudo pacman -S --needed cups hplip sane-airscan && sudo systemctl enable --now cups",
      "manjaro": "sudo pacman -S --needed cups hplip && sudo systemctl enable --now cups",
      "opensuse": "sudo zypper install -y cups hplip sane-backends && sudo systemctl enable --now cups"
    },
    "tips": [
      "Manage printers visually in any browser at http://localhost:631 once CUPS is running."
    ]
  }
];
const LEARNING_MODULES = [
  {
    "id": "filesystem",
    "title": "Linux Filesystem & Navigation",
    "level": "Beginner",
    "duration": "15 min",
    "summary": "Understand `/`, `/home`, `/etc`, `/var`, `/usr`, and master moving through directories without getting lost.",
    "lessons": [
      {
        "cmd": "pwd",
        "explain": "Print Working Directory \u2014 shows the exact folder path you are currently inside."
      },
      {
        "cmd": "ls -lah",
        "explain": "List all files (including hidden dotfiles) with human-readable sizes and permissions."
      },
      {
        "cmd": "cd ~/Documents",
        "explain": "Change directory using `~` as a shortcut to your home folder."
      },
      {
        "cmd": "mkdir -p projects/linux-app",
        "explain": "Create nested directories safely in a single command (`-p` creates missing parents)."
      },
      {
        "cmd": "cat /etc/os-release",
        "explain": "Inspect which Linux distribution and version you are running."
      }
    ],
    "quiz": {
      "question": "Which directory stores system-wide configuration files on Linux?",
      "options": [
        "/bin",
        "/etc",
        "/var",
        "/home"
      ],
      "answerIndex": 1
    }
  },
  {
    "id": "permissions",
    "title": "Users, Groups & File Permissions",
    "level": "Beginner",
    "duration": "20 min",
    "summary": "Demystify `rwx`, `chmod`, `chown`, and `sudo` so you fix permission errors safely.",
    "lessons": [
      {
        "cmd": "chmod +x deploy.sh",
        "explain": "Grants execute permission so you can run `./deploy.sh`."
      },
      {
        "cmd": "chmod 600 ~/.ssh/id_ed25519",
        "explain": "Owner read/write only (`rw-------`), mandatory for SSH private keys."
      },
      {
        "cmd": "sudo chown -R $USER:$USER ./workspace",
        "explain": "Recursively changes file owner and group back to your current user."
      },
      {
        "cmd": "id",
        "explain": "Shows your UID, GID, and all supplementary groups (like `sudo`, `wheel`, or `docker`)."
      }
    ],
    "quiz": {
      "question": "What numeric permission corresponds to `rwxr-xr-x` (owner full, group & others read+execute)?",
      "options": [
        "644",
        "755",
        "700",
        "777"
      ],
      "answerIndex": 1
    }
  },
  {
    "id": "packages",
    "title": "Package Management Across Distros",
    "level": "Beginner",
    "duration": "15 min",
    "summary": "Translate seamlessly between APT (Ubuntu/Debian/Mint), DNF (Fedora), Pacman (Arch/Manjaro), Zypper (openSUSE), and Flatpak.",
    "lessons": [
      {
        "cmd": "{upgradeCmd}",
        "explain": "Refresh package indexes and upgrade installed software on your selected distro."
      },
      {
        "cmd": "{searchCmd} neovim",
        "explain": "Search official repositories for a package before installing."
      },
      {
        "cmd": "flatpak update",
        "explain": "Update all sandboxed Flathub desktop applications in one command."
      }
    ],
    "quiz": {
      "question": "Which command upgrades all packages on Arch Linux and Manjaro?",
      "options": [
        "sudo apt upgrade",
        "sudo dnf update",
        "sudo pacman -Syu",
        "sudo zypper up"
      ],
      "answerIndex": 2
    }
  },
  {
    "id": "systemd",
    "title": "Systemd Services & Process Monitoring",
    "level": "Intermediate",
    "duration": "20 min",
    "summary": "Start, stop, enable, and debug background daemons and inspect live system resource usage.",
    "lessons": [
      {
        "cmd": "sudo systemctl enable --now docker",
        "explain": "Starts the service immediately AND enables it on boot."
      },
      {
        "cmd": "systemctl status NetworkManager",
        "explain": "Shows whether a service is active, its PID, and recent log lines."
      },
      {
        "cmd": "sudo journalctl -u ssh -n 50 --no-pager",
        "explain": "Read the latest 50 log entries for a specific service."
      },
      {
        "cmd": "ps aux | grep python",
        "explain": "Find running processes matching a keyword."
      }
    ],
    "quiz": {
      "question": "Which command shows live logs for a systemd unit in real time?",
      "options": [
        "journalctl -fu <service>",
        "systemctl logs <service>",
        "dmesg -a <service>",
        "cat /proc/logs"
      ],
      "answerIndex": 0
    }
  },
  {
    "id": "networking",
    "title": "Networking, Ports & SSH",
    "level": "Intermediate",
    "duration": "20 min",
    "summary": "Inspect local IPs, check open listening ports, test DNS, and connect securely over SSH.",
    "lessons": [
      {
        "cmd": "ip -br addr",
        "explain": "Clean compact summary of your network interfaces and IP addresses."
      },
      {
        "cmd": "sudo ss -tulpn",
        "explain": "Lists all active TCP/UDP listening ports and the programs owning them."
      },
      {
        "cmd": "ssh user@192.168.1.50",
        "explain": "Connect remotely to another Linux host over encrypted SSH."
      },
      {
        "cmd": "curl -I https://example.com",
        "explain": "Fetch HTTP response headers quickly from the terminal."
      }
    ],
    "quiz": {
      "question": "Which modern Linux command replaces `netstat` for inspecting open sockets and listening ports?",
      "options": [
        "ifconfig",
        "ss",
        "traceroute",
        "arp"
      ],
      "answerIndex": 1
    }
  },
  {
    "id": "bash",
    "title": "Bash Scripting Essentials",
    "level": "Intermediate",
    "duration": "25 min",
    "summary": "Automate repetitive tasks cleanly using shebangs, variables, conditionals, loops, and `set -euo pipefail`.",
    "lessons": [
      {
        "cmd": "#!/usr/bin/env bash\nset -euo pipefail",
        "explain": "Best-practice header that stops immediately on errors or unset variables."
      },
      {
        "cmd": "for f in *.log; do echo \"Checking $f\"; done",
        "explain": "Safely loop over files matching a pattern."
      },
      {
        "cmd": "grep -rn \"ERROR\" /var/log/",
        "explain": "Recursively search text files with line numbers."
      }
    ],
    "quiz": {
      "question": "What does `set -e` do in a Bash script?",
      "options": [
        "Echoes every command",
        "Exits immediately if any command returns non-zero",
        "Enables root mode",
        "Exports all variables"
      ],
      "answerIndex": 1
    }
  }
];
const POPULAR_COMMANDS = [
  {
    "title": "Full System Update",
    "description": "Refresh repositories and upgrade installed packages safely.",
    "byDistro": {
      "ubuntu": "sudo apt update && sudo apt upgrade -y",
      "debian": "sudo apt update && sudo apt upgrade -y",
      "mint": "sudo apt update && sudo apt upgrade -y",
      "popos": "sudo apt update && sudo apt full-upgrade -y",
      "fedora": "sudo dnf upgrade --refresh -y",
      "arch": "sudo pacman -Syu",
      "manjaro": "sudo pacman -Syu",
      "opensuse": "sudo zypper refresh && sudo zypper dup -y"
    }
  },
  {
    "title": "Check Listening Ports",
    "description": "List every open TCP/UDP port and owning PID.",
    "byDistro": {
      "all": "sudo ss -tulpn"
    }
  },
  {
    "title": "Check Disk Usage",
    "description": "Display filesystem disk space in human-readable units.",
    "byDistro": {
      "all": "df -h"
    }
  },
  {
    "title": "Inspect Failed Services",
    "description": "Show any systemd units that failed to start.",
    "byDistro": {
      "all": "systemctl --failed"
    }
  },
  {
    "title": "Find Large Files (>100MB)",
    "description": "Locate oversized files inside your home directory.",
    "byDistro": {
      "all": "find ~ -type f -size +100M -exec ls -lh {} + 2>/dev/null"
    }
  },
  {
    "title": "Live Memory & CPU Check",
    "description": "Inspect RAM/swap usage and top processes.",
    "byDistro": {
      "all": "free -h && ps aux --sort=-%mem | head -n 10"
    }
  }
];
const INITIAL_COMMUNITY_POSTS = [
  {
    "id": "post-1",
    "title": "Enable faster parallel downloads in Fedora DNF",
    "author": "alex_lin",
    "distro": "fedora",
    "category": "Performance",
    "votes": 48,
    "createdAt": "2026-12-10",
    "summary": "Speed up DNF metadata and package downloads dramatically by increasing `max_parallel_downloads`.",
    "command": "echo 'max_parallel_downloads=10' | sudo tee -a /etc/dnf/dnf.conf",
    "steps": [
      "Open `/etc/dnf/dnf.conf` or append `max_parallel_downloads=10`.",
      "Run `sudo dnf upgrade --refresh` to feel the speed boost immediately."
    ]
  },
  {
    "id": "post-2",
    "title": "Fix Steam controller permissions via udev rules",
    "author": "kuro_dev",
    "distro": "arch",
    "category": "Gaming",
    "votes": 37,
    "createdAt": "2026-12-11",
    "summary": "If DualSense or Xbox controllers aren't detected by Steam/Flatpak, install `steam-devices` or add udev rules.",
    "command": "sudo pacman -S --needed game-devices-udev && sudo udevadm control --reload-rules",
    "steps": [
      "Install `game-devices-udev` (Arch) or `steam-devices` (Ubuntu/Fedora).",
      "Unplug and replug your controller or reload udev rules."
    ]
  },
  {
    "id": "post-3",
    "title": "Clean old Snap revisions to recover several GB of disk space",
    "author": "maya_ubuntu",
    "distro": "ubuntu",
    "category": "Storage",
    "votes": 62,
    "createdAt": "2026-12-12",
    "summary": "Snap retains older disabled revisions by default; safely set retention to 2 and remove disabled versions.",
    "command": "sudo snap set system refresh.retain=2 && snap list --all | awk '/disabled/{print $1, $3}' | while read snapname revision; do sudo snap remove \"$snapname\" --revision=\"$revision\"; done",
    "steps": [
      "Set `refresh.retain=2` so Snap only keeps the current + 1 rollback revision.",
      "Remove older disabled revisions cleanly."
    ]
  },
  {
    "id": "post-4",
    "title": "Set up Btrfs Timeshift snapshots before every system upgrade",
    "author": "opensuse_pro",
    "distro": "mint",
    "category": "Reliability",
    "votes": 29,
    "createdAt": "2026-12-13",
    "summary": "Create an instant pre-upgrade snapshot so you can roll back in seconds if a driver update misbehaves.",
    "command": "sudo timeshift --create --comments \"Pre-upgrade snapshot\"",
    "steps": [
      "Run `timeshift --create` before major kernel or GPU driver upgrades.",
      "If anything fails, restore from the boot menu or live USB."
    ]
  }
];

const DISTRO_MAP = new Map(DISTROS.map((d) => [d.id, d]));
const PACKAGE_MAP = new Map(PACKAGES.map((p) => [p.id, p]));

const COMMUNITY_STORAGE_KEY = 'linux_buddy_community_posts_v1';
const BOOKMARK_STORAGE_KEY = 'linux_buddy_bookmarks_v1';
const PROGRESS_STORAGE_KEY = 'linux_buddy_learning_done';
const DISTRO_STORAGE_KEY = 'linux_buddy_distro';
const THEME_STORAGE_KEY = 'linux_buddy_theme_v2';

const PACKAGE_ALIASES = {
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

const DISTRO_KEYWORDS = [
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

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', path: '/', icon: '⌂' },
  { id: 'commands', label: 'Command Generator', path: '/commands', icon: '>_ ' },
  { id: 'packages', label: 'Package Finder', path: '/packages', icon: '◫' },
  { id: 'errors', label: 'Error Decoder', path: '/errors', icon: '⚠' },
  { id: 'drivers', label: 'Driver Matrix', path: '/drivers', icon: '⚙' },
  { id: 'learning', label: 'Learning Center', path: '/learning', icon: '▤' },
  { id: 'community', label: 'Community KB', path: '/community', icon: '◈' },
  { id: 'about', label: 'About', path: '/about', icon: '◉' },
];

const PATH_TO_MODULE = {
  '/': 'dashboard',
  '/dashboard': 'dashboard',
  '/commands': 'commands',
  '/packages': 'packages',
  '/errors': 'errors',
  '/drivers': 'drivers',
  '/learning': 'learning',
  '/community': 'community',
  '/about': 'about',
};

function escapeHtml(val) {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function lsGet(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function lsSet(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage errors
  }
}

/* ==================== TOAST SYSTEM (UNIQUE ANIMATIONS PER TYPE) ==================== */
let toastCounter = 0;
function showToast(kind, title, message = '') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  while (container.children.length >= 4) {
    container.firstElementChild.remove();
  }

  const id = `toast-${++toastCounter}`;
  const animMap = {
    error: 'animate-error-shake',
    success: 'animate-toast-success',
    warning: 'animate-toast-warning',
    info: 'animate-toast-info',
  };
  const iconMap = {
    success: '<span class="animate-check-pop" style="color:#4ade80;font-weight:800;">✓</span>',
    error: '<span style="color:#dc2626;font-weight:800;">✕</span>',
    warning: '<span style="color:#d97706;font-weight:800;">!</span>',
    info: '<span style="color:#16a34a;font-weight:800;">ℹ</span>',
  };

  const el = document.createElement('div');
  el.id = id;
  el.className = `toast ${kind} ${animMap[kind] || 'animate-toast-info'}`;
  el.setAttribute('role', kind === 'error' ? 'alert' : 'status');
  el.innerHTML = `
    <div style="display:flex;align-items:flex-start;gap:10px;">
      <div style="margin-top:1px;font-size:15px;">${iconMap[kind] || iconMap.info}</div>
      <div style="min-width:0;flex:1;">
        <p style="margin:0;font-size:12.5px;font-weight:800;">${escapeHtml(title)}</p>
        ${message ? `<p style="margin:3px 0 0;font-size:11.5px;opacity:0.85;">${escapeHtml(message)}</p>` : ''}
      </div>
      <button type="button" class="toast-close" style="background:none;border:0;color:inherit;opacity:0.7;cursor:pointer;font-weight:700;" aria-label="Dismiss notification">✕</button>
    </div>
    <div class="toast-timer"></div>
  `;

  const removeToast = () => {
    if (el.parentNode) el.parentNode.removeChild(el);
  };
  el.querySelector('.toast-close').addEventListener('click', removeToast);
  container.appendChild(el);
  window.setTimeout(removeToast, 3600);
}

/* ==================== TERMINAL BLOCK & DOWNLOAD HELPERS ==================== */
const TERM_REGISTRY = new Map();
let termSeq = 0;

function renderTerminalBlock(code, label = 'bash', downloadName = '') {
  const tid = `term-${++termSeq}`;
  TERM_REGISTRY.set(tid, { code, downloadName });
  return `
    <div class="term" data-term-id="${tid}">
      <div class="term-head">
        <span class="term-label">&gt;_ ${escapeHtml(label)}</span>
        <div class="term-actions">
          ${downloadName ? `<button type="button" class="term-btn" data-term-download="${tid}">↓ .sh</button>` : ''}
          <button type="button" class="term-btn term-btn-copy" data-term-copy="${tid}">Copy</button>
        </div>
      </div>
      <pre class="term-pre"><code>${escapeHtml(code)}</code></pre>
    </div>
  `;
}

function downloadBlob(filename, blob) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function downloadScriptFile(filename, content) {
  downloadBlob(filename, new Blob([content], { type: 'text/x-shellscript;charset=utf-8' }));
}

function copyText(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
  }
  fallbackCopy(text);
  return Promise.resolve();
}

function fallbackCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  document.execCommand('copy');
  document.body.removeChild(ta);
}

/* ==================== LINUX ENGINES (COMMANDS / PACKAGES / INSTALLERS / ERRORS) ==================== */
function detectDistroFromPrompt(prompt, fallbackDistro) {
  const lower = prompt.toLowerCase();
  for (const [kw, distroId] of DISTRO_KEYWORDS) {
    if (new RegExp(`\\b${escapeRegExp(kw)}\\b`).test(lower)) {
      return [distroId, true];
    }
  }
  return [DISTRO_MAP.has(fallbackDistro) ? fallbackDistro : 'ubuntu', false];
}

function formatInstallCommand(pm, pkgs) {
  const joined = pkgs.join(' ');
  if (pm === 'apt') return `sudo apt update && sudo apt install ${joined} -y`;
  if (pm === 'dnf') return `sudo dnf install ${joined} -y`;
  if (pm === 'pacman') return `sudo pacman -S --needed ${joined}`;
  if (pm === 'zypper') return `sudo zypper install -y ${joined}`;
  return `sudo apt install ${joined} -y`;
}

function extractRequestedPackages(prompt) {
  let cleaned = prompt
    .toLowerCase()
    .replace(/\b(?:on|in|for|using)\s+(?:ubuntu|fedora|debian|arch linux|arch|linux mint|mint|pop!?_?os|opensuse|manjaro)\b.*$/, '')
    .replace(/^[.\s!?]+|[.\s!?]+$/g, '')
    .replace(/^(?:please\s+)?(?:can you\s+)?(?:how to\s+)?(?:install|setup|set up|get|add|download)\s+/, '');

  const foundWithPos = [];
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

function generateCommand(rawInput, distroId) {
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
      const nativePkgs = [];
      const flatpakPkgs = [];
      const unverified = [];
      const notes = [];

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

      const cmds = [];
      if (nativePkgs.length) cmds.push(formatInstallCommand(pm, nativePkgs));
      if (flatpakPkgs.length) cmds.push(`flatpak install -y flathub ${flatpakPkgs.join(' ')}`);
      const command = cmds.join(' && ');

      const allFlatpaks = requested.map((r) => PACKAGE_ALIASES[r]?.flatpak).filter(Boolean);
      const alternatives = [];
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

      const breakdown = [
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
          'Open your terminal (Ctrl+Alt+T on most desktops).',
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
      risks: ['On rolling-release distros (Arch/Manjaro/openSUSE Tumbleweed), create a snapshot before major upgrades.'],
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
      explanation: `Controls or inspects the ${svc} systemd unit on ${distro.name}.`,
      breakdown: [
        { token: 'systemctl / journalctl', meaning: 'Systemd service manager and structured log viewer.' },
        { token: svc, meaning: 'Target service unit name.' },
      ],
      steps: ['Replace <service-name> if needed and inspect the output status.'],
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
        { token: 'ssh-copy-id', meaning: 'Appends your .pub key safely to remote ~/.ssh/authorized_keys.' },
      ],
      steps: ['Run ssh-keygen, press Enter for default path, and optionally set a passphrase.', 'Copy the public key to your server or Git host.'],
      riskLevel: 'low',
      risks: ['Protect your private key (~/.ssh/id_ed25519) and never share it.'],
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
      risks: ['Inspect untrusted archives first with tar -tzvf archive.tar.gz before extracting.'],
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
}

function splitPackageSources(selected, pm, sourceMode) {
  const nativePkgs = [];
  const flatpakPkgs = [];
  const snapPkgs = [];
  for (const app of selected) {
    const srcs = app.packages;
    if (sourceMode === 'flatpak') {
      if (srcs.flatpak) flatpakPkgs.push(srcs.flatpak);
      else if (srcs[pm]) nativePkgs.push(...srcs[pm].split(/\s+/));
    } else if (sourceMode === 'snap') {
      if (srcs.snap) snapPkgs.push(srcs.snap);
      else if (srcs[pm]) nativePkgs.push(...srcs[pm].split(/\s+/));
    } else {
      if (srcs[pm]) nativePkgs.push(...srcs[pm].split(/\s+/));
      else if (srcs.flatpak) flatpakPkgs.push(srcs.flatpak);
      else if (srcs.snap) snapPkgs.push(srcs.snap);
    }
  }
  return { nativePkgs, flatpakPkgs, snapPkgs };
}

function buildPackageScript(packageIds, distroId, sourceMode) {
  const distro = DISTRO_MAP.get(distroId) || DISTROS[0];
  const pm = distro.packageManager;
  const selected = packageIds.map((id) => PACKAGE_MAP.get(id)).filter(Boolean);
  if (selected.length === 0) throw new Error('Select at least one application.');

  const nativePkgs = [];
  const flatpakPkgs = [];
  const snapPkgs = [];
  const warnings = [];
  const instructions = [];

  for (const app of selected) {
    const srcs = app.packages;
    if (app.notes && app.notes[distro.id]) warnings.push(`${app.name}: ${app.notes[distro.id]}`);

    if (sourceMode === 'flatpak') {
      if (srcs.flatpak) flatpakPkgs.push(srcs.flatpak);
      else if (srcs[pm]) {
        nativePkgs.push(srcs[pm]);
        warnings.push(`${app.name} has no Flatpak ID in catalog; using native ${pm.toUpperCase()} (${srcs[pm]}).`);
      }
    } else if (sourceMode === 'snap') {
      if (srcs.snap) snapPkgs.push(srcs.snap);
      else if (srcs[pm]) {
        nativePkgs.push(srcs[pm]);
        warnings.push(`${app.name} has no official Snap; falling back to native ${pm.toUpperCase()}.`);
      }
    } else {
      if (srcs[pm]) nativePkgs.push(srcs[pm]);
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
    lines.push(
      `echo '==> Refreshing ${distro.name} package metadata...'`,
      distro.updateCmd,
      `echo '==> Installing native packages via ${pm.toUpperCase()}...'`,
      `${distro.installPrefix} ${nativePkgs.join(' ')}`,
      ''
    );
    instructions.push(`Installs ${nativePkgs.length} native package group(s) via ${distro.name}'s official ${pm.toUpperCase()} repositories.`);
  }
  if (flatpakPkgs.length) {
    lines.push(
      "echo '==> Ensuring Flathub remote is configured...'",
      distro.flatpakSetup,
      "echo '==> Installing verified Flathub applications...'",
      `flatpak install -y flathub ${flatpakPkgs.join(' ')}`,
      ''
    );
    instructions.push(`Configures Flathub (if needed) and installs ${flatpakPkgs.length} verified Flatpak app(s).`);
  }
  if (snapPkgs.length) {
    lines.push("echo '==> Installing Snap packages...'");
    for (const sp of snapPkgs) lines.push(`sudo snap install ${sp}`);
    lines.push('');
    instructions.push(`Installs ${snapPkgs.length} package(s) via Snapcraft.`);
  }
  lines.push("echo 'All selected applications are installed! One Linux. One Buddy.'");

  return {
    ok: true,
    distro,
    count: selected.length,
    script: lines.join('\n'),
    instructions,
    warnings,
  };
}

function buildGuiWizardRunScript(packageIds, distroId, sourceMode) {
  const selected = packageIds.map((id) => PACKAGE_MAP.get(id)).filter(Boolean);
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

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[i] = c >>> 0;
  }
  return table;
})();

function crc32(bytes) {
  let c = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function buildZipBytes(entries) {
  const enc = new TextEncoder();
  const localParts = [];
  const centralParts = [];
  let offset = 0;

  for (const entry of entries) {
    const nameBytes = enc.encode(entry.name);
    const crc = crc32(entry.data);
    const size = entry.data.length;

    const lfh = new Uint8Array(30 + nameBytes.length);
    const dv = new DataView(lfh.buffer);
    dv.setUint32(0, 0x04034b50, true);
    dv.setUint16(4, 20, true);
    dv.setUint16(8, 0, true);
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

  const out = new Uint8Array(offset + centralSize + eocd.length);
  let pos = 0;
  for (const part of [...localParts, ...centralParts, eocd]) {
    out.set(part, pos);
    pos += part.length;
  }
  return out;
}

function buildTar(files) {
  const enc = new TextEncoder();
  const blocks = [];
  for (const f of files) {
    const hdr = new Uint8Array(512);
    hdr.set(enc.encode(f.name).slice(0, 100), 0);
    hdr.set(enc.encode(f.mode.toString(8).padStart(7, '0') + '\0'), 100);
    hdr.set(enc.encode('0000000\0'), 108);
    hdr.set(enc.encode('0000000\0'), 116);
    hdr.set(enc.encode(f.data.length.toString(8).padStart(11, '0') + '\0'), 124);
    hdr.set(enc.encode(Math.floor(Date.now() / 1000).toString(8).padStart(11, '0') + '\0'), 136);
    hdr.fill(0x20, 148, 156);
    hdr[156] = 0x30;
    hdr.set(enc.encode('ustar\0'), 257);
    hdr.set(enc.encode('00'), 263);

    let sum = 0;
    for (let i = 0; i < 512; i++) sum += hdr[i];
    hdr.set(enc.encode(sum.toString(8).padStart(6, '0') + '\0 '), 148);
    blocks.push(hdr, f.data);
    const rem = f.data.length % 512;
    if (rem > 0) blocks.push(new Uint8Array(512 - rem));
  }
  blocks.push(new Uint8Array(1024));
  const out = new Uint8Array(blocks.reduce((s, b) => s + b.length, 0));
  let p = 0;
  for (const b of blocks) {
    out.set(b, p);
    p += b.length;
  }
  return out;
}

async function gzipBytes(raw) {
  if (typeof CompressionStream === 'undefined') {
    throw new Error('This browser does not support CompressionStream for .deb generation.');
  }
  const cs = new CompressionStream('gzip');
  const writer = cs.writable.getWriter();
  const copy = new Uint8Array(raw.byteLength);
  copy.set(raw);
  await writer.write(copy);
  await writer.close();
  return new Uint8Array(await new Response(cs.readable).arrayBuffer());
}

function arMember(name, data) {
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

async function buildDebBytes(packageIds, sourceMode) {
  const enc = new TextEncoder();
  const selected = packageIds.map((id) => PACKAGE_MAP.get(id)).filter(Boolean);
  const { nativePkgs, flatpakPkgs, snapPkgs } = splitPackageSources(selected, 'apt', sourceMode);
  const depends = nativePkgs.filter((p) => /^[a-z0-9][a-z0-9+.-]+$/.test(p));
  if (flatpakPkgs.length && !depends.includes('flatpak')) depends.push('flatpak');

  const appNames = selected.map((a) => a.name).join(', ');
  const controlText =
    'Package: linux-buddy-bundle\n' +
    'Version: 1.0.0\n' +
    'Section: metapackages\n' +
    'Priority: optional\n' +
    'Architecture: all\n' +
    'Maintainer: Linux Buddy <support@linuxbuddy.local>\n' +
    (depends.length ? `Depends: ${depends.join(', ')}\n` : '') +
    'Description: One-click application bundle generated by Linux Buddy\n' +
    ` Installs selected software: ${appNames}.\n`;

  const controlFiles = [{ name: './control', data: enc.encode(controlText), mode: 0o644 }];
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

async function downloadInstallerBundle(fmt, packageIds, distroId, sourceMode) {
  if (!packageIds.length) throw new Error('Select at least one application.');
  if (fmt === 'run') {
    downloadScriptFile('linux-buddy-setup.run', buildGuiWizardRunScript(packageIds, distroId, sourceMode));
    return;
  }
  if (fmt === 'deb') {
    const debBytes = await buildDebBytes(packageIds, sourceMode);
    downloadBlob('linux-buddy-bundle.deb', new Blob([debBytes], { type: 'application/vnd.debian.binary-package' }));
    return;
  }
  const enc = new TextEncoder();
  const wizard = buildGuiWizardRunScript(packageIds, distroId, sourceMode);
  const shRes = buildPackageScript(packageIds, distroId, sourceMode);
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
  downloadBlob(`linux-buddy-${distroId}-installer.zip`, new Blob([zipBytes], { type: 'application/zip' }));
}

function decodeError(errorText, distroId) {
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
  };
}

function loadCommunityPosts() {
  const saved = lsGet(COMMUNITY_STORAGE_KEY, null);
  return Array.isArray(saved) ? saved : INITIAL_COMMUNITY_POSTS.map((p) => ({ ...p }));
}

function globalSearchItems(rawQuery) {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return [];
  const results = [];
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
  return results.slice(0, 20);
}

/* ==================== APPLICATION STATE & ROUTER ==================== */
function resolveInitialRoute() {
  const isFile = window.location.protocol === 'file:';
  const rawPath = isFile
    ? (window.location.hash ? window.location.hash.replace(/^#/, '') : '/')
    : window.location.pathname;
  const clean = (rawPath || '/').replace(/\/+$/, '') || '/';
  // Handle direct index.html open seamlessly as dashboard
  if (clean.endsWith('/index.html')) return { module: 'dashboard', notFoundPath: null };
  const matched = PATH_TO_MODULE[clean];
  if (matched) return { module: matched, notFoundPath: null };
  return { module: 'dashboard', notFoundPath: rawPath };
}

const initialRoute = resolveInitialRoute();

const state = {
  activeModule: initialRoute.module,
  notFoundPath: initialRoute.notFoundPath,
  activeDistroId: lsGet(DISTRO_STORAGE_KEY, 'ubuntu') || 'ubuntu',
  darkMode: localStorage.getItem(THEME_STORAGE_KEY) === 'dark',
  communityPosts: loadCommunityPosts(),
  bookmarks: lsGet(BOOKMARK_STORAGE_KEY, []),
  learningDone: lsGet(PROGRESS_STORAGE_KEY, []),
  learningActiveId: LEARNING_MODULES[0]?.id || 'filesystem',
  learningSelectedOpt: null,

  // Command Generator state
  cmdPrompt: 'Install VLC, Git and Python on Fedora.',
  cmdResult: null,

  // Package Finder state
  lpfQuery: '',
  lpfCategory: 'All',
  lpfSourceMode: 'auto',
  lpfSelectedIds: ['vlc', 'git', 'python', 'vscode', 'gimp'],

  // Error Decoder state
  errText: 'E: Could not get lock /var/lib/dpkg/lock-frontend. It is held by process 4182 (unattended-upgr)',
  errResult: null,

  // Driver Matrix state
  drvCategory: 'All',
  drvQuery: '',

  // Community state
  commFilter: 'all',
  commComposerOpen: false,
};

if (!DISTRO_MAP.has(state.activeDistroId)) state.activeDistroId = 'ubuntu';
state.cmdResult = generateCommand(state.cmdPrompt, state.activeDistroId);
state.errResult = decodeError(state.errText, state.activeDistroId);

function getActiveDistro() {
  return DISTRO_MAP.get(state.activeDistroId) || DISTROS[0];
}

function applyTheme() {
  document.documentElement.classList.toggle('dark', state.darkMode);
  const btn = document.getElementById('theme-toggle-btn');
  if (btn) btn.textContent = state.darkMode ? '☀' : '☾';
  try {
    localStorage.setItem(THEME_STORAGE_KEY, state.darkMode ? 'dark' : 'light');
  } catch {
    // ignore
  }
}

function navigate(mod, options = {}) {
  const item = NAV_ITEMS.find((n) => n.id === mod);
  if (item) {
    if (window.location.protocol === 'file:') {
      window.location.hash = `#${item.path}`;
    } else if (window.location.pathname !== item.path) {
      window.history.pushState({}, '', item.path);
    }
  }
  state.notFoundPath = null;
  state.activeModule = mod;

  if (options.prompt) {
    state.cmdPrompt = options.prompt;
    state.cmdResult = generateCommand(state.cmdPrompt, state.activeDistroId);
  }
  if (options.errorText) {
    state.errText = options.errorText;
    state.errResult = decodeError(state.errText, state.activeDistroId);
  }

  closeMobileSidebar();
  hideSearchDropdown();

  const bar = document.getElementById('route-bar');
  if (bar) {
    bar.classList.remove('hidden');
    window.setTimeout(() => bar.classList.add('hidden'), 260);
  }

  renderNav();
  renderMain();
  window.scrollTo({ top: 0, behavior: 'smooth' });
  penguinReactToModule(mod);
}

function setActiveDistro(newId, silent = false) {
  if (!DISTRO_MAP.has(newId)) return;
  state.activeDistroId = newId;
  lsSet(DISTRO_STORAGE_KEY, newId);
  const globalSel = document.getElementById('global-distro-select');
  if (globalSel) globalSel.value = newId;
  const d = getActiveDistro();
  if (!silent) {
    showToast('info', `Switched to ${d.name}`, `Commands & packages adapted to ${d.packageManager.toUpperCase()}.`);
    penguinReactToDistro(newId);
  }
  renderMain();
}

/* ==================== RENDER SIDEBAR & CHROME ==================== */
function renderNav() {
  const nav = document.getElementById('sidebar-nav');
  if (!nav) return;
  nav.innerHTML = NAV_ITEMS.map((item) => {
    const isActive = !state.notFoundPath && state.activeModule === item.id;
    return `
      <button type="button" class="nav-item ${isActive ? 'active' : ''}" data-nav="${item.id}">
        <span class="nav-icon">${escapeHtml(item.icon)}</span>
        <span>${escapeHtml(item.label)}</span>
      </button>
    `;
  }).join('');
}

function renderDistroSelectOptions(selectedId) {
  return DISTROS.map(
    (d) => `<option value="${d.id}" ${d.id === selectedId ? 'selected' : ''}>${escapeHtml(d.name)} (${escapeHtml(d.packageManager.toUpperCase())})</option>`
  ).join('');
}

function openMobileSidebar() {
  document.getElementById('sidebar')?.classList.add('open');
  document.getElementById('mobile-overlay')?.classList.remove('hidden');
}

function closeMobileSidebar() {
  document.getElementById('sidebar')?.classList.remove('open');
  document.getElementById('mobile-overlay')?.classList.add('hidden');
}

function hideSearchDropdown() {
  document.getElementById('search-dropdown')?.classList.add('hidden');
}

/* ==================== MODULE RENDERERS ==================== */
function renderDashboard() {
  const d = getActiveDistro();
  const recentPackages = PACKAGES.filter((p) => p.recent).slice(0, 4);
  const trendingErrors = ERROR_TEMPLATES.slice(0, 4);
  const latestPosts = state.communityPosts.slice(0, 3);
  const tools = [
    { id: 'commands', icon: '>_', title: 'Command Generator', desc: 'Translate plain English into validated terminal commands.', tag: 'NLP + Rules' },
    { id: 'packages', icon: '◫', title: 'Package Finder (LPF)', desc: 'Multi-select verified apps & export one-click installers.', tag: `${PACKAGES.length} Apps` },
    { id: 'errors', icon: '⚠', title: 'Error Decoder', desc: 'Paste terminal errors to get root cause & step-by-step fixes.', tag: 'Diagnostics' },
    { id: 'drivers', icon: '⚙', title: 'Driver Matrix', desc: 'NVIDIA, AMD, Intel, Wi-Fi & PipeWire setup per distro.', tag: 'Hardware' },
    { id: 'learning', icon: '▤', title: 'Learning Center', desc: 'Beginner-to-pro interactive lessons, quizzes & cheat sheets.', tag: `${LEARNING_MODULES.length} Tracks` },
    { id: 'about', icon: '◉', title: 'About Project', desc: 'Learn about Linux Buddy, creator Gowtham TB, and contact details.', tag: 'Creator' },
  ];

  const shortcuts = [
    'Install VLC, Git and Python on Fedora.',
    'Check open listening ports',
    'Find large files taking up disk space',
    'Generate an Ed25519 SSH key',
  ];

  return `
    <div class="stack animate-fade-up">
      <section class="card hero-grid">
        <div>
          <div class="pill">✦ One Linux. One Buddy. • Pure Static Edition</div>
          <h1 class="h1 h1-hero">Your Centralized Linux Command, Package &amp; Troubleshooting Hub</h1>
          <p class="muted" style="margin-bottom:16px;">
            Tailored live for <strong>${escapeHtml(d.name)}</strong> (${escapeHtml(d.packageManager.toUpperCase())}). Generate safe commands from plain English, bundle verified installers, decode cryptic terminal errors, and configure hardware drivers.
          </p>
          <div class="btn-row">
            <button type="button" class="btn btn-black" data-nav="commands">&gt;_ Launch Command Generator</button>
            <button type="button" class="btn btn-green" data-nav="packages">◫ Build Installer</button>
            <button type="button" class="btn btn-outline" data-nav="errors">⚠ Decode an Error</button>
          </div>
        </div>

        <div class="card-subtle">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">
            <span class="small-muted" style="font-weight:700;text-transform:uppercase;">Active Environment</span>
            <span class="badge-dark">${escapeHtml(d.badge)}</span>
          </div>
          <select id="hero-distro-select" class="select" aria-label="Select Linux Distribution">
            ${renderDistroSelectOptions(d.id)}
          </select>
          <p class="small-muted" style="margin-top:10px;line-height:1.45;">${escapeHtml(d.tagline)}</p>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;border-top:1px solid var(--border);margin-top:12px;padding-top:10px;">
            <div>
              <span class="small-muted">Release</span>
              <p style="margin:2px 0 0;font-size:12.5px;font-weight:700;">${escapeHtml(d.releaseModel)}</p>
            </div>
            <div>
              <span class="small-muted">Skill Level</span>
              <p style="margin:2px 0 0;font-size:12.5px;font-weight:700;color:var(--green-text);">${escapeHtml(d.beginnerLevel)}</p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div style="margin-bottom:12px;">
          <h2 class="h2">Quick Access Toolkit</h2>
          <p class="small-muted">Every essential Linux workflow in one unified workspace</p>
        </div>
        <div class="grid-3">
          ${tools
            .map(
              (t) => `
            <button type="button" class="tool-card" data-nav="${t.id}">
              <div>
                <div style="display:flex;align-items:center;justify-content:space-between;">
                  <div class="tool-icon">${escapeHtml(t.icon)}</div>
                  <span class="badge-dark">${escapeHtml(t.tag)}</span>
                </div>
                <h3 class="h3" style="margin-top:14px;">${escapeHtml(t.title)}</h3>
                <p class="muted" style="font-size:13px;">${escapeHtml(t.desc)}</p>
              </div>
              <div style="margin-top:12px;font-size:12px;font-weight:700;color:var(--green-text);">Open module →</div>
            </button>
          `
            )
            .join('')}
        </div>
      </section>

      <section class="grid-2">
        <div class="card">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">
            <div>
              <h2 class="h2">Popular Commands for ${escapeHtml(d.name)}</h2>
              <p class="small-muted">Auto-adapted to ${escapeHtml(d.packageManager.toUpperCase())}</p>
            </div>
            <button type="button" class="btn btn-outline" style="padding:5px 10px;font-size:12px;" data-nav="commands">Custom →</button>
          </div>
          <div class="stack" style="gap:12px;">
            ${POPULAR_COMMANDS.slice(0, 4)
              .map((item) => {
                const cmd = item.byDistro[d.id] || item.byDistro.all || '';
                return `
                  <div>
                    <div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:5px;">
                      <span style="font-size:13px;font-weight:700;">${escapeHtml(item.title)}</span>
                      <span class="small-muted">${escapeHtml(item.description)}</span>
                    </div>
                    ${renderTerminalBlock(cmd, d.packageManager)}
                  </div>
                `;
              })
              .join('')}
          </div>
        </div>

        <div class="stack">
          <div class="card">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">
              <div>
                <h2 class="h2">Recently Added Software</h2>
                <p class="small-muted">Verified packages ready for one-click installer bundling</p>
              </div>
              <button type="button" class="btn btn-outline" style="padding:5px 10px;font-size:12px;" data-nav="packages">Browse all →</button>
            </div>
            <div class="grid-2" style="grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:10px;">
              ${recentPackages
                .map(
                  (pkg) => `
                <button type="button" class="card-subtle" style="text-align:left;cursor:pointer;" data-nav="packages">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                    <strong style="font-size:13.5px;">${escapeHtml(pkg.name)}</strong>
                    <span class="pill" style="font-size:10px;padding:2px 7px;">${escapeHtml(pkg.category.split(' ')[0])}</span>
                  </div>
                  <p class="small-muted" style="margin-top:6px;">${escapeHtml(pkg.description.slice(0, 82))}...</p>
                </button>
              `
                )
                .join('')}
            </div>
          </div>

          <div class="card">
            <h2 class="h2">Instant Command Shortcuts</h2>
            <p class="small-muted" style="margin-bottom:10px;">Click any English instruction to generate it immediately</p>
            <div class="btn-row">
              ${shortcuts
                .map(
                  (s) =>
                    `<button type="button" class="btn btn-outline" style="font-size:12px;padding:7px 11px;" data-quick-prompt="${escapeHtml(s)}">“${escapeHtml(s)}”</button>`
                )
                .join('')}
            </div>
          </div>
        </div>
      </section>

      <section class="grid-3">
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
            <h2 class="h2" style="font-size:16px;">Trending Fixes</h2>
            <button type="button" class="chip-btn" data-nav="errors">Decoder →</button>
          </div>
          <div class="stack" style="gap:10px;">
            ${trendingErrors
              .map(
                (err) => `
              <button type="button" class="card-subtle" style="text-align:left;cursor:pointer;padding:11px;" data-quick-error="${escapeHtml(err.sampleInput)}">
                <div style="display:flex;justify-content:space-between;gap:8px;">
                  <strong style="font-size:13px;">${escapeHtml(err.title)}</strong>
                  <span class="badge-dark" style="font-size:10px;">${escapeHtml(err.severity)}</span>
                </div>
                <p class="small-muted mono" style="margin-top:4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escapeHtml(err.sampleInput)}</p>
              </button>
            `
              )
              .join('')}
          </div>
        </div>

        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
            <h2 class="h2" style="font-size:16px;">Latest Community Posts</h2>
            <button type="button" class="chip-btn" data-nav="community">View all →</button>
          </div>
          <div class="stack" style="gap:10px;">
            ${latestPosts
              .map(
                (post) => `
              <button type="button" class="card-subtle" style="text-align:left;cursor:pointer;padding:11px;" data-nav="community">
                <div style="display:flex;justify-content:space-between;gap:8px;">
                  <strong style="font-size:13px;">${escapeHtml(post.title)}</strong>
                  <span class="pill" style="font-size:11px;">▲ ${post.votes}</span>
                </div>
                <p class="small-muted" style="margin-top:4px;">by @${escapeHtml(post.author)} • ${escapeHtml(post.category)}</p>
              </button>
            `
              )
              .join('')}
          </div>
        </div>

        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
            <h2 class="h2" style="font-size:16px;">Learning Resources</h2>
            <button type="button" class="chip-btn" data-nav="learning">Start →</button>
          </div>
          <div class="stack" style="gap:10px;">
            ${LEARNING_MODULES.slice(0, 4)
              .map(
                (mod) => `
              <button type="button" class="card-subtle" style="text-align:left;cursor:pointer;padding:11px;" data-nav="learning">
                <div style="display:flex;justify-content:space-between;gap:8px;">
                  <strong style="font-size:13px;">${escapeHtml(mod.title)}</strong>
                  <span style="font-size:11px;font-weight:700;color:var(--green-text);">${escapeHtml(mod.duration)}</span>
                </div>
                <p class="small-muted" style="margin-top:4px;">${escapeHtml(mod.level)}</p>
              </button>
            `
              )
              .join('')}
          </div>
        </div>
      </section>
    </div>
  `;
}

function renderCommandResultHtml(res, promptText) {
  if (!res) return '';
  const shScript = ['#!/usr/bin/env bash', 'set -euo pipefail', '', `# Linux Buddy — ${res.intent} (${res.distro.name})`, `# Prompt: ${promptText}`, '', res.command, ''].join('\n');
  const riskBoxClass = res.riskLevel === 'high' ? 'alert-danger' : res.riskLevel === 'medium' ? 'alert-warn' : 'alert-green';
  return `
    <div class="stack">
      <div class="card">
        <div class="btn-row" style="justify-content:space-between;margin-bottom:14px;">
          <div class="btn-row" style="gap:8px;">
            <span class="badge-dark">${escapeHtml(res.distro.name)} (${escapeHtml(res.distro.packageManager.toUpperCase())})</span>
            <span class="pill">${escapeHtml(res.intent)}</span>
            ${res.validated ? '<span class="badge-green">✓ Rule-Validated</span>' : ''}
          </div>
          <button type="button" class="btn btn-outline" id="cmd-download-sh" data-sh="${escapeHtml(shScript)}" data-fname="linux-buddy-${res.distro.id}.sh">
            ↓ Download .sh Script
          </button>
        </div>
        ${renderTerminalBlock(res.command, `${res.distro.name} • ${res.distro.packageManager}`, `linux-buddy-${res.distro.id}.sh`)}
        <p class="muted" style="margin-top:14px;">${escapeHtml(res.explanation)}</p>
        <div class="card-subtle" style="margin-top:14px;">
          <span class="small-muted" style="font-weight:700;text-transform:uppercase;">Command Syntax</span>
          <p class="mono" style="margin:6px 0 0;font-size:12.5px;word-break:break-all;">${escapeHtml(res.syntax)}</p>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <h2 class="h2">Command Breakdown</h2>
          <div class="stack" style="gap:8px;margin-top:10px;">
            ${res.breakdown
              .map(
                (b) => `
              <div class="card-subtle" style="display:flex;gap:10px;align-items:flex-start;padding:10px 12px;">
                <code class="badge-dark">${escapeHtml(b.token)}</code>
                <span class="muted">${escapeHtml(b.meaning)}</span>
              </div>
            `
              )
              .join('')}
          </div>
          <h3 class="h3" style="margin-top:18px;">Step-by-Step Instructions</h3>
          <ol style="margin:10px 0 0;padding-left:18px;display:flex;flex-direction:column;gap:8px;">
            ${res.steps.map((s) => `<li class="muted">${escapeHtml(s)}</li>`).join('')}
          </ol>
        </div>

        <div class="stack">
          <div class="${riskBoxClass}">
            <strong style="display:block;margin-bottom:6px;">Safety &amp; Risk Assessment (${escapeHtml(res.riskLevel.toUpperCase())})</strong>
            <ul style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:6px;">
              ${res.risks.map((r) => `<li>${escapeHtml(r)}</li>`).join('')}
            </ul>
          </div>

          ${
            res.alternatives.length
              ? `
            <div class="card">
              <h2 class="h2">Alternative Approaches</h2>
              <div class="stack" style="gap:12px;margin-top:10px;">
                ${res.alternatives
                  .map(
                    (alt) => `
                  <div>
                    <p class="small-muted" style="margin-bottom:5px;font-weight:600;">${escapeHtml(alt.label)}</p>
                    ${renderTerminalBlock(alt.command, 'alternative')}
                  </div>
                `
                  )
                  .join('')}
              </div>
            </div>
          `
              : ''
          }
        </div>
      </div>
    </div>
  `;
}

function renderCommandsPage() {
  const examples = [
    'Install VLC, Git and Python on Fedora.',
    'Install ffmpeg, jq and tmux on Ubuntu',
    'Update and upgrade all system packages',
    'Check open listening ports on port 8000',
  ];
  return `
    <div class="stack animate-fade-up">
      <div class="card">
        <div class="pill">✦ Natural-Language Terminal Translator</div>
        <h1 class="h1">Linux Command Generator</h1>
        <p class="muted">Describe your task in plain English. Validated syntax across APT, DNF, Pacman, Zypper, and Flathub.</p>

        <form id="cmd-form" style="margin-top:16px;">
          <div style="display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));">
            <div>
              <label for="cmd-prompt-input" class="small-muted" style="display:block;font-weight:700;text-transform:uppercase;margin-bottom:6px;">What do you want to do?</label>
              <input id="cmd-prompt-input" class="input" type="text" value="${escapeHtml(state.cmdPrompt)}" placeholder="e.g., Install VLC, Git and Python on Fedora." />
            </div>
            <div>
              <label for="cmd-distro-select" class="small-muted" style="display:block;font-weight:700;text-transform:uppercase;margin-bottom:6px;">Target Distribution</label>
              <select id="cmd-distro-select" class="select">${renderDistroSelectOptions(state.activeDistroId)}</select>
            </div>
          </div>
          <div class="btn-row" style="justify-content:space-between;margin-top:14px;">
            <div class="btn-row" style="gap:6px;">
              <span class="small-muted" style="font-weight:700;">Examples:</span>
              ${examples.map((ex) => `<button type="button" class="chip-btn" data-cmd-example="${escapeHtml(ex)}">${escapeHtml(ex)}</button>`).join('')}
            </div>
            <button type="submit" class="btn btn-black">&gt;_ Generate Command</button>
          </div>
        </form>
        <div id="cmd-error-box" class="alert-danger hidden" style="margin-top:12px;"></div>
      </div>

      <div id="cmd-output">${renderCommandResultHtml(state.cmdResult, state.cmdPrompt)}</div>
    </div>
  `;
}

function getFilteredPackages() {
  const q = state.lpfQuery.trim().toLowerCase();
  return PACKAGES.filter((pkg) => {
    const matchCat = state.lpfCategory === 'All' || pkg.category === state.lpfCategory;
    const matchQ =
      !q ||
      pkg.name.toLowerCase().includes(q) ||
      pkg.id.toLowerCase().includes(q) ||
      pkg.description.toLowerCase().includes(q) ||
      pkg.category.toLowerCase().includes(q);
    return matchCat && matchQ;
  });
}

function renderPackageGridHtml() {
  const d = getActiveDistro();
  const pm = d.packageManager;
  const filtered = getFilteredPackages();
  return filtered
    .map((pkg) => {
      const sel = state.lpfSelectedIds.includes(pkg.id);
      const sources = [pkg.packages[pm] ? pm.toUpperCase() : null, pkg.packages.flatpak ? 'Flatpak' : null, pkg.packages.snap ? 'Snap' : null].filter(Boolean);
      return `
        <div class="pkg-card ${sel ? 'selected' : ''}" data-pkg-toggle="${pkg.id}">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
              <div>
                <span style="font-size:11px;font-weight:700;text-transform:uppercase;color:var(--green-text);">${escapeHtml(pkg.category)}</span>
                <h3 class="h3" style="margin-top:2px;">${escapeHtml(pkg.name)}</h3>
              </div>
              <span class="check-box">${sel ? '✓' : ''}</span>
            </div>
            <p class="small-muted" style="margin-top:6px;line-height:1.45;">${escapeHtml(pkg.description)}</p>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:12px;padding-top:10px;border-top:1px solid var(--border);">
            <div class="btn-row" style="gap:4px;">
              ${sources.map((s) => `<span class="badge-dark" style="font-size:10px;">${escapeHtml(s)}</span>`).join('')}
            </div>
            <a href="${escapeHtml(pkg.website)}" target="_blank" rel="noreferrer" data-stop-prop="1" style="font-size:11.5px;font-weight:700;color:var(--green-text);text-decoration:none;">Official ↗</a>
          </div>
        </div>
      `;
    })
    .join('');
}

function renderPackageBuilderPanelHtml() {
  const d = getActiveDistro();
  if (state.lpfSelectedIds.length === 0) {
    return `
      <div class="card">
        <h2 class="h2">Combined Installer (0)</h2>
        <div class="card-subtle" style="text-align:center;border-style:dashed;margin-top:12px;padding:26px;">
          <p class="muted">Select applications or a Starter Bundle on the left to generate a verified installation script for <strong>${escapeHtml(d.name)}</strong>.</p>
        </div>
      </div>
    `;
  }
  const res = buildPackageScript(state.lpfSelectedIds, d.id, state.lpfSourceMode);
  return `
    <div class="card">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:12px;">
        <h2 class="h2" style="margin:0;">Combined Installer (${state.lpfSelectedIds.length})</h2>
        <button type="button" id="lpf-clear-btn" class="chip-btn" style="color:var(--danger);">Clear All</button>
      </div>
      <div class="btn-row" style="gap:6px;margin-bottom:14px;">
        ${state.lpfSelectedIds
          .map((id) => {
            const p = PACKAGE_MAP.get(id);
            return p ? `<button type="button" class="badge-dark" style="border:0;cursor:pointer;padding:5px 10px;" data-pkg-toggle="${id}">${escapeHtml(p.name)} ×</button>` : '';
          })
          .join('')}
      </div>
      ${renderTerminalBlock(res.script, `${d.name} setup script`, `linux-buddy-${d.id}-apps.sh`)}

      <div class="alert-green" style="margin-top:14px;">
        <strong style="display:block;font-size:12px;text-transform:uppercase;margin-bottom:6px;">One-Click Linux Installers (GUI Wizard)</strong>
        <p class="small-muted" style="margin-bottom:10px;">Linux equivalents to <span class="mono">.exe/.msi</span> that prompt for your password and install everything automatically:</p>
        <div class="stack" style="gap:8px;">
          <button type="button" class="btn btn-black" data-installer="run">↓ Download GUI Setup Wizard (.run — All 8 Distros)</button>
          <div class="grid-2" style="grid-template-columns:1fr 1fr;gap:8px;">
            <button type="button" class="btn btn-green" data-installer="zip">All-in-One Bundle (.zip)</button>
            <button type="button" class="btn btn-outline" data-installer="deb">Native .deb (Ubuntu/Mint)</button>
          </div>
          <button type="button" class="btn btn-outline" id="lpf-download-sh-btn">↓ Download Terminal Script (.sh)</button>
        </div>
      </div>

      ${
        res.instructions.length
          ? `
        <div class="card-subtle" style="margin-top:12px;">
          <strong style="font-size:11.5px;text-transform:uppercase;">How to Run</strong>
          <ol style="margin:8px 0 0;padding-left:18px;font-size:12px;line-height:1.5;">
            ${res.instructions.map((ins) => `<li>${escapeHtml(ins)}</li>`).join('')}
            <li>Make executable: <code class="mono">chmod +x linux-buddy-${d.id}-apps.sh &amp;&amp; ./linux-buddy-${d.id}-apps.sh</code></li>
          </ol>
        </div>
      `
          : ''
      }
      ${
        res.warnings.length
          ? `
        <div class="alert-warn" style="margin-top:12px;font-size:12px;">
          <strong>Distro Notes:</strong>
          <ul style="margin:6px 0 0;padding-left:18px;">
            ${res.warnings.map((w) => `<li>${escapeHtml(w)}</li>`).join('')}
          </ul>
        </div>
      `
          : ''
      }
    </div>
  `;
}

function renderPackagesPage() {
  const categories = ['All', ...Array.from(new Set(PACKAGES.map((p) => p.category)))];
  const filtered = getFilteredPackages();
  return `
    <div class="stack animate-fade-up">
      <div class="card">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:14px;">
          <div>
            <div class="pill">✓ ${PACKAGES.length} Verified Official Repositories &amp; Flathub IDs</div>
            <h1 class="h1">Linux Package Finder (LPF)</h1>
            <p class="muted">Select multiple applications or starter bundles to generate a verified, distribution-specific installer.</p>
          </div>
          <div class="btn-row">
            <select id="lpf-distro-select" class="select" style="width:auto;" aria-label="Target Linux Distribution">
              ${renderDistroSelectOptions(state.activeDistroId)}
            </select>
            <div class="btn-row" style="gap:4px;">
              ${[
                { id: 'auto', label: 'Official Native' },
                { id: 'flatpak', label: 'Prefer Flatpak' },
                { id: 'snap', label: 'Prefer Snap' },
              ]
                .map(
                  (m) =>
                    `<button type="button" class="chip-btn ${state.lpfSourceMode === m.id ? 'active' : ''}" data-source-mode="${m.id}">${m.label}</button>`
                )
                .join('')}
            </div>
          </div>
        </div>

        <div style="border-top:1px solid var(--border);margin-top:14px;padding-top:12px;">
          <p class="small-muted" style="font-weight:700;text-transform:uppercase;margin-bottom:8px;">Quick Starter Bundles (One-Click Add)</p>
          <div class="btn-row" style="gap:8px;">
            ${PACKAGE_BUNDLES.map(
              (b) =>
                `<button type="button" class="btn btn-outline" style="font-size:12px;padding:7px 12px;" data-bundle-id="${b.id}" title="${escapeHtml(b.description)}">✦ ${escapeHtml(b.name)} (+${b.packageIds.length})</button>`
            ).join('')}
          </div>
        </div>

        <div style="margin-top:14px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">
          <input id="lpf-search-input" class="input" style="max-width:440px;" type="text" value="${escapeHtml(state.lpfQuery)}" placeholder="Search VLC, Git, VS Code, Docker, OBS..." />
          <div class="btn-row">
            <span id="lpf-count-label" class="small-muted">Showing ${filtered.length} of ${PACKAGES.length} apps</span>
            <button type="button" id="lpf-select-visible-btn" class="chip-btn">Select Visible</button>
          </div>
        </div>

        <div class="btn-row" style="gap:6px;margin-top:12px;">
          ${categories.map((c) => `<button type="button" class="chip-btn ${state.lpfCategory === c ? 'active' : ''}" data-lpf-cat="${escapeHtml(c)}">${escapeHtml(c)}</button>`).join('')}
        </div>
      </div>

      <div class="lpf-split">
        <div id="lpf-grid" class="grid-2" style="gap:14px;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));">
          ${renderPackageGridHtml()}
        </div>
        <div id="lpf-builder-panel" class="lpf-sticky">
          ${renderPackageBuilderPanelHtml()}
        </div>
      </div>
    </div>
  `;
}

function renderErrorOutputHtml(decoded) {
  if (!decoded) return '';
  return `
    <div class="lpf-split">
      <div class="card">
        <div class="btn-row" style="gap:8px;margin-bottom:10px;">
          <span class="badge-dark">${escapeHtml(decoded.category)}</span>
          <span class="${decoded.severity === 'high' ? 'alert-danger' : 'pill'}" style="padding:3px 9px;font-size:11px;">${escapeHtml(decoded.severity.toUpperCase())} SEVERITY</span>
          ${decoded.matched ? '<span class="badge-green">✓ Signature Matched</span>' : ''}
        </div>
        <h2 class="h2">${escapeHtml(decoded.title)}</h2>
        <p class="muted" style="margin-bottom:16px;">${escapeHtml(decoded.summary)}</p>
        <p class="small-muted" style="font-weight:700;text-transform:uppercase;margin-bottom:10px;">Step-by-Step Resolution (${escapeHtml(decoded.distro.name)})</p>
        <div class="stack" style="gap:12px;">
          ${decoded.steps
            .map(
              (st, idx) => `
            <div class="card-subtle">
              <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;">
                <span class="badge-green">${idx + 1}</span>
                <strong>${escapeHtml(st.title)}</strong>
              </div>
              ${renderTerminalBlock(st.command, `step ${idx + 1}`)}
              <p class="small-muted" style="margin-top:8px;">${escapeHtml(st.note)}</p>
            </div>
          `
            )
            .join('')}
        </div>
      </div>

      <div class="stack">
        <div class="card">
          <h3 class="h3">Common Root Causes</h3>
          <ul style="margin:10px 0 0;padding-left:18px;display:flex;flex-direction:column;gap:8px;">
            ${decoded.causes.map((c) => `<li class="muted">${escapeHtml(c)}</li>`).join('')}
          </ul>
        </div>
        <div class="alert-green">
          <strong style="display:block;margin-bottom:6px;">Safety Caution</strong>
          <p class="muted">${escapeHtml(decoded.risk)}</p>
        </div>
      </div>
    </div>
  `;
}

function renderErrorsPage() {
  return `
    <div class="stack animate-fade-up">
      <div class="card">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">
          <div>
            <div class="pill">⚠ Terminal Log &amp; Error Diagnostics</div>
            <h1 class="h1">Linux Error Decoder</h1>
            <p class="muted">Paste any terminal error message to understand why it happened and get safe, distro-specific fixes.</p>
          </div>
          <select id="err-distro-select" class="select" style="width:auto;" aria-label="Select Distribution">${renderDistroSelectOptions(state.activeDistroId)}</select>
        </div>
        <form id="err-form" style="margin-top:16px;">
          <label for="err-textarea" class="small-muted" style="display:block;font-weight:700;text-transform:uppercase;margin-bottom:6px;">Terminal Error Output</label>
          <textarea id="err-textarea" class="textarea mono" rows="4" placeholder="Paste error log here...">${escapeHtml(state.errText)}</textarea>
          <div class="btn-row" style="justify-content:space-between;margin-top:12px;">
            <div class="btn-row" style="gap:6px;">
              ${ERROR_TEMPLATES.slice(0, 5)
                .map((t) => `<button type="button" class="chip-btn" data-err-sample="${escapeHtml(t.sampleInput)}">${escapeHtml(t.title)}</button>`)
                .join('')}
            </div>
            <button type="submit" class="btn btn-black">⚠ Decode Error</button>
          </div>
        </form>
        <div id="err-error-box" class="alert-danger hidden" style="margin-top:12px;"></div>
      </div>
      <div id="err-output">${renderErrorOutputHtml(state.errResult)}</div>
    </div>
  `;
}

function renderDriverGridHtml() {
  const d = getActiveDistro();
  const q = state.drvQuery.trim().toLowerCase();
  const filtered = DRIVERS.filter((drv) => {
    const catOk = state.drvCategory === 'All' || drv.category === state.drvCategory;
    const qOk = !q || drv.hardware.toLowerCase().includes(q) || drv.summary.toLowerCase().includes(q);
    return catOk && qOk;
  });

  return filtered
    .map((drv) => {
      const cmd = drv.commandsByDistro[d.id] || 'Check official distribution documentation.';
      return `
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
            <span class="pill">${escapeHtml(drv.category)}</span>
            <span class="badge-dark">${escapeHtml(d.name)}</span>
          </div>
          <h2 class="h2">${escapeHtml(drv.hardware)}</h2>
          <p class="muted" style="margin-bottom:10px;">${escapeHtml(drv.summary)}</p>
          <div class="card-subtle" style="margin-bottom:12px;font-size:12.5px;">
            <strong>Kernel Guidance:</strong> ${escapeHtml(drv.kernelNote)}
          </div>
          <p class="small-muted" style="font-weight:700;text-transform:uppercase;margin-bottom:5px;">Recommended Setup (${escapeHtml(d.name)})</p>
          ${renderTerminalBlock(cmd, `${d.name} driver setup`)}
          <p class="small-muted" style="font-weight:700;text-transform:uppercase;margin:12px 0 5px;">Hardware Diagnostic Command</p>
          ${renderTerminalBlock(drv.diagnosticCmd, 'detect hardware')}
          ${
            drv.tips.length
              ? `<div class="alert-green" style="margin-top:12px;"><ul style="margin:0;padding-left:18px;font-size:12px;">${drv.tips.map((t) => `<li>${escapeHtml(t)}</li>`).join('')}</ul></div>`
              : ''
          }
        </div>
      `;
    })
    .join('');
}

function renderDriversPage() {
  const d = getActiveDistro();
  const cats = ['All', ...Array.from(new Set(DRIVERS.map((x) => x.category)))];
  return `
    <div class="stack animate-fade-up">
      <div class="card">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">
          <div>
            <div class="pill">⚙ Hardware &amp; Kernel Driver Matrix</div>
            <h1 class="h1">Hardware &amp; Driver Compatibility</h1>
            <p class="muted">Verified GPU, Wi-Fi, Audio, and Printer driver setups tailored for ${escapeHtml(d.name)}.</p>
          </div>
          <select id="drv-distro-select" class="select" style="width:auto;" aria-label="Target Distribution">${renderDistroSelectOptions(d.id)}</select>
        </div>
        <div style="margin-top:14px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">
          <input id="drv-search-input" class="input" style="max-width:420px;" type="text" value="${escapeHtml(state.drvQuery)}" placeholder="Filter NVIDIA, AMD, Intel, Wi-Fi, PipeWire..." />
          <div class="btn-row" style="gap:6px;">
            ${cats.map((c) => `<button type="button" class="chip-btn ${state.drvCategory === c ? 'active' : ''}" data-drv-cat="${escapeHtml(c)}">${escapeHtml(c)}</button>`).join('')}
          </div>
        </div>
      </div>
      <div id="drv-grid" class="grid-2">${renderDriverGridHtml()}</div>
    </div>
  `;
}

function renderLearningPage() {
  const d = getActiveDistro();
  const current = LEARNING_MODULES.find((m) => m.id === state.learningActiveId) || LEARNING_MODULES[0];
  const pct = LEARNING_MODULES.length ? Math.round((state.learningDone.length / LEARNING_MODULES.length) * 100) : 0;

  return `
    <div class="stack animate-fade-up">
      <div class="card" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:16px;">
        <div>
          <div class="pill">▤ Centralized Linux Learning Platform</div>
          <h1 class="h1">Linux Learning Center</h1>
          <p class="muted">Hands-on terminal cheat sheets and quick knowledge checks adapted to ${escapeHtml(d.name)}.</p>
        </div>
        <div class="card-subtle" style="min-width:230px;">
          <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;">
            <span>Track Progress</span>
            <span style="color:var(--green-text);">${state.learningDone.length}/${LEARNING_MODULES.length} (${pct}%)</span>
          </div>
          <div style="height:8px;border-radius:999px;background:var(--bg-muted);margin-top:8px;overflow:hidden;">
            <div style="height:100%;width:${pct}%;background:var(--green);border-radius:999px;transition:width 0.3s ease;"></div>
          </div>
        </div>
      </div>

      <div style="display:grid;gap:18px;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));align-items:start;">
        <div class="stack" style="gap:8px;">
          ${LEARNING_MODULES.map((m) => {
            const active = m.id === current.id;
            const done = state.learningDone.includes(m.id);
            return `
              <button type="button" class="card" style="text-align:left;padding:14px;cursor:pointer;${active ? 'background:var(--black);color:#fff;border-color:var(--green);' : ''}" data-learn-mod="${m.id}">
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <span style="font-size:11px;font-weight:700;text-transform:uppercase;color:${active ? '#4ade80' : 'var(--green-text)'};">${escapeHtml(m.level)}</span>
                  ${done ? '<span style="color:#4ade80;font-weight:800;">✓</span>' : ''}
                </div>
                <strong style="display:block;margin-top:4px;font-size:14px;">${escapeHtml(m.title)}</strong>
                <span style="font-size:11.5px;opacity:0.75;">⏱ ${escapeHtml(m.duration)}</span>
              </button>
            `;
          }).join('')}
        </div>

        <div class="stack" style="grid-column:span 2 / span 2;">
          <div class="card">
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;">
              <h2 class="h2">${escapeHtml(current.title)}</h2>
              <span class="pill">${escapeHtml(current.level)} • ${escapeHtml(current.duration)}</span>
            </div>
            <p class="muted" style="margin-bottom:16px;">${escapeHtml(current.summary)}</p>
            <div class="stack" style="gap:12px;">
              ${current.lessons
                .map((l, i) => {
                  const cmd = l.cmd.replace('{upgradeCmd}', d.upgradeCmd).replace('{searchCmd}', d.searchCmd);
                  return `
                    <div class="card-subtle">
                      ${renderTerminalBlock(cmd, `example ${i + 1}`)}
                      <p class="muted" style="margin-top:8px;">${escapeHtml(l.explain)}</p>
                    </div>
                  `;
                })
                .join('')}
            </div>
          </div>

          <div class="card">
            <h3 class="h3">Quick Knowledge Check</h3>
            <p class="muted" style="margin-bottom:12px;">${escapeHtml(current.quiz.question)}</p>
            <div class="grid-2" style="gap:10px;">
              ${current.quiz.options
                .map((opt, idx) => {
                  let cls = 'quiz-opt';
                  if (state.learningSelectedOpt !== null) {
                    if (idx === current.quiz.answerIndex) cls += ' correct';
                    else if (idx === state.learningSelectedOpt) cls += ' wrong';
                  }
                  return `<button type="button" class="${cls}" data-quiz-opt="${idx}">${escapeHtml(opt)}</button>`;
                })
                .join('')}
            </div>
            ${
              state.learningSelectedOpt !== null
                ? `<p style="margin:10px 0 0;font-size:12.5px;font-weight:700;color:var(--green-text);">${
                    state.learningSelectedOpt === current.quiz.answerIndex
                      ? 'Correct! Module marked complete.'
                      : 'Not quite — try the highlighted green answer to lock in this concept!'
                  }</p>`
                : ''
            }
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderCommunityPage() {
  const filtered = state.commFilter === 'all' ? state.communityPosts : state.communityPosts.filter((p) => p.distro === state.commFilter);
  return `
    <div class="stack animate-fade-up">
      <div class="card">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">
          <div>
            <div class="pill">◈ Open-Source Community Knowledge Base</div>
            <h1 class="h1">Community Solutions &amp; Guides</h1>
            <p class="muted">Share tested Linux fixes, upvote reliable commands, and save tips to your browser.</p>
          </div>
          <button type="button" id="comm-toggle-composer" class="btn btn-black">${state.commComposerOpen ? 'Close Composer' : '+ Share a Solution'}</button>
        </div>

        <div class="btn-row" style="gap:6px;margin-top:14px;">
          <button type="button" class="chip-btn ${state.commFilter === 'all' ? 'active' : ''}" data-comm-filter="all">All Distros</button>
          ${DISTROS.map((d) => `<button type="button" class="chip-btn ${state.commFilter === d.id ? 'active' : ''}" data-comm-filter="${d.id}">${escapeHtml(d.name)}</button>`).join('')}
        </div>

        ${
          state.commComposerOpen
            ? `
          <form id="comm-form" class="alert-green stack" style="margin-top:16px;gap:10px;">
            <h3 class="h3">Publish a Linux Tip or Fix</h3>
            <div class="grid-2" style="gap:10px;">
              <input id="comm-title" class="input" type="text" required placeholder="Solution title (e.g., Fix Bluetooth audio lag)" />
              <input id="comm-author" class="input" type="text" placeholder="Your handle (optional)" />
            </div>
            <div class="grid-2" style="gap:10px;">
              <select id="comm-distro" class="select">${renderDistroSelectOptions(state.activeDistroId)}</select>
              <select id="comm-category" class="select">
                <option>Tips &amp; Fixes</option>
                <option>Performance</option>
                <option>Gaming</option>
                <option>Storage</option>
                <option>Networking</option>
                <option>Reliability</option>
              </select>
            </div>
            <textarea id="comm-summary" class="textarea" rows="2" required placeholder="Briefly explain what problem this solves..."></textarea>
            <input id="comm-command" class="input mono" type="text" placeholder="Terminal command (optional, e.g., sudo systemctl restart bluetooth)" />
            <div style="display:flex;justify-content:flex-end;">
              <button type="submit" class="btn btn-green">Publish Post</button>
            </div>
          </form>
        `
            : ''
        }
      </div>

      <div class="grid-2">
        ${filtered
          .map((post) => {
            const saved = state.bookmarks.includes(post.id);
            return `
            <article class="card" style="display:flex;flex-direction:column;justify-content:space-between;gap:14px;">
              <div class="stack" style="gap:10px;">
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <div class="btn-row" style="gap:6px;">
                    <span class="badge-dark">${escapeHtml(post.distro.toUpperCase())}</span>
                    <span class="pill">${escapeHtml(post.category)}</span>
                  </div>
                  <span class="small-muted">${escapeHtml(post.createdAt)}</span>
                </div>
                <h2 class="h2">${escapeHtml(post.title)}</h2>
                <p class="muted">${escapeHtml(post.summary)}</p>
                ${post.command ? renderTerminalBlock(post.command, 'verified snippet') : ''}
              </div>
              <div style="display:flex;justify-content:space-between;align-items:center;border-top:1px solid var(--border);padding-top:12px;">
                <span class="small-muted">Shared by @${escapeHtml(post.author)}</span>
                <div class="btn-row" style="gap:8px;">
                  <button type="button" class="btn ${saved ? 'btn-green' : 'btn-outline'}" style="padding:5px 10px;font-size:12px;" data-comm-bookmark="${escapeHtml(post.id)}">${saved ? '★ Saved' : '☆ Save'}</button>
                  <button type="button" class="btn btn-black" style="padding:5px 10px;font-size:12px;" data-comm-vote="${escapeHtml(post.id)}">▲ ${post.votes}</button>
                </div>
              </div>
            </article>
          `;
          })
          .join('')}
      </div>
    </div>
  `;
}

function renderAboutPage() {
  return `
    <div class="stack animate-fade-up">
      <section class="card hero-grid">
        <div>
          <div class="pill">◉ About This Project &amp; Creator</div>
          <h1 class="h1 h1-hero">Linux Buddy — One Linux. One Buddy.</h1>
          <p class="muted">
            <strong>Linux Buddy</strong> is my centralized Linux support web application designed to make Linux effortless for beginners and fast for experienced users. It brings together plain-English terminal command generation, multi-app package bundling with one-click native installers, terminal error decoding, hardware driver guidance, and structured Linux learning in one clean static dashboard.
          </p>
        </div>

        <div class="card-dark">
          <div style="display:flex;align-items:center;gap:12px;">
            <div style="width:48px;height:48px;border-radius:12px;background:var(--green);color:#fff;font-weight:800;font-size:18px;display:flex;align-items:center;justify-content:center;flex-shrink:0;">GT</div>
            <div>
              <span style="font-size:11px;font-weight:700;text-transform:uppercase;color:#4ade80;">Project Creator</span>
              <h2 style="margin:2px 0 0;font-size:18px;font-weight:800;color:#fff;">Gowtham TB</h2>
            </div>
          </div>
          <div style="margin-top:14px;padding-top:12px;border-top:1px solid #1f2d26;font-size:12.5px;color:#cbd5e1;display:flex;flex-direction:column;gap:8px;">
            <div>🎓 Student of <strong style="color:#fff;">Sridevi Arts and Science College</strong></div>
            <div>📍 Krishnapuram, Ponneri</div>
            <div>&gt;_ Pure HTML + CSS + Single JavaScript Edition</div>
          </div>
        </div>
      </section>

      <section class="grid-2">
        <div class="card">
          <h2 class="h2">Who I Am</h2>
          <p class="muted" style="margin-top:8px;">
            I am <strong>Gowtham TB</strong>, a student at <strong>Sridevi Arts and Science College</strong> in <strong>Krishnapuram, Ponneri</strong>. I created Linux Buddy to help students, developers, and newcomers switch to Linux confidently—without getting stuck on package manager differences, cryptic terminal errors, or complex setup steps.
          </p>
          <div class="grid-2" style="gap:10px;margin-top:16px;">
            <div class="card-subtle">
              <span class="small-muted" style="font-weight:700;text-transform:uppercase;">Supported Distros</span>
              <p style="margin:4px 0 2px;font-size:24px;font-weight:800;">${DISTROS.length}</p>
              <span style="font-size:12px;font-weight:600;color:var(--green-text);">APT, DNF, Pacman, Zypper</span>
            </div>
            <div class="card-subtle">
              <span class="small-muted" style="font-weight:700;text-transform:uppercase;">Verified Packages</span>
              <p style="margin:4px 0 2px;font-size:24px;font-weight:800;">${PACKAGES.length}+</p>
              <span style="font-size:12px;font-weight:600;color:var(--green-text);">Native, Flatpak, .deb &amp; .run</span>
            </div>
          </div>
        </div>

        <div class="card">
          <h2 class="h2">Contact Details</h2>
          <p class="small-muted" style="margin-bottom:12px;">Academic &amp; project identification details for Linux Buddy:</p>
          <div class="stack" style="gap:10px;">
            <div class="card-subtle">
              <span class="small-muted" style="font-weight:700;text-transform:uppercase;">Name</span>
              <p style="margin:3px 0 0;font-weight:700;">Gowtham TB</p>
            </div>
            <div class="card-subtle">
              <span class="small-muted" style="font-weight:700;text-transform:uppercase;">College / Institution</span>
              <p style="margin:3px 0 0;font-weight:700;">Sridevi Arts and Science College</p>
            </div>
            <div class="card-subtle">
              <span class="small-muted" style="font-weight:700;text-transform:uppercase;">Address / Location</span>
              <p style="margin:3px 0 0;font-weight:700;">Krishnapuram, Ponneri</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  `;
}

function renderNotFoundPage() {
  return `
    <div style="min-height:68vh;display:flex;align-items:center;justify-content:center;padding:24px;" class="animate-fade-up">
      <div class="card" style="max-width:560px;width:100%;text-align:center;padding:34px;">
        <div class="loader-orbit" style="margin:0 auto;">
          <span class="loader-ring-pulse"></span>
          <div class="loader-icon-box animate-error-shake">404</div>
        </div>
        <div style="margin-top:16px;"><span class="badge-dark">ERROR 404 • PAGE NOT FOUND</span></div>
        <h1 class="h1" style="margin-top:14px;">Route Not Found</h1>
        <p class="muted">
          The page <code class="mono">${escapeHtml(state.notFoundPath)}</code> does not exist in Linux Buddy.
        </p>
        <div class="btn-row" style="justify-content:center;margin-top:20px;">
          <button type="button" class="btn btn-black" data-nav="dashboard">Back to Dashboard</button>
          <button type="button" class="btn btn-green" data-nav="commands">Command Generator</button>
          <button type="button" class="btn btn-outline" data-nav="packages">Package Finder</button>
        </div>
      </div>
    </div>
  `;
}

function renderMain() {
  const main = document.getElementById('main-content');
  if (!main) return;
  TERM_REGISTRY.clear();

  if (state.notFoundPath) {
    main.innerHTML = renderNotFoundPage();
    return;
  }

  switch (state.activeModule) {
    case 'commands':
      main.innerHTML = renderCommandsPage();
      break;
    case 'packages':
      main.innerHTML = renderPackagesPage();
      break;
    case 'errors':
      main.innerHTML = renderErrorsPage();
      break;
    case 'drivers':
      main.innerHTML = renderDriversPage();
      break;
    case 'learning':
      main.innerHTML = renderLearningPage();
      break;
    case 'community':
      main.innerHTML = renderCommunityPage();
      break;
    case 'about':
      main.innerHTML = renderAboutPage();
      break;
    default:
      main.innerHTML = renderDashboard();
  }
}

/* ==================== BUDDY PENGUIN + STAGE 4 DRAGON VILLAIN ==================== */
const CLICK_PHRASES = [
  'Hi!',
  'Hello!',
  "How's your day?",
  'Tiger ka Hukum!',
  'sudo make me a sandwich!',
  "There's no place like ~/",
  'apt, dnf, pacman, zypper — I speak them all!',
  'systemctl restart penguin.service!',
  "grep -rn 'fish' /ocean/linux!",
];

const LIVELY_SCENES = ['juice', 'sunbed', 'laptop', 'mobile', 'jailer', 'normal'];

const DISTRO_LINES = {
  ubuntu: 'Ubuntu APT gear equipped!',
  fedora: 'Fedora hat on! DNF ready!',
  debian: 'Debian stealth mode!',
  arch: 'I use Arch btw! Cool shades on!',
  mint: 'Fresh Linux Mint leaf!',
  popos: 'Pop!_OS visor locked in!',
  opensuse: 'openSUSE Zypper goggles!',
  manjaro: 'Manjaro emerald gear!',
};

const MODULE_LINES = {
  dashboard: 'Back to Dashboard corner!',
  commands: 'Sneaking into Command Generator!',
  packages: 'Ready to bundle apps in Package Finder!',
  errors: 'Debugging mode in Error Decoder!',
  drivers: 'Checking Driver Matrix!',
  learning: 'Study corner in Learning Center!',
  community: 'Visiting Community KB!',
  about: 'Checking out Gowtham TB’s About page!',
};

const CORNER_ORDER = ['bottom-left', 'bottom-right', 'top-right', 'top-left'];

function getCornerCoords(corner) {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const padX = 16;
  const padY = 14;
  const botW = 84;
  const botH = 82;
  const leftBound = w >= 1024 ? 268 : padX;
  switch (corner) {
    case 'bottom-left':
      return { x: leftBound, y: h - botH - padY };
    case 'bottom-right':
      return { x: w - botW - padX, y: h - botH - padY };
    case 'top-right':
      return { x: w - botW - padX, y: 66 };
    default:
      return { x: leftBound, y: 66 };
  }
}

function getEdgeMode(from, to) {
  if (from === 'bottom-left' && to === 'bottom-right') return 'walk';
  if (from === 'bottom-right' && to === 'top-right') return 'climb';
  if (from === 'top-right' && to === 'top-left') return 'grab';
  return 'climb';
}

const pState = {
  cornerIdx: 0,
  corner: 'bottom-left',
  pos: getCornerCoords('bottom-left'),
  mood: 'idle',
  scene: 'normal',
  facingRight: true,
  minimized: false,
  speech: null,
  speechTimer: null,
  moodTimer: null,
  animFrame: null,
  isMoving: false,
  phraseIdx: 0,
  sceneIdx: 0,

  dragonActive: false,
  dragonDefeated: false,
  dragonHp: 3,
  dragonHit: false,
  laserActive: false,
  binaryGlitch: false,
};

function pSay(text, ms = 2500) {
  pState.speech = text;
  if (pState.speechTimer) window.clearTimeout(pState.speechTimer);
  pState.speechTimer = window.setTimeout(() => {
    pState.speech = null;
    renderPenguinStage();
  }, ms);
  renderPenguinStage();
}

function pTriggerMood(nextMood, ms = 650) {
  pState.mood = nextMood;
  if (pState.moodTimer) window.clearTimeout(pState.moodTimer);
  pState.moodTimer = window.setTimeout(() => {
    if (!pState.isMoving) {
      pState.mood = pState.mood === 'battle' ? 'battle' : 'idle';
      renderPenguinStage();
    }
  }, ms);
  renderPenguinStage();
}

function penguinReactToModule(mod) {
  if (pState.minimized || pState.dragonActive) return;
  pTriggerMood('peek', 650);
  if (MODULE_LINES[mod]) pSay(MODULE_LINES[mod], 2200);
}

function penguinReactToTheme(isDark) {
  if (pState.minimized || pState.dragonActive) return;
  pTriggerMood('clicked', 700);
  pSay(isDark ? 'Dark mode! Night-stealth mask on!' : 'Light mode! Cool sunglasses on!', 2400);
}

function penguinReactToDistro(distroId) {
  if (pState.minimized || pState.dragonActive) return;
  pTriggerMood('clicked', 700);
  pSay(DISTRO_LINES[distroId] || `Switched to ${distroId}!`, 2400);
}

function startDragonBattle() {
  if (pState.dragonDefeated || pState.dragonActive || pState.binaryGlitch) return;
  pState.corner = 'bottom-left';
  pState.cornerIdx = 0;
  pState.pos = getCornerCoords('bottom-left');
  pState.facingRight = true;
  pState.scene = 'normal';
  pState.mood = 'battle';
  pState.dragonHp = 3;
  pState.dragonActive = true;
  pState.binaryGlitch = false;
  pSay('Dragon appeared! Click Dragon or me to SHOOT!', 4000);
}

function handleShootDragon() {
  if (!pState.dragonActive || pState.binaryGlitch) return;
  pState.laserActive = true;
  pState.dragonHit = true;
  renderPenguinStage();

  window.setTimeout(() => {
    pState.dragonHit = false;
    renderPenguinStage();
  }, 360);
  window.setTimeout(() => {
    pState.laserActive = false;
    renderPenguinStage();
  }, 340);

  pState.dragonHp -= 1;
  if (pState.dragonHp <= 0) {
    pState.dragonDefeated = true;
    pSay('01010101 DRAGON BINARY GLITCH!!', 2600);
    window.setTimeout(() => {
      pState.binaryGlitch = true;
      renderPenguinStage();
      window.setTimeout(() => {
        pState.binaryGlitch = false;
        pState.dragonActive = false;
        pState.scene = 'jailer';
        pTriggerMood('clicked', 1400);
        pSay('Tiger ka Hukum!', 3400);
      }, 2600);
    }, 280);
  } else {
    pSay(`Direct hit! Dragon HP: ${pState.dragonHp}/3 — Shoot again!`, 2000);
  }
}

function travelToNextCorner() {
  if (pState.minimized || pState.isMoving || pState.dragonActive || pState.binaryGlitch) return;
  const fromCorner = CORNER_ORDER[pState.cornerIdx];
  const nextIdx = (pState.cornerIdx + 1) % CORNER_ORDER.length;
  const toCorner = CORNER_ORDER[nextIdx];
  const edgeMode = getEdgeMode(fromCorner, toCorner);
  const start = getCornerCoords(fromCorner);
  const end = getCornerCoords(toCorner);
  const durationMs = edgeMode === 'climb' ? 3200 : 3800;
  const t0 = performance.now();

  pState.isMoving = true;
  pState.scene = 'normal';
  pState.mood = edgeMode;
  pState.facingRight = end.x >= start.x;

  const step = (now) => {
    const progress = Math.min(1, (now - t0) / durationMs);
    const eased = progress < 0.5 ? 2 * progress * progress : 1 - Math.pow(-2 * progress + 2, 2) / 2;
    pState.pos = { x: start.x + (end.x - start.x) * eased, y: start.y + (end.y - start.y) * eased };

    const rootEl = document.getElementById('penguin-root-el');
    if (rootEl) {
      rootEl.style.transform = `translate3d(${pState.pos.x}px, ${pState.pos.y}px, 0)`;
    } else {
      renderPenguinStage();
    }

    if (progress < 1) {
      pState.animFrame = window.requestAnimationFrame(step);
    } else {
      pState.isMoving = false;
      pState.cornerIdx = nextIdx;
      pState.corner = toCorner;
      pState.facingRight = toCorner.endsWith('left');

      if (toCorner === 'bottom-left' && !pState.dragonDefeated) {
        startDragonBattle();
        return;
      }

      pState.mood = 'idle';
      pState.sceneIdx = (pState.sceneIdx + 1) % LIVELY_SCENES.length;
      pState.scene = LIVELY_SCENES[pState.sceneIdx];
      renderPenguinStage();
      if (pState.scene === 'jailer') pSay('Tiger ka Hukum!', 2800);
    }
  };
  renderPenguinStage();
  pState.animFrame = window.requestAnimationFrame(step);
}

function renderPenguinSvg() {
  const mood = pState.mood;
  const scene = pState.scene;
  const distro = state.activeDistroId;
  const isJailer = scene === 'jailer' && (mood === 'idle' || mood === 'clicked') && !pState.dragonActive;
  const showFaceSunglasses =
    !isJailer &&
    (pState.dragonActive || scene === 'sunbed' || !state.darkMode || distro === 'arch' || distro === 'manjaro' || distro === 'ubuntu');
  const showStealthMask = !isJailer && (state.darkMode || distro === 'debian');

  const distroHat =
    distro === 'fedora'
      ? '<ellipse cx="38" cy="17" rx="18" ry="3.5" fill="#0A0F0D" stroke="#16A34A" stroke-width="1.6"/><path d="M26 17 L29 7 L47 7 L50 17 Z" fill="#0A0F0D" stroke="#16A34A" stroke-width="1.6"/><rect x="28" y="13.5" width="20" height="2.6" fill="#16A34A"/>'
      : distro === 'mint'
      ? '<path d="M38 14 C38 7, 47 5, 48 11 C44 13, 41 14, 38 14 Z" fill="#22C55E" stroke="#0A0F0D" stroke-width="1.5"/><path d="M38 14 C35 8, 28 7, 28 12 C32 14, 35 14, 38 14 Z" fill="#16A34A" stroke="#0A0F0D" stroke-width="1.5"/>'
      : distro === 'arch'
      ? '<path d="M28 15 L32 7 L38 12 L44 7 L48 15 Z" fill="#16A34A" stroke="#0A0F0D" stroke-width="1.6" stroke-linejoin="round"/>'
      : distro === 'opensuse'
      ? '<rect x="24" y="15" width="28" height="4" rx="2" fill="#16A34A" stroke="#0A0F0D" stroke-width="1.4"/><circle cx="32" cy="17" r="3.4" fill="#052E16" stroke="#4ADE80" stroke-width="1.4"/><circle cx="44" cy="17" r="3.4" fill="#052E16" stroke="#4ADE80" stroke-width="1.4"/>'
      : distro === 'ubuntu'
      ? '<ellipse cx="38" cy="10" rx="10" ry="2.6" fill="none" stroke="#22C55E" stroke-width="2.2"/>'
      : '';

  const leftFlipper =
    mood === 'grab'
      ? '<g class="animate-flipper-reach-a"><ellipse cx="24" cy="22" rx="5.5" ry="15" transform="rotate(-12 24 22)" fill="#0A0F0D" stroke="#16A34A" stroke-width="2"/></g>'
      : mood === 'climb'
      ? '<g class="animate-flipper-reach-a"><ellipse cx="20" cy="34" rx="5.5" ry="13" transform="rotate(35 20 34)" fill="#0A0F0D" stroke="#16A34A" stroke-width="2"/></g>'
      : `<ellipse cx="17" cy="46" rx="6" ry="12.5" transform="rotate(20 17 46)" fill="#0A0F0D" stroke="#16A34A" stroke-width="2" class="${scene === 'laptop' && mood === 'idle' ? 'animate-penguin-type' : ''}"/>`;

  const rightProp = pState.dragonActive
    ? '<g><ellipse cx="57" cy="44" rx="5.5" ry="11.5" transform="rotate(-65 57 44)" fill="#16A34A" stroke="#0A0F0D" stroke-width="2"/><rect x="59" y="34" width="22" height="8" rx="2.5" fill="#0A0F0D" stroke="#22C55E" stroke-width="1.8"/><rect x="61" y="42" width="6" height="8" rx="1.5" fill="#16A34A" stroke="#0A0F0D" stroke-width="1.4"/><circle cx="83" cy="38" r="2.5" fill="#4ADE80"/></g>'
    : mood === 'grab'
    ? '<g class="animate-flipper-reach-b"><ellipse cx="52" cy="22" rx="5.5" ry="15" transform="rotate(12 52 22)" fill="#16A34A" stroke="#0A0F0D" stroke-width="2"/></g>'
    : mood === 'climb'
    ? '<g class="animate-flipper-reach-b"><ellipse cx="61" cy="34" rx="5.5" ry="13" transform="rotate(-40 61 34)" fill="#16A34A" stroke="#0A0F0D" stroke-width="2"/></g>'
    : isJailer
    ? '<g class="animate-jailer-swag"><ellipse cx="59" cy="40" rx="5.5" ry="12" transform="rotate(-55 59 40)" fill="#16A34A" stroke="#0A0F0D" stroke-width="2"/><g transform="translate(56, 22) rotate(-14)"><rect x="0" y="2" width="10" height="6.5" rx="2" fill="#050807" stroke="#22C55E" stroke-width="1.5"/><rect x="12" y="2" width="10" height="6.5" rx="2" fill="#050807" stroke="#22C55E" stroke-width="1.5"/><line x1="10" y1="4.5" x2="12" y2="4.5" stroke="#22C55E" stroke-width="1.6"/></g></g>'
    : scene === 'juice' && mood === 'idle'
    ? '<g class="animate-penguin-sip"><ellipse cx="57" cy="44" rx="5.5" ry="11" transform="rotate(-35 57 44)" fill="#16A34A" stroke="#0A0F0D" stroke-width="2"/><path d="M58 36 L72 36 L69 54 L61 54 Z" fill="#22C55E" stroke="#0A0F0D" stroke-width="1.8"/><rect x="57" y="34" width="16" height="3" rx="1.5" fill="#0A0F0D"/><path d="M65 34 L63 24 L53 28" stroke="#4ADE80" stroke-width="2.2" stroke-linecap="round" fill="none"/></g>'
    : scene === 'mobile' && mood === 'idle'
    ? '<g><ellipse cx="57" cy="45" rx="5.5" ry="11" transform="rotate(-35 57 45)" fill="#16A34A" stroke="#0A0F0D" stroke-width="2" class="animate-penguin-type"/><rect x="60" y="31" width="14" height="22" rx="3" fill="#0A0F0D" stroke="#22C55E" stroke-width="1.8"/><rect x="62.5" y="34" width="9" height="14" rx="1.5" fill="#052E16"/><line x1="64" y1="37" x2="70" y2="37" stroke="#4ADE80" stroke-width="1.4" stroke-linecap="round"/><line x1="64" y1="41" x2="69" y2="41" stroke="#22C55E" stroke-width="1.4" stroke-linecap="round"/><line x1="64" y1="45" x2="70" y2="45" stroke="#4ADE80" stroke-width="1.4" stroke-linecap="round"/></g>'
    : `<g class="${mood === 'clicked' ? 'animate-buddy-wave' : ''}"><ellipse cx="59" cy="46" rx="6" ry="12.5" transform="rotate(-20 59 46)" fill="#16A34A" stroke="#0A0F0D" stroke-width="2"/></g>`;

  return `
    <svg width="84" height="80" viewBox="0 0 88 84" fill="none" style="transform:${pState.facingRight ? 'scaleX(1)' : 'scaleX(-1)'};transition:transform 0.25s ease;">
      ${mood === 'grab' ? '<line x1="2" y1="6" x2="84" y2="6" stroke="#16A34A" stroke-width="3.5" stroke-linecap="round"/><circle cx="24" cy="6" r="3" fill="#0A0F0D" stroke="#4ADE80" stroke-width="1.5"/><circle cx="52" cy="6" r="3" fill="#0A0F0D" stroke="#4ADE80" stroke-width="1.5"/>' : ''}
      ${mood === 'climb' ? '<line x1="68" y1="2" x2="68" y2="82" stroke="#16A34A" stroke-width="3" stroke-dasharray="5 3"/><line x1="62" y1="20" x2="74" y2="20" stroke="#0A0F0D" stroke-width="2.5"/><line x1="62" y1="42" x2="74" y2="42" stroke="#0A0F0D" stroke-width="2.5"/><line x1="62" y1="64" x2="74" y2="64" stroke="#0A0F0D" stroke-width="2.5"/>' : ''}
      ${scene === 'sunbed' && mood === 'idle' && !pState.dragonActive ? '<path d="M8 52 L24 66 L74 66 L78 60" stroke="#0A0F0D" stroke-width="4" stroke-linecap="round"/><path d="M10 51 L25 63 L72 63" stroke="#16A34A" stroke-width="3.5" stroke-linecap="round"/><line x1="26" y1="66" x2="22" y2="77" stroke="#0A0F0D" stroke-width="3"/><line x1="66" y1="66" x2="70" y2="77" stroke="#0A0F0D" stroke-width="3"/><line x1="12" y1="66" x2="12" y2="22" stroke="#0A0F0D" stroke-width="2.2"/><path d="M2 24 Q12 12 24 24 Z" fill="#16A34A" stroke="#0A0F0D" stroke-width="1.6"/>' : ''}
      ${distroHat}
      ${leftFlipper}
      <ellipse cx="38" cy="44" rx="19.5" ry="22.5" fill="#0A0F0D" stroke="#16A34A" stroke-width="2.4"/>
      <circle cx="38" cy="28" r="14.5" fill="#0A0F0D" stroke="#16A34A" stroke-width="2"/>
      <ellipse cx="38" cy="49" rx="12.5" ry="13.5" fill="#16A34A"/>
      <ellipse cx="38" cy="50" rx="8.8" ry="9.8" fill="#DCFCE7" opacity="0.92"/>
      ${showStealthMask ? '<rect x="23" y="32" width="30" height="8.5" rx="3" fill="#052E16" stroke="#22C55E" stroke-width="1.4"/><path d="M53 35 L61 32 L59 38 Z" fill="#16A34A" stroke="#0A0F0D" stroke-width="1.2"/>' : ''}
      ${
        showFaceSunglasses
          ? '<line x1="23" y1="25" x2="53" y2="25" stroke="#22C55E" stroke-width="2"/><rect x="24" y="23" width="12" height="8" rx="2.5" fill="#050807" stroke="#22C55E" stroke-width="1.6"/><rect x="40" y="23" width="12" height="8" rx="2.5" fill="#050807" stroke="#22C55E" stroke-width="1.6"/>'
          : '<g class="animate-buddy-blink"><circle cx="32" cy="27" r="4.6" fill="#052E16"/><circle cx="44" cy="27" r="4.6" fill="#052E16"/><circle cx="32" cy="27" r="2.6" fill="#4ADE80"/><circle cx="44" cy="27" r="2.6" fill="#4ADE80"/><circle cx="33" cy="26" r="1" fill="#FFFFFF"/><circle cx="45" cy="26" r="1" fill="#FFFFFF"/></g>'
      }
      <path d="M33 32 Q38 30 43 32 L38 37 Z" fill="#22C55E" stroke="#0A0F0D" stroke-width="1.5" stroke-linejoin="round"/>
      ${rightProp}
      ${scene === 'laptop' && mood === 'idle' && !pState.dragonActive ? '<rect x="20" y="47" width="36" height="20" rx="2.5" fill="#0A0F0D" stroke="#22C55E" stroke-width="1.8"/><rect x="23" y="50" width="30" height="14" rx="1.5" fill="#052E16"/><text x="26" y="59" fill="#4ADE80" font-size="7" font-family="monospace" font-weight="bold">$&gt;_</text><path d="M16 68 L60 68 L56 71 L20 71 Z" fill="#16A34A" stroke="#0A0F0D" stroke-width="1.4"/>' : ''}
      <ellipse cx="29" cy="70" rx="7" ry="3.6" fill="#16A34A" stroke="#0A0F0D" stroke-width="1.8" class="${mood === 'walk' || mood === 'climb' ? 'animate-buddy-leg-a' : ''}"/>
      <ellipse cx="47" cy="70" rx="7" ry="3.6" fill="#22C55E" stroke="#0A0F0D" stroke-width="1.8" class="${mood === 'walk' || mood === 'climb' ? 'animate-buddy-leg-b' : ''}"/>
    </svg>
  `;
}

function renderPenguinStage() {
  const mount = document.getElementById('penguin-stage');
  if (!mount) return;

  if (pState.minimized) {
    mount.innerHTML = `<button type="button" id="penguin-restore-btn" class="penguin-minimized" aria-label="Show penguin" title="Show penguin"><span style="width:10px;height:10px;border-radius:999px;background:#4ade80;display:block;"></span></button>`;
    return;
  }

  const animMap = {
    clicked: 'animate-buddy-hop',
    walk: 'animate-penguin-walk',
    climb: 'animate-penguin-climb',
    grab: 'animate-penguin-grab',
    peek: 'animate-buddy-bob',
  };
  const animCls = animMap[pState.mood] || '';
  const isTop = pState.corner.startsWith('top-') || pState.mood === 'grab';
  const isRight = pState.corner.endsWith('right');

  mount.innerHTML = `
    ${
      pState.binaryGlitch
        ? `
      <div class="binary-glitch-overlay animate-binary-glitch">
        <div class="binary-glitch-box">
          <p style="margin:0;color:#ef4444;font-size:12px;font-weight:800;letter-spacing:0.1em;">DRAGON MELTDOWN • BINARY OVERLOAD</p>
          <p style="margin:10px 0 4px;color:#4ade80;font-size:20px;font-weight:800;">01001100 01001001 01001110 01010101 01011000</p>
          <p style="margin:0;color:#a7f3d0;font-size:12px;">01010100 10101010 — Rebooting virtual stage...</p>
        </div>
      </div>
    `
        : ''
    }

    ${
      pState.laserActive
        ? `<div class="laser-bolt animate-laser-bolt"><span class="laser-beam"></span><span class="mono" style="color:#4ade80;font-size:11px;font-weight:800;">0101&gt;</span></div>`
        : ''
    }

    ${
      pState.dragonActive && !pState.binaryGlitch
        ? `
      <div class="dragon-boss">
        <div class="dragon-badge">DRAGON BOSS • <span style="color:#4ade80;">HP ${pState.dragonHp}/3</span></div>
        <button type="button" id="dragon-shoot-btn" class="penguin-btn ${pState.dragonHit ? 'animate-dragon-hit' : 'animate-dragon-hover'}" title="Click to shoot the Dragon!" aria-label="Shoot Dragon Villain">
          <svg width="92" height="86" viewBox="0 0 96 90" fill="none">
            <path d="M56 38 L88 14 L82 42 L68 46 Z" fill="#0A0F0D" stroke="#EF4444" stroke-width="2.2"/>
            <path d="M62 66 Q84 72 90 54 L84 52" stroke="#0A0F0D" stroke-width="5" stroke-linecap="round" fill="none"/>
            <polygon points="88,48 95,55 86,58" fill="#EF4444"/>
            <ellipse cx="48" cy="56" rx="20" ry="18" fill="#0A0F0D" stroke="#EF4444" stroke-width="2.4"/>
            <ellipse cx="44" cy="58" rx="11" ry="12" fill="#16A34A" opacity="0.85"/>
            <path d="M40 24 L46 8 L52 22 Z" fill="#EF4444" stroke="#0A0F0D" stroke-width="1.5"/>
            <path d="M28 24 L26 10 L36 22 Z" fill="#EF4444" stroke="#0A0F0D" stroke-width="1.5"/>
            <rect x="18" y="22" width="32" height="22" rx="9" fill="#0A0F0D" stroke="#EF4444" stroke-width="2.2"/>
            <circle cx="30" cy="31" r="3.5" fill="#EF4444"/><circle cx="29" cy="30" r="1.2" fill="#FFFFFF"/>
            <path d="M18 36 L6 33 L10 40 Z" fill="#EF4444"/>
            <text x="1" y="29" fill="#4ADE80" font-size="8" font-family="monospace" font-weight="bold">01</text>
            <ellipse cx="36" cy="75" rx="7" ry="3.5" fill="#EF4444" stroke="#0A0F0D" stroke-width="1.5"/>
            <ellipse cx="58" cy="75" rx="7" ry="3.5" fill="#EF4444" stroke="#0A0F0D" stroke-width="1.5"/>
          </svg>
        </button>
      </div>
    `
        : ''
    }

    <div id="penguin-root-el" class="penguin-root" style="transform:translate3d(${pState.pos.x}px, ${pState.pos.y}px, 0);">
      <div class="penguin-inner">
        ${
          pState.speech
            ? `
          <div class="penguin-speech animate-toast-info ${isTop ? 'top' : 'bottom'} ${isRight ? 'right' : 'left'}">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
              <span style="${pState.speech === 'Tiger ka Hukum!' ? 'color:#4ade80;font-weight:800;' : ''}">${escapeHtml(pState.speech)}</span>
              <button type="button" id="penguin-speech-close" style="background:none;border:0;color:#94a3b8;cursor:pointer;" aria-label="Close penguin message">✕</button>
            </div>
          </div>
        `
            : ''
        }

        <button type="button" id="penguin-main-btn" class="penguin-btn ${animCls}" aria-label="Linux Penguin Companion">
          ${renderPenguinSvg()}
        </button>

        <div class="penguin-hover-tools">
          <button type="button" id="penguin-hide-btn" class="mini-pill-btn" title="Hide penguin">✕</button>
          ${!pState.dragonActive && !pState.dragonDefeated ? '<button type="button" id="penguin-boss-btn" class="mini-pill-btn mini-boss-btn" title="Summon Dragon Boss">Boss</button>' : ''}
        </div>
      </div>
    </div>
  `;
}

/* ==================== GLOBAL EVENT DELEGATION & BOOT ==================== */
function setupEventHandlers() {
  document.addEventListener('click', (e) => {
    const target = e.target;
    if (!(target instanceof Element)) return;

    if (target.closest('[data-stop-prop]')) {
      e.stopPropagation();
      return;
    }

    const navEl = target.closest('[data-nav]');
    if (navEl) {
      navigate(navEl.getAttribute('data-nav'));
      return;
    }

    const qpEl = target.closest('[data-quick-prompt]');
    if (qpEl) {
      navigate('commands', { prompt: qpEl.getAttribute('data-quick-prompt') });
      return;
    }

    const qeEl = target.closest('[data-quick-error]');
    if (qeEl) {
      navigate('errors', { errorText: qeEl.getAttribute('data-quick-error') });
      return;
    }

    const copyBtn = target.closest('[data-term-copy]');
    if (copyBtn) {
      const entry = TERM_REGISTRY.get(copyBtn.getAttribute('data-term-copy'));
      if (entry) {
        copyText(entry.code).then(() => {
          copyBtn.textContent = '✓ Copied';
          showToast('success', 'Copied to clipboard', 'Command is ready to paste into your terminal.');
          window.setTimeout(() => { copyBtn.textContent = 'Copy'; }, 1600);
        });
      }
      return;
    }

    const dlBtn = target.closest('[data-term-download]');
    if (dlBtn) {
      const entry = TERM_REGISTRY.get(dlBtn.getAttribute('data-term-download'));
      if (entry && entry.downloadName) {
        downloadScriptFile(entry.downloadName, entry.code);
        showToast('info', 'Script downloaded', entry.downloadName);
      }
      return;
    }

    if (target.closest('#cmd-download-sh')) {
      const btn = target.closest('#cmd-download-sh');
      downloadScriptFile(btn.getAttribute('data-fname'), btn.getAttribute('data-sh'));
      showToast('info', 'Script downloaded', btn.getAttribute('data-fname'));
      return;
    }

    const exBtn = target.closest('[data-cmd-example]');
    if (exBtn) {
      state.cmdPrompt = exBtn.getAttribute('data-cmd-example');
      const inp = document.getElementById('cmd-prompt-input');
      if (inp) inp.value = state.cmdPrompt;
      try {
        state.cmdResult = generateCommand(state.cmdPrompt, state.activeDistroId);
        document.getElementById('cmd-error-box')?.classList.add('hidden');
        document.getElementById('cmd-output').innerHTML = renderCommandResultHtml(state.cmdResult, state.cmdPrompt);
      } catch (err) {
        showToast('error', 'Command error', err.message);
      }
      return;
    }

    const pkgToggle = target.closest('[data-pkg-toggle]');
    if (pkgToggle) {
      const id = pkgToggle.getAttribute('data-pkg-toggle');
      state.lpfSelectedIds = state.lpfSelectedIds.includes(id)
        ? state.lpfSelectedIds.filter((x) => x !== id)
        : [...state.lpfSelectedIds, id];
      document.getElementById('lpf-grid').innerHTML = renderPackageGridHtml();
      document.getElementById('lpf-builder-panel').innerHTML = renderPackageBuilderPanelHtml();
      return;
    }

    const srcModeBtn = target.closest('[data-source-mode]');
    if (srcModeBtn) {
      state.lpfSourceMode = srcModeBtn.getAttribute('data-source-mode');
      renderMain();
      return;
    }

    const catBtn = target.closest('[data-lpf-cat]');
    if (catBtn) {
      state.lpfCategory = catBtn.getAttribute('data-lpf-cat');
      renderMain();
      return;
    }

    const bundleBtn = target.closest('[data-bundle-id]');
    if (bundleBtn) {
      const b = PACKAGE_BUNDLES.find((x) => x.id === bundleBtn.getAttribute('data-bundle-id'));
      if (b) {
        state.lpfSelectedIds = Array.from(new Set([...state.lpfSelectedIds, ...b.packageIds]));
        showToast('success', `Added ${b.name}`, `${b.packageIds.length} apps merged into your installer.`);
        document.getElementById('lpf-grid').innerHTML = renderPackageGridHtml();
        document.getElementById('lpf-builder-panel').innerHTML = renderPackageBuilderPanelHtml();
      }
      return;
    }

    if (target.closest('#lpf-select-visible-btn')) {
      const ids = getFilteredPackages().map((p) => p.id);
      state.lpfSelectedIds = Array.from(new Set([...state.lpfSelectedIds, ...ids]));
      document.getElementById('lpf-grid').innerHTML = renderPackageGridHtml();
      document.getElementById('lpf-builder-panel').innerHTML = renderPackageBuilderPanelHtml();
      return;
    }

    if (target.closest('#lpf-clear-btn')) {
      state.lpfSelectedIds = [];
      document.getElementById('lpf-grid').innerHTML = renderPackageGridHtml();
      document.getElementById('lpf-builder-panel').innerHTML = renderPackageBuilderPanelHtml();
      return;
    }

    if (target.closest('#lpf-download-sh-btn')) {
      const res = buildPackageScript(state.lpfSelectedIds, state.activeDistroId, state.lpfSourceMode);
      downloadScriptFile(`linux-buddy-${res.distro.id}-apps.sh`, res.script);
      showToast('info', 'Downloaded script', `linux-buddy-${res.distro.id}-apps.sh`);
      return;
    }

    const instBtn = target.closest('[data-installer]');
    if (instBtn) {
      const fmt = instBtn.getAttribute('data-installer');
      downloadInstallerBundle(fmt, state.lpfSelectedIds, state.activeDistroId, state.lpfSourceMode)
        .then(() => showToast('success', `Downloaded .${fmt} installer`, `Built for ${getActiveDistro().name}.`))
        .catch((err) => showToast('error', 'Installer failed', err.message));
      return;
    }

    const errSampleBtn = target.closest('[data-err-sample]');
    if (errSampleBtn) {
      state.errText = errSampleBtn.getAttribute('data-err-sample');
      const ta = document.getElementById('err-textarea');
      if (ta) ta.value = state.errText;
      state.errResult = decodeError(state.errText, state.activeDistroId);
      document.getElementById('err-output').innerHTML = renderErrorOutputHtml(state.errResult);
      return;
    }

    const drvCatBtn = target.closest('[data-drv-cat]');
    if (drvCatBtn) {
      state.drvCategory = drvCatBtn.getAttribute('data-drv-cat');
      renderMain();
      return;
    }

    const learnBtn = target.closest('[data-learn-mod]');
    if (learnBtn) {
      state.learningActiveId = learnBtn.getAttribute('data-learn-mod');
      state.learningSelectedOpt = null;
      renderMain();
      return;
    }

    const quizBtn = target.closest('[data-quiz-opt]');
    if (quizBtn) {
      const idx = Number(quizBtn.getAttribute('data-quiz-opt'));
      state.learningSelectedOpt = idx;
      const current = LEARNING_MODULES.find((m) => m.id === state.learningActiveId) || LEARNING_MODULES[0];
      if (idx === current.quiz.answerIndex && !state.learningDone.includes(current.id)) {
        state.learningDone = [...state.learningDone, current.id];
        lsSet(PROGRESS_STORAGE_KEY, state.learningDone);
        showToast('success', 'Module completed!', current.title);
      }
      renderMain();
      return;
    }

    if (target.closest('#comm-toggle-composer')) {
      state.commComposerOpen = !state.commComposerOpen;
      renderMain();
      return;
    }

    const commFilterBtn = target.closest('[data-comm-filter]');
    if (commFilterBtn) {
      state.commFilter = commFilterBtn.getAttribute('data-comm-filter');
      renderMain();
      return;
    }

    const voteBtn = target.closest('[data-comm-vote]');
    if (voteBtn) {
      const id = voteBtn.getAttribute('data-comm-vote');
      state.communityPosts = state.communityPosts.map((p) => (p.id === id ? { ...p, votes: p.votes + 1 } : p));
      lsSet(COMMUNITY_STORAGE_KEY, state.communityPosts);
      showToast('success', 'Upvoted solution');
      renderMain();
      return;
    }

    const bmBtn = target.closest('[data-comm-bookmark]');
    if (bmBtn) {
      const id = bmBtn.getAttribute('data-comm-bookmark');
      const removing = state.bookmarks.includes(id);
      state.bookmarks = removing ? state.bookmarks.filter((x) => x !== id) : [...state.bookmarks, id];
      lsSet(BOOKMARK_STORAGE_KEY, state.bookmarks);
      showToast('info', removing ? 'Removed from saved' : 'Saved solution');
      renderMain();
      return;
    }

    if (target.closest('#penguin-restore-btn')) {
      pState.minimized = false;
      pTriggerMood('peek', 550);
      pSay('Hi! Sneaking back to the corner!', 2200);
      return;
    }
    if (target.closest('#penguin-hide-btn')) {
      pState.minimized = true;
      renderPenguinStage();
      return;
    }
    if (target.closest('#penguin-boss-btn')) {
      startDragonBattle();
      return;
    }
    if (target.closest('#penguin-speech-close')) {
      pState.speech = null;
      renderPenguinStage();
      return;
    }
    if (target.closest('#dragon-shoot-btn')) {
      handleShootDragon();
      return;
    }
    if (target.closest('#penguin-main-btn')) {
      if (pState.dragonActive) {
        handleShootDragon();
        return;
      }
      const phrase = CLICK_PHRASES[pState.phraseIdx % CLICK_PHRASES.length];
      pState.phraseIdx += 1;
      if (phrase === 'Tiger ka Hukum!') {
        pState.scene = 'jailer';
        pSay(phrase, 3000);
      } else {
        pState.sceneIdx = (pState.sceneIdx + 1) % LIVELY_SCENES.length;
        pState.scene = LIVELY_SCENES[pState.sceneIdx];
        pSay(pState.scene === 'jailer' ? 'Tiger ka Hukum!' : phrase, 3000);
      }
      window.setTimeout(() => pTriggerMood('clicked', 700), 80);
      return;
    }

    if (!target.closest('.search-wrap')) hideSearchDropdown();
  });

  document.addEventListener('change', (e) => {
    const t = e.target;
    if (!(t instanceof HTMLSelectElement)) return;
    if (['global-distro-select', 'hero-distro-select', 'cmd-distro-select', 'lpf-distro-select', 'err-distro-select', 'drv-distro-select'].includes(t.id)) {
      setActiveDistro(t.value);
    }
  });

  document.addEventListener('input', (e) => {
    const t = e.target;
    if (!(t instanceof HTMLInputElement || t instanceof HTMLTextAreaElement)) return;
    if (t.id === 'lpf-search-input') {
      state.lpfQuery = t.value;
      const grid = document.getElementById('lpf-grid');
      const countEl = document.getElementById('lpf-count-label');
      if (grid) grid.innerHTML = renderPackageGridHtml();
      if (countEl) countEl.textContent = `Showing ${getFilteredPackages().length} of ${PACKAGES.length} apps`;
    } else if (t.id === 'drv-search-input') {
      state.drvQuery = t.value;
      const grid = document.getElementById('drv-grid');
      if (grid) grid.innerHTML = renderDriverGridHtml();
    } else if (t.id === 'global-search-input') {
      const dd = document.getElementById('search-dropdown');
      const q = t.value.trim();
      if (!q || !dd) {
        hideSearchDropdown();
        return;
      }
      const results = globalSearchItems(q);
      dd.innerHTML = `
        <div class="search-head">
          <span>Search Results (${results.length})</span>
          <button type="button" id="search-close-btn" style="background:none;border:0;color:inherit;cursor:pointer;">Close</button>
        </div>
        ${
          results.length
            ? results
                .map(
                  (r) => `
              <button type="button" class="search-item" data-nav="${r.module}">
                <div style="min-width:0;">
                  <div style="font-size:13px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escapeHtml(r.title)}</div>
                  <div class="small-muted" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escapeHtml(r.subtitle)}</div>
                </div>
                <span class="badge-dark" style="font-size:10px;text-transform:uppercase;">${escapeHtml(r.type)}</span>
              </button>
            `
                )
                .join('')
            : '<p class="small-muted" style="padding:12px;text-align:center;">No matches found. Try Command Generator!</p>'
        }
      `;
      dd.classList.remove('hidden');
      document.getElementById('search-close-btn')?.addEventListener('click', hideSearchDropdown);
    }
  });

  document.addEventListener('submit', (e) => {
    const form = e.target;
    if (!(form instanceof HTMLFormElement)) return;
    e.preventDefault();

    if (form.id === 'cmd-form') {
      state.cmdPrompt = document.getElementById('cmd-prompt-input')?.value || '';
      const errBox = document.getElementById('cmd-error-box');
      try {
        state.cmdResult = generateCommand(state.cmdPrompt, state.activeDistroId);
        errBox?.classList.add('hidden');
        document.getElementById('cmd-output').innerHTML = renderCommandResultHtml(state.cmdResult, state.cmdPrompt);
        showToast('success', 'Command generated', `${state.cmdResult.distro.name} (${state.cmdResult.distro.packageManager.toUpperCase()})`);
      } catch (err) {
        if (errBox) {
          errBox.textContent = err.message;
          errBox.classList.remove('hidden');
        }
        showToast('error', 'Command error', err.message);
      }
    } else if (form.id === 'err-form') {
      state.errText = document.getElementById('err-textarea')?.value || '';
      const errBox = document.getElementById('err-error-box');
      try {
        state.errResult = decodeError(state.errText, state.activeDistroId);
        errBox?.classList.add('hidden');
        document.getElementById('err-output').innerHTML = renderErrorOutputHtml(state.errResult);
        showToast(state.errResult.matched ? 'success' : 'warning', state.errResult.title, `Analyzed for ${state.errResult.distro.name}`);
      } catch (err) {
        if (errBox) {
          errBox.textContent = err.message;
          errBox.classList.remove('hidden');
        }
        showToast('error', 'Error Decoder failed', err.message);
      }
    } else if (form.id === 'comm-form') {
      const title = document.getElementById('comm-title')?.value.trim() || '';
      const summary = document.getElementById('comm-summary')?.value.trim() || '';
      if (title.length < 4 || summary.length < 8) {
        showToast('error', 'Publish failed', 'Please provide a clear title and summary.');
        return;
      }
      const newPost = {
        id: `post-${state.communityPosts.length + 1}-${Date.now()}`,
        title,
        author: document.getElementById('comm-author')?.value.trim() || 'linux_buddy_user',
        distro: document.getElementById('comm-distro')?.value || state.activeDistroId,
        category: document.getElementById('comm-category')?.value || 'Tips & Fixes',
        votes: 1,
        createdAt: new Date().toISOString().slice(0, 10),
        summary,
        command: document.getElementById('comm-command')?.value.trim() || '',
        steps: ['Review the command and verify it matches your distribution.', 'Run in terminal and confirm expected output.'],
      };
      state.communityPosts = [newPost, ...state.communityPosts];
      lsSet(COMMUNITY_STORAGE_KEY, state.communityPosts);
      state.commComposerOpen = false;
      showToast('success', 'Solution published!', newPost.title);
      renderMain();
    }
  });

  document.getElementById('open-sidebar-btn')?.addEventListener('click', openMobileSidebar);
  document.getElementById('close-sidebar-btn')?.addEventListener('click', closeMobileSidebar);
  document.getElementById('mobile-overlay')?.addEventListener('click', closeMobileSidebar);

  document.getElementById('theme-toggle-btn')?.addEventListener('click', () => {
    state.darkMode = !state.darkMode;
    applyTheme();
    penguinReactToTheme(state.darkMode);
  });

  window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      document.getElementById('global-search-input')?.focus();
    }
  });

  window.addEventListener('popstate', () => {
    const next = resolveInitialRoute();
    state.activeModule = next.module;
    state.notFoundPath = next.notFoundPath;
    renderNav();
    renderMain();
  });

  let resizeDebounce = null;
  window.addEventListener('resize', () => {
    if (!pState.isMoving) {
      pState.pos = getCornerCoords(pState.corner);
      renderPenguinStage();
    }
    if (resizeDebounce) window.clearTimeout(resizeDebounce);
    resizeDebounce = window.setTimeout(() => {
      if (!pState.minimized && !pState.dragonActive) {
        pTriggerMood('peek', 600);
        pSay('Display resized! Adjusting my corner!', 2000);
      }
    }, 300);
  });

  window.addEventListener(
    'scroll',
    () => {
      if (!pState.minimized && !pState.isMoving && !pState.dragonActive) {
        pTriggerMood('peek', 420);
      }
    },
    { passive: true }
  );
}

function boot() {
  applyTheme();
  const globalSel = document.getElementById('global-distro-select');
  if (globalSel) globalSel.innerHTML = renderDistroSelectOptions(state.activeDistroId);

  renderNav();
  renderMain();
  renderPenguinStage();
  setupEventHandlers();

  window.setInterval(travelToNextCorner, 8000);

  window.setTimeout(() => {
    document.getElementById('page-loader')?.classList.add('hidden');
    document.getElementById('app-shell')?.classList.remove('hidden');
  }, 550);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}

})();
