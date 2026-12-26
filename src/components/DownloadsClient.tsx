"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  DEFAULT_RELEASE_NOTES,
  NEBRON_DESKTOP_RELEASES,
  NEBRON_DOWNLOADS,
  NEBRON_GITHUB_ORG,
  NEBRON_LOGIN_URL,
  NEBRON_STATUS_URL,
  NEBRON_WEB_URL,
  detectClientPlatform,
  fetchLiveDownloads,
  type PlatformCategory,
  type PlatformDownload,
  type PlatformId,
  type UpdateMode,
} from "@/lib/downloads";
import {
  CheckIcon,
  CopyIcon,
  DownloadIcon,
  ExternalIcon,
  PlatformIcon,
} from "./PlatformIcons";

type FilterTab = "all" | PlatformCategory;

const MODE_META: Record<UpdateMode, { label: string; cls: string }> = {
  auto: {
    label: "Auto-updates",
    cls: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
  },
  optional: {
    label: "Optional updates",
    cls: "border-cyan-500/30 bg-cyan-500/10 text-cyan-300",
  },
  force: {
    label: "Required update",
    cls: "border-rose-500/35 bg-rose-500/15 text-rose-300",
  },
  none: {
    label: "Stable release",
    cls: "border-white/15 bg-white/5 text-slate-300",
  },
};

export default function DownloadsClient() {
  const [platforms, setPlatforms] = useState<PlatformDownload[]>(NEBRON_DOWNLOADS);
  const [releaseNotes, setReleaseNotes] = useState<string[]>(DEFAULT_RELEASE_NOTES);
  const [releasesUrl, setReleasesUrl] = useState<string>(NEBRON_DESKTOP_RELEASES);
  const [isLive, setIsLive] = useState(false);
  const [detected, setDetected] = useState<PlatformId>("windows");
  const [activeTab, setActiveTab] = useState<FilterTab>("all");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [expandedHelp, setExpandedHelp] = useState<PlatformId | null>(null);

  useEffect(() => {
    const os = detectClientPlatform();
    setDetected(os);
    setExpandedHelp(os);

    let cancelled = false;
    fetchLiveDownloads().then((res) => {
      if (cancelled) return;
      setPlatforms(res.platforms);
      setReleaseNotes(res.releaseNotes);
      setReleasesUrl(res.releasesUrl);
      setIsLive(res.isLive);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const recommended = useMemo(
    () => platforms.find((p) => p.id === detected) || platforms[0],
    [platforms, detected]
  );

  const visiblePlatforms = useMemo(() => {
    if (activeTab === "all") return platforms;
    return platforms.filter((p) => p.category === activeTab);
  }, [platforms, activeTab]);

  const copyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 1800);
    } catch {
      // ignore clipboard failures
    }
  };

  const primaryAsset = recommended.assets[0];
  const secondaryAssets = recommended.assets.slice(1);
  const recMode = MODE_META[recommended.updateMode || "none"];

  return (
    <div className="relative min-h-screen bg-[#08090d] text-white overflow-x-clip">
      {/* Subtle Ambient Background */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[120px]" />
        <div className="absolute top-[40%] -right-40 h-[420px] w-[520px] rounded-full bg-indigo-500/10 blur-[130px]" />
        <div className="absolute bottom-0 -left-40 h-[360px] w-[460px] rounded-full bg-emerald-500/8 blur-[120px]" />
      </div>

      {/* Sticky Top Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#08090d]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2.5 group">
            <img
              src="/logo-icon.jpg"
              alt="Nebron"
              className="h-8 w-8 rounded-lg object-cover ring-1 ring-white/15"
            />
            <span className="text-lg font-bold tracking-widest text-white group-hover:text-cyan-300 transition-colors">
              NEBRON
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1 text-xs font-medium text-slate-300">
            <Link href="/" className="rounded-lg px-3 py-1.5 hover:bg-white/5 hover:text-white">
              Home
            </Link>
            <a
              href={releasesUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg px-3 py-1.5 hover:bg-white/5 hover:text-white"
            >
              Releases
            </a>
            <a
              href={NEBRON_STATUS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg px-3 py-1.5 hover:bg-white/5 hover:text-white"
            >
              Status
            </a>
            <a
              href={NEBRON_GITHUB_ORG}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg px-3 py-1.5 hover:bg-white/5 hover:text-white"
            >
              GitHub
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={NEBRON_LOGIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex rounded-lg border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-white/10 transition-colors"
            >
              Sign In
            </a>
            <a
              href={NEBRON_WEB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-950 hover:bg-slate-200 transition-colors"
            >
              Launch Web
              <ExternalIcon className="h-3 w-3" />
            </a>
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-12 pb-20">
        {/* Hero Section */}
        <section className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/25 bg-cyan-500/10 px-3.5 py-1 text-[11px] font-mono uppercase tracking-widest text-cyan-300">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isLive ? "bg-emerald-400" : "bg-cyan-400"
              }`}
            />
            {isLive ? "Live versions synced" : "Official Builds"}
          </div>
          <h1 className="mt-5 text-4xl sm:text-6xl font-black tracking-tight text-white leading-[1.06]">
            Download Nebron
            <span className="block bg-gradient-to-r from-cyan-300 via-sky-200 to-indigo-300 bg-clip-text text-transparent">
              for every screen.
            </span>
          </h1>
          <p className="mt-4 text-sm sm:text-base text-slate-400 leading-relaxed max-w-2xl mx-auto">
            Fast desktop clients for Windows, Linux &amp; macOS, native Android APK, and instant
            Web App — all synced in real time with per-platform update safety.
          </p>
        </section>

        {/* Auto-Detected Recommended Download Hero Card */}
        <section className="mt-10 rounded-3xl border border-white/15 bg-gradient-to-br from-white/[0.06] via-white/[0.03] to-transparent p-6 sm:p-8 shadow-2xl">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div
                className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-gradient-to-br ${recommended.accent} text-white`}
              >
                <PlatformIcon id={recommended.id} className="h-7 w-7" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300">
                    Recommended for your device
                  </span>
                  <span
                    className={`rounded-full border px-2 py-0.5 text-[10px] font-mono ${recMode.cls}`}
                  >
                    {recMode.label}
                  </span>
                </div>
                <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-white flex flex-wrap items-baseline gap-2.5">
                  <span>Nebron for {recommended.name}</span>
                  <span className="text-sm font-mono font-medium text-slate-400">
                    {recommended.version}
                  </span>
                </h2>
                <p className="mt-1.5 text-sm text-slate-400 max-w-xl">{recommended.subtitle}</p>
                <p className="mt-1 text-xs font-mono text-slate-500">{recommended.requirements}</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-2.5 shrink-0">
              {primaryAsset && (
                <a
                  href={primaryAsset.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-500/10 hover:bg-cyan-50 active:scale-[0.98] transition-all"
                >
                  <DownloadIcon className="h-4 w-4" />
                  <span>{primaryAsset.label}</span>
                  <span className="text-xs font-medium text-slate-600">
                    · {primaryAsset.meta.split("·")[0].trim()}
                  </span>
                </a>
              )}
              <div className="flex flex-wrap items-center justify-center lg:justify-end gap-2">
                {secondaryAssets.map((asset) => (
                  <a
                    key={asset.url}
                    href={asset.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-white/10 hover:text-white transition-colors"
                  >
                    {asset.label}
                  </a>
                ))}
                {primaryAsset && (
                  <button
                    type="button"
                    onClick={() => copyText("rec-" + recommended.id, primaryAsset.url)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-slate-300 hover:bg-white/10 hover:text-white transition-colors"
                  >
                    {copiedKey === "rec-" + recommended.id ? (
                      <>
                        <CheckIcon className="h-3.5 w-3.5 text-emerald-400" />
                        Copied
                      </>
                    ) : (
                      <>
                        <CopyIcon className="h-3.5 w-3.5" />
                        Copy link
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          </div>

          {recommended.installCommand && (
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/40 px-4 py-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="text-[10px] font-mono uppercase text-slate-500 shrink-0">
                  Quick install
                </span>
                <code className="truncate font-mono text-xs text-cyan-300">
                  {recommended.installCommand}
                </code>
              </div>
              <button
                type="button"
                onClick={() => copyText("cmd-rec", recommended.installCommand || "")}
                className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-slate-200 hover:bg-white/10"
              >
                {copiedKey === "cmd-rec" ? (
                  <>
                    <CheckIcon className="h-3 w-3 text-emerald-400" />
                    Copied
                  </>
                ) : (
                  <>
                    <CopyIcon className="h-3 w-3" />
                    Copy
                  </>
                )}
              </button>
            </div>
          )}
        </section>

        {/* Platform Filter Tabs */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] p-1">
            {(
              [
                { id: "all", label: `All (${platforms.length})` },
                { id: "desktop", label: "Desktop (3)" },
                { id: "mobile", label: "Mobile (1)" },
                { id: "web", label: "Web (1)" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  activeTab === tab.id
                    ? "bg-white text-slate-950 shadow-sm"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <a
            href={releasesUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-cyan-300 transition-colors"
          >
            Browse all desktop releases on GitHub
            <ExternalIcon className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Platform Cards Grid */}
        <section className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
          {visiblePlatforms.map((platform) => {
            const isRec = platform.id === detected;
            const modeMeta = MODE_META[platform.updateMode || "none"];
            const helpOpen = expandedHelp === platform.id;

            return (
              <article
                key={platform.id}
                className={`group rounded-2xl border p-6 flex flex-col justify-between gap-5 transition-all ${
                  isRec
                    ? "border-cyan-400/40 bg-gradient-to-br from-cyan-500/[0.07] to-white/[0.02]"
                    : "border-white/10 bg-white/[0.025] hover:border-white/20"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br ${platform.accent} text-white`}
                      >
                        <PlatformIcon id={platform.id} className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-lg font-bold text-white">{platform.name}</h3>
                          {isRec && (
                            <span className="rounded-full bg-cyan-500/20 px-2 py-0.5 text-[10px] font-mono uppercase text-cyan-300">
                              Yours
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] font-mono text-slate-500">
                          {platform.requirements}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-1 shrink-0">
                      <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[11px] font-mono text-cyan-300">
                        {platform.version}
                      </span>
                      <span
                        className={`rounded-full border px-2 py-0.5 text-[9px] font-mono uppercase ${modeMeta.cls}`}
                      >
                        {modeMeta.label}
                      </span>
                    </div>
                  </div>

                  <p className="mt-4 text-sm text-slate-400 leading-relaxed">
                    {platform.subtitle}
                  </p>
                </div>

                {/* Download Buttons */}
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-2">
                    {platform.assets.map((asset) => (
                      <div key={asset.url} className="inline-flex items-stretch">
                        <a
                          href={asset.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-2 rounded-l-xl px-4 py-2.5 text-xs font-semibold transition-all ${
                            asset.primary
                              ? "bg-white text-slate-950 hover:bg-slate-200"
                              : "border border-r-0 border-white/15 bg-white/5 text-white hover:bg-white/10"
                          }`}
                        >
                          <DownloadIcon className="h-3.5 w-3.5 shrink-0" />
                          <span className="flex flex-col leading-tight">
                            <span>{asset.label}</span>
                            <span
                              className={`text-[10px] font-normal ${
                                asset.primary ? "text-slate-600" : "text-slate-400"
                              }`}
                            >
                              {asset.meta}
                            </span>
                          </span>
                        </a>
                        <button
                          type="button"
                          title="Copy download link"
                          aria-label={`Copy link for ${platform.name} ${asset.label}`}
                          onClick={() => copyText(asset.url, asset.url)}
                          className={`inline-flex items-center justify-center rounded-r-xl px-2.5 transition-colors border-l ${
                            asset.primary
                              ? "bg-slate-100 border-slate-300 text-slate-700 hover:bg-slate-200"
                              : "border border-white/15 bg-white/[0.04] text-slate-400 hover:bg-white/10 hover:text-white"
                          }`}
                        >
                          {copiedKey === asset.url ? (
                            <CheckIcon className="h-3.5 w-3.5 text-emerald-500" />
                          ) : (
                            <CopyIcon className="h-3.5 w-3.5" />
                          )}
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Expandable Install Guide */}
                  <div className="border-t border-white/10 pt-3">
                    <button
                      type="button"
                      onClick={() => setExpandedHelp(helpOpen ? null : platform.id)}
                      className="flex w-full items-center justify-between text-xs font-medium text-slate-400 hover:text-white transition-colors"
                    >
                      <span>Install instructions</span>
                      <span className="font-mono text-[11px]">{helpOpen ? "−" : "+"}</span>
                    </button>
                    {helpOpen && (
                      <div className="mt-2.5 space-y-2">
                        <ol className="list-decimal list-inside space-y-1 text-xs text-slate-400 leading-relaxed">
                          {platform.installSteps.map((step, i) => (
                            <li key={i}>{step}</li>
                          ))}
                        </ol>
                        {platform.installCommand && (
                          <div className="flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-black/45 px-3 py-2">
                            <code className="truncate font-mono text-[11px] text-cyan-300">
                              {platform.installCommand}
                            </code>
                            <button
                              type="button"
                              onClick={() =>
                                copyText("cmd-" + platform.id, platform.installCommand || "")
                              }
                              className="text-[10px] font-mono text-slate-400 hover:text-white shrink-0"
                            >
                              {copiedKey === "cmd-" + platform.id ? "Copied" : "Copy"}
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </section>

        {/* Release Notes + Update System Info */}
        <section className="mt-12 grid grid-cols-1 lg:grid-cols-5 gap-5">
          <div className="lg:col-span-3 rounded-2xl border border-white/10 bg-white/[0.025] p-6">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-white">What&apos;s New</h2>
              <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] font-mono text-slate-300">
                Latest highlights
              </span>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              {releaseNotes.map((note, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-cyan-400 shrink-0" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 rounded-2xl border border-white/10 bg-white/[0.025] p-6 flex flex-col justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-white">Smart Update Policies</h2>
              <p className="mt-2 text-xs text-slate-400 leading-relaxed">
                Every desktop OS (Windows, Linux, macOS) and Android build has its own live
                update channel — optional prompts, skippable releases, or required security
                updates managed centrally.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2.5 text-[11px]">
              <div className="rounded-xl border border-white/10 bg-black/30 p-3">
                <p className="font-semibold text-white">Open Source</p>
                <p className="mt-0.5 text-slate-400">Auditable GitHub builds</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-black/30 p-3">
                <p className="font-semibold text-white">Zenuxs SSO</p>
                <p className="mt-0.5 text-slate-400">One login across apps</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-black/30 p-3">
                <p className="font-semibold text-white">Per-OS Control</p>
                <p className="mt-0.5 text-slate-400">Independent rollout</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-black/30 p-3">
                <p className="font-semibold text-white">Low Footprint</p>
                <p className="mt-0.5 text-slate-400">Rust + Tauri v2 (~4 MB)</p>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-14 border-t border-white/10 pt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/" className="hover:text-white transition-colors">
              ← Back to Home
            </Link>
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Contact Us
            </Link>
            <a
              href={releasesUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white underline underline-offset-4"
            >
              GitHub Releases
            </a>
            <a
              href={NEBRON_GITHUB_ORG}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white underline underline-offset-4"
            >
              open-nebron
            </a>
            <a
              href={NEBRON_STATUS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white underline underline-offset-4"
            >
              System Status
            </a>
          </div>
          <span>© 2026 Open Nebron · Built for speed</span>
        </footer>
      </main>
    </div>
  );
}
