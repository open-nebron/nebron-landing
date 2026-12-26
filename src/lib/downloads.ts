export type PlatformId = "web" | "android" | "windows" | "linux" | "macos";
export type PlatformCategory = "web" | "mobile" | "desktop";
export type UpdateMode = "none" | "optional" | "force" | "auto";

export interface DownloadAsset {
  label: string;
  meta: string;
  url: string;
  primary?: boolean;
  ext?: string;
}

export interface PlatformDownload {
  id: PlatformId;
  category: PlatformCategory;
  name: string;
  version: string;
  minSupportedVersion?: string;
  updateMode?: UpdateMode;
  policySource?: "global" | "override";
  subtitle: string;
  requirements: string;
  installSteps: string[];
  installCommand?: string;
  assets: DownloadAsset[];
  releaseNotes?: string[];
  accent: string;
}

export interface LiveDownloadsPayload {
  platforms: PlatformDownload[];
  releaseNotes: string[];
  releasesUrl: string;
  updatedAt?: string;
  isLive: boolean;
}

export const NEBRON_WEB_URL = "https://app.nebron.live";
export const NEBRON_LOGIN_URL = "https://app.nebron.live/login";
export const NEBRON_REGISTER_URL = "https://app.nebron.live/register";
export const NEBRON_GITHUB_ORG = "https://github.com/open-nebron";
export const NEBRON_DESKTOP_RELEASES = "https://github.com/open-nebron/desktop-app/releases";
export const NEBRON_ANDROID_APK_URL = "https://drive.zenuxs.in/s/3kiUNwBm7b46NoQ/download";
export const NEBRON_STATUS_URL = "https://status.nebron.live";
export const NEBRON_ADMIN_API_URL = "https://admin-api.nebron.live";

export const NEBRON_DOWNLOADS: PlatformDownload[] = [
  {
    id: "windows",
    category: "desktop",
    name: "Windows",
    version: "v1.1.3",
    minSupportedVersion: "v1.0.0",
    updateMode: "optional",
    subtitle: "Fast desktop app with custom frameless titlebar, system tray, and voice hotkeys.",
    requirements: "Windows 10 / 11 (64-bit)",
    installSteps: [
      "Download the Setup (.exe) installer below.",
      "Run the installer — if Windows SmartScreen prompts, click More info → Run anyway.",
      "Sign in securely via Zenuxs SSO in your default browser.",
    ],
    assets: [
      {
        label: "Setup (.exe)",
        meta: "2.4 MB · x64",
        ext: ".exe",
        url: "https://github.com/open-nebron/desktop-app/releases/download/v1.1.3/Nebron_1.1.3_x64-setup.exe",
        primary: true,
      },
      {
        label: "Installer (.msi)",
        meta: "3.4 MB · x64",
        ext: ".msi",
        url: "https://github.com/open-nebron/desktop-app/releases/download/v1.1.3/Nebron_1.1.3_x64_en-US.msi",
      },
    ],
    accent: "from-sky-500/20 to-cyan-500/10",
  },
  {
    id: "linux",
    category: "desktop",
    name: "Linux",
    version: "v1.1.3",
    minSupportedVersion: "v1.0.0",
    updateMode: "optional",
    policySource: "override",
    subtitle: "Tauri v2 desktop build tuned for X11 & Wayland with WebRTC/LiveKit voice support.",
    requirements: "Ubuntu 22.04+, Debian 12+, Fedora 39+, Arch",
    installSteps: [
      "Ubuntu / Debian: download .deb and install via dpkg or apt.",
      "Portable AppImage: mark executable and launch anywhere.",
      "Fedora / RHEL: install the .rpm package directly.",
    ],
    installCommand: "sudo dpkg -i Nebron_1.1.3_amd64.deb",
    assets: [
      {
        label: "Debian / Ubuntu (.deb)",
        meta: "4.2 MB · amd64",
        ext: ".deb",
        url: "https://github.com/open-nebron/desktop-app/releases/download/v1.1.3/Nebron_1.1.3_amd64.deb",
        primary: true,
      },
      {
        label: "AppImage",
        meta: "79 MB · Universal",
        ext: ".AppImage",
        url: "https://github.com/open-nebron/desktop-app/releases/download/v1.1.3/Nebron_1.1.3_amd64.AppImage",
      },
      {
        label: "Fedora / RHEL (.rpm)",
        meta: "4.2 MB · x86_64",
        ext: ".rpm",
        url: "https://github.com/open-nebron/desktop-app/releases/download/v1.1.3/Nebron-1.1.3-1.x86_64.rpm",
      },
    ],
    accent: "from-emerald-500/20 to-teal-500/10",
  },
  {
    id: "macos",
    category: "desktop",
    name: "macOS",
    version: "v1.1.0",
    minSupportedVersion: "v1.0.0",
    updateMode: "optional",
    subtitle: "Universal binary compiled for both Apple Silicon (M1–M4) and Intel Macs.",
    requirements: "macOS 11 Big Sur or newer (arm64 + x64)",
    installSteps: [
      "Open the downloaded .dmg disk image.",
      "Drag Nebron into your Applications folder.",
      "If Gatekeeper asks on first launch, right-click Nebron → Open.",
    ],
    assets: [
      {
        label: "Universal (.dmg)",
        meta: "7.0 MB · arm64 + x64",
        ext: ".dmg",
        url: "https://github.com/open-nebron/desktop-app/releases/download/v1.1.0/Nebron_1.1.0_universal.dmg",
        primary: true,
      },
    ],
    accent: "from-indigo-500/20 to-violet-500/10",
  },
  {
    id: "android",
    category: "mobile",
    name: "Android",
    version: "v1.0.0",
    minSupportedVersion: "v1.0.0",
    updateMode: "none",
    subtitle: "Full mobile client with spatial voice, reels, stories, notifications, and Crystel.",
    requirements: "Android 8.0+ (ARM64 / ARMv7)",
    installSteps: [
      "Download the official APK from Zenuxs Drive.",
      "Allow Install from unknown sources when prompted by Android.",
      "Updates are pushed directly in-app (optional or forced via Admin config).",
    ],
    assets: [
      {
        label: "Download APK",
        meta: "158 MB · Android 8+",
        ext: ".apk",
        url: NEBRON_ANDROID_APK_URL,
        primary: true,
      },
    ],
    accent: "from-lime-500/20 to-emerald-500/10",
  },
  {
    id: "web",
    category: "web",
    name: "Web App",
    version: "Always Latest",
    updateMode: "auto",
    subtitle: "Instant zero-install access in any modern browser with IndexedDB offline caching.",
    requirements: "Chrome, Edge, Firefox, Safari, Brave, Opera",
    installSteps: [
      "Open app.nebron.live in your browser.",
      "Sign in with your Zenuxs account — zero downloads needed.",
      "Always runs the latest release automatically on reload.",
    ],
    assets: [
      {
        label: "Launch Web App",
        meta: "app.nebron.live",
        url: NEBRON_WEB_URL,
        primary: true,
      },
      {
        label: "Sign In",
        meta: "Zenuxs SSO",
        url: NEBRON_LOGIN_URL,
      },
    ],
    accent: "from-cyan-500/20 to-blue-500/10",
  },
];

export const DEFAULT_RELEASE_NOTES = [
  "Smoother Linux scrolling & viewport height fixes",
  "Faster hover and cursor response (disabled heavy desktop blur)",
  "Per-OS optional & force update system controlled from Admin Panel",
  "Persistent IndexedDB caching for instant chat and page switching",
];

function fmtVersion(v: unknown, fallback: string): string {
  const s = String(v || "").trim();
  if (!s) return fallback;
  return /^v/i.test(s) || s === "Always Latest" ? s : `v${s}`;
}

export function detectClientPlatform(): PlatformId {
  if (typeof navigator === "undefined") return "web";
  const ua = (navigator.userAgent || "").toLowerCase();
  const plat = ((navigator as { userAgentData?: { platform?: string } }).userAgentData?.platform || navigator.platform || "").toLowerCase();

  if (ua.includes("android")) return "android";
  if (plat.includes("win") || ua.includes("windows")) return "windows";
  if (plat.includes("mac") || ua.includes("mac os x")) return "macos";
  if (plat.includes("linux") || ua.includes("linux") || ua.includes("x11")) return "linux";
  return "web";
}

export async function fetchLiveDownloads(): Promise<LiveDownloadsPayload> {
  try {
    const res = await fetch(`${NEBRON_ADMIN_API_URL}/public/downloads`, {
      headers: { Accept: "application/json" },
      cache: "no-store",
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const p = data?.platforms || {};

    const merged = NEBRON_DOWNLOADS.map((base) => {
      const live = p[base.id];
      if (!live) return base;

      const assets = base.assets.map((asset, idx) => {
        if (base.id === "windows") {
          if (idx === 0 && live.downloadUrl) return { ...asset, url: live.downloadUrl };
          if (idx === 1 && live.altDownloadUrl) return { ...asset, url: live.altDownloadUrl };
        }
        if (base.id === "linux") {
          if (idx === 0 && live.downloadUrl) return { ...asset, url: live.downloadUrl };
          if (idx === 1 && live.altDownloadUrl) return { ...asset, url: live.altDownloadUrl };
          if (idx === 2 && live.rpmDownloadUrl) return { ...asset, url: live.rpmDownloadUrl };
        }
        if (base.id === "macos" && idx === 0 && live.downloadUrl) {
          return { ...asset, url: live.downloadUrl };
        }
        if (base.id === "android" && idx === 0 && live.downloadUrl) {
          return { ...asset, url: live.downloadUrl };
        }
        return asset;
      });

      const nextVer = fmtVersion(live.version, base.version);
      const installCommand =
        base.id === "linux" && nextVer.startsWith("v")
          ? `sudo dpkg -i Nebron_${nextVer.slice(1)}_amd64.deb`
          : base.installCommand;

      return {
        ...base,
        version: nextVer,
        minSupportedVersion: live.minSupportedVersion
          ? fmtVersion(live.minSupportedVersion, base.minSupportedVersion || "")
          : base.minSupportedVersion,
        updateMode: (live.mode || base.updateMode) as UpdateMode,
        policySource: live.source === "override" || live.source === "global" ? live.source : undefined,
        releaseNotes: Array.isArray(live.releaseNotes) ? live.releaseNotes : base.releaseNotes,
        installCommand,
        assets,
      };
    });

    return {
      platforms: merged,
      releaseNotes:
        Array.isArray(data?.releaseNotes) && data.releaseNotes.length > 0
          ? data.releaseNotes
          : DEFAULT_RELEASE_NOTES,
      releasesUrl: data?.releasesUrl || NEBRON_DESKTOP_RELEASES,
      updatedAt: data?.updatedAt,
      isLive: true,
    };
  } catch {
    return {
      platforms: NEBRON_DOWNLOADS,
      releaseNotes: DEFAULT_RELEASE_NOTES,
      releasesUrl: NEBRON_DESKTOP_RELEASES,
      isLive: false,
    };
  }
}
