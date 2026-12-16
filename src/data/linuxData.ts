// Verified Linux Buddy datasets for 100% client-side frontend-only execution.
import type { CommunityPost, Distro, DriverEntry, ErrorTemplate, LearningModule, LinuxPackage, PackageBundle, PopularCommand } from "../types";

export const DISTROS: Distro[] = [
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
export const PACKAGES: LinuxPackage[] = [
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
export const PACKAGE_BUNDLES: PackageBundle[] = [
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
export const ERROR_TEMPLATES: ErrorTemplate[] = [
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
export const DRIVERS: DriverEntry[] = [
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
export const LEARNING_MODULES: LearningModule[] = [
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
export const POPULAR_COMMANDS: PopularCommand[] = [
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
export const INITIAL_COMMUNITY_POSTS: CommunityPost[] = [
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
