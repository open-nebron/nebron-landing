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
    version: "v1.2.1",
    minSupportedVersion: "v1.0.0",
    updateMode: "optional",
    subtitle: "Stay in the conversation from your system tray. Use global shortcuts to mute your microphone or jump between chats.",
    requirements: "Windows 10 / 11 (64-bit)",
    installSteps: [
      "Choose Setup for a personal install, or MSI for a managed installation.",
      "Open the installer and follow the setup prompts.",
      "Sign in securely via Zenuxs SSO in your default browser.",
    ],
    assets: [
      {
        label: "Setup (.exe)",
        meta: "4.9 MB · x64",
        ext: ".exe",
        url: "https://github.com/open-nebron/desktop-app/releases/download/v1.2.1/Nebron_1.2.1_x64-setup.exe",
        primary: true,
      },
      {
        label: "Installer (.msi)",
        meta: "6.4 MB · x64",
        ext: ".msi",
        url: "https://github.com/open-nebron/desktop-app/releases/download/v1.2.1/Nebron_1.2.1_x64_en-US.msi",
      },
    ],
    accent: "from-sky-500/20 to-cyan-500/10",
  },
  {
    id: "linux",
    category: "desktop",
    name: "Linux",
    version: "v1.2.1",
    minSupportedVersion: "v1.0.0",
    updateMode: "optional",
    policySource: "override",
    subtitle: "Join voice rooms, share your screen and use push-to-talk with the Chromium desktop app.",
    requirements: "64-bit Linux · Debian, Ubuntu or AppImage",
    installSteps: [
      "On Debian or Ubuntu, open the .deb with your software installer.",
      "For the portable AppImage, enable execution under File Properties → Permissions.",
      "Launch Nebron and sign in with your Zenuxs account.",
    ],
    installCommand: "sudo dpkg -i Nebron_1.2.1_amd64.deb",
    assets: [
      {
        label: "Debian / Ubuntu (.deb)",
        meta: "88.4 MB · amd64",
        ext: ".deb",
        url: "https://github.com/open-nebron/desktop-app/releases/download/v1.2.1/Nebron_1.2.1_amd64.deb",
        primary: true,
      },
      {
        label: "AppImage",
        meta: "112.7 MB · x86_64",
        ext: ".AppImage",
        url: "https://github.com/open-nebron/desktop-app/releases/download/v1.2.1/Nebron_1.2.1_x86_64.AppImage",
      },
    ],
    accent: "from-emerald-500/20 to-teal-500/10",
  },
  {
    id: "macos",
    category: "desktop",
    name: "macOS",
    version: "v1.2.1",
    minSupportedVersion: "v1.0.0",
    updateMode: "optional",
    subtitle: "One installer for Apple silicon and Intel Macs, with native notifications and desktop shortcuts.",
    requirements: "macOS 11 Big Sur or newer (arm64 + x64)",
    installSteps: [
      "Open the downloaded .dmg disk image.",
      "Drag Nebron into your Applications folder.",
      "Launch Nebron from Applications and sign in.",
    ],
    assets: [
      {
        label: "Universal (.dmg)",
        meta: "9.7 MB · arm64 + x64",
        ext: ".dmg",
        url: "https://github.com/open-nebron/desktop-app/releases/download/v1.2.1/Nebron_1.2.1_universal.dmg",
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
    subtitle: "Keep up with group chats, check your notifications and watch reels on the go.",
    requirements: "Android 8.0+ (ARM64 / ARMv7)",
    installSteps: [
      "Download the official APK from Zenuxs Drive.",
      "Open the downloaded APK and follow the Android installation prompts.",
      "Open Nebron and sign in to find your Spaces and messages.",
    ],
    assets: [
      {
        label: "Download APK",
        meta: "165 MB · Android 8+",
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
    subtitle: "Join conversations in a browser on your laptop, phone or tablet. No installer required.",
    requirements: "Chrome, Edge, Firefox, Safari, Brave, Opera",
    installSteps: [
      "Open app.nebron.live in your browser.",
      "Sign in with your Zenuxs account.",
      "Allow microphone access when you join a voice room.",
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
  "Automatic game detection with per-game visibility settings",
  "Desktop update prompts wait until calls finish",
  "Chromium voice and screen sharing on Linux",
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
  if (/iphone|ipad|ipod/.test(ua) || (plat.includes("mac") && navigator.maxTouchPoints > 1)) return "web";
  if (plat.includes("mac") || ua.includes("mac os x")) return "macos";
  if (plat.includes("linux") || ua.includes("linux") || ua.includes("x11")) return "linux";
  return "web";
}

function newer(tag: string, current: string) {
  if (!/^v?\d+\.\d+\.\d+$/.test(tag)) return false;
  return tag.replace(/^v/, "").localeCompare(current.replace(/^v/, ""), "en", { numeric: true }) > 0;
}

type ReleaseAsset = { name: string; size: number; state: string };
export async function latestDesktop(platforms: PlatformDownload[]) {
  const res = await fetch("https://api.github.com/repos/open-nebron/desktop-app/releases/latest", {
    signal: AbortSignal.timeout(5000),
  });
  if (!res.ok) return platforms;
  const { tag_name: tag, assets } = await res.json() as { tag_name: string; assets: ReleaseAsset[] };
  const desktops = NEBRON_DOWNLOADS.filter(p => p.category === "desktop");
  if (!/^v\d+\.\d+\.\d+$/.test(tag) || !Array.isArray(assets)) return platforms;
  const version = tag.slice(1);
  const fileFor = (asset: DownloadAsset, base: PlatformDownload) => {
    const name = asset.url.split("/").pop()?.replace(base.version.slice(1), version);
    return assets.find(a => a.name === name && a.state === "uploaded" && a.size > 0);
  };
  // GitHub publishes installers independently. Wait until the full set exists.
  if (!desktops.every(p => p.assets.every(a => fileFor(a, p)))) return platforms;
  return platforms.map(p => {
    const base = desktops.find(d => d.id === p.id);
    if (!base || !newer(tag, p.version)) return p;
    return {
      ...p, version: tag,
      assets: base.assets.map(asset => {
        const file = fileFor(asset, base)!;
        return {
          ...asset, url: NEBRON_DESKTOP_RELEASES + "/download/" + tag + "/" + file.name,
          meta: asset.meta.replace(/^[\d.]+ MB/, (file.size / 1e6).toFixed(1) + " MB"),
        };
      }),
    };
  });
}

export async function fetchLiveDownloads(): Promise<LiveDownloadsPayload> {
  try {
    const res = await fetch(`${NEBRON_ADMIN_API_URL}/public/downloads`, {
      headers: { Accept: "application/json" },
      cache: "no-store",
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const p = data?.platforms || {};

    const merged = NEBRON_DOWNLOADS.map((base) => {
      const live = p[base.id];
      if (!live) return base;
      // The admin feed may lag behind a published installer.
      if (base.category === "desktop" && !newer(live.version, base.version)) return base;

      const assets = base.assets.map((asset, idx) => {
        if (base.id === "windows") {
          if (idx === 0 && live.downloadUrl) return { ...asset, url: live.downloadUrl };
          if (idx === 1 && live.altDownloadUrl) return { ...asset, url: live.altDownloadUrl };
        }
        if (base.id === "linux") {
          if (idx === 0 && live.downloadUrl) return { ...asset, url: live.downloadUrl };
          if (idx === 1 && live.altDownloadUrl) return { ...asset, url: live.altDownloadUrl };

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
