export interface DownloadAsset {
  label: string;
  meta: string;
  url: string;
  primary?: boolean;
}

export interface PlatformDownload {
  id: 'web' | 'android' | 'windows' | 'linux' | 'macos';
  name: string;
  version: string;
  subtitle: string;
  assets: DownloadAsset[];
}

export const NEBRON_WEB_URL = 'https://app.nebron.live';
export const NEBRON_LOGIN_URL = 'https://app.nebron.live/login';
export const NEBRON_REGISTER_URL = 'https://app.nebron.live/register';
export const NEBRON_GITHUB_ORG = 'https://github.com/open-nebron';
export const NEBRON_DESKTOP_RELEASES = 'https://github.com/open-nebron/desktop-app/releases';
export const NEBRON_ANDROID_APK_URL = 'https://drive.zenuxs.in/s/3kiUNwBm7b46NoQ/download';

export const NEBRON_DOWNLOADS: PlatformDownload[] = [
  {
    id: 'web',
    name: 'Web App',
    version: 'Always Latest',
    subtitle: 'Instant access in any modern browser — no install needed.',
    assets: [
      { label: 'Launch Web App', meta: 'app.nebron.live', url: NEBRON_WEB_URL, primary: true },
      { label: 'Sign In', meta: 'Zenuxs SSO', url: NEBRON_LOGIN_URL },
    ],
  },
  {
    id: 'android',
    name: 'Android',
    version: 'v1.0.0',
    subtitle: 'Full mobile app with voice, reels, stories, and auto-contacts.',
    assets: [
      { label: 'Download APK', meta: '158 MB · Android 8+', url: NEBRON_ANDROID_APK_URL, primary: true },
    ],
  },
  {
    id: 'windows',
    name: 'Windows',
    version: 'v1.1.2',
    subtitle: 'Native-feeling desktop app with custom frameless titlebar & tray.',
    assets: [
      {
        label: 'Setup (.exe)',
        meta: '2.4 MB · x64',
        url: 'https://github.com/open-nebron/desktop-app/releases/download/v1.1.2/Nebron_1.1.2_x64-setup.exe',
        primary: true,
      },
      {
        label: 'Installer (.msi)',
        meta: '3.4 MB · x64',
        url: 'https://github.com/open-nebron/desktop-app/releases/download/v1.1.2/Nebron_1.1.2_x64_en-US.msi',
      },
    ],
  },
  {
    id: 'linux',
    name: 'Linux',
    version: 'v1.1.2',
    subtitle: 'Tauri v2 desktop build tuned for X11/Wayland & smooth scrolling.',
    assets: [
      {
        label: 'Debian / Ubuntu (.deb)',
        meta: '4.2 MB · amd64',
        url: 'https://github.com/open-nebron/desktop-app/releases/download/v1.1.2/Nebron_1.1.2_amd64.deb',
        primary: true,
      },
      {
        label: 'AppImage',
        meta: '79 MB · Universal',
        url: 'https://github.com/open-nebron/desktop-app/releases/download/v1.1.2/Nebron_1.1.2_amd64.AppImage',
      },
      {
        label: 'Fedora / RHEL (.rpm)',
        meta: '4.2 MB · x86_64',
        url: 'https://github.com/open-nebron/desktop-app/releases/download/v1.1.2/Nebron-1.1.2-1.x86_64.rpm',
      },
    ],
  },
  {
    id: 'macos',
    name: 'macOS',
    version: 'v1.1.0',
    subtitle: 'Universal binary for Apple Silicon (M1–M4) & Intel Macs.',
    assets: [
      {
        label: 'Universal (.dmg)',
        meta: '7.0 MB · arm64 + x64',
        url: 'https://github.com/open-nebron/desktop-app/releases/download/v1.1.0/Nebron_1.1.0_universal.dmg',
        primary: true,
      },
    ],
  },
];
