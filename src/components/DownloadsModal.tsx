"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  NEBRON_DESKTOP_RELEASES,
  NEBRON_DOWNLOADS,
  detectClientPlatform,
  fetchLiveDownloads,
  type PlatformDownload,
  type PlatformId,
} from "@/lib/downloads";
import { CheckIcon, CopyIcon, DownloadIcon, PlatformIcon } from "./PlatformIcons";

interface DownloadsModalProps {
  open: boolean;
  onClose: () => void;
}

export default function DownloadsModal({ open, onClose }: DownloadsModalProps) {
  const [platforms, setPlatforms] = useState<PlatformDownload[]>(NEBRON_DOWNLOADS);
  const [releasesUrl, setReleasesUrl] = useState(NEBRON_DESKTOP_RELEASES);
  const [detected, setDetected] = useState<PlatformId>("windows");
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setDetected(detectClientPlatform());
    fetchLiveDownloads().then((res) => {
      setPlatforms(res.platforms);
      setReleasesUrl(res.releasesUrl);
    });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const ordered = useMemo(() => {
    const rec = platforms.find((p) => p.id === detected);
    if (!rec) return platforms;
    return [rec, ...platforms.filter((p) => p.id !== detected)];
  }, [platforms, detected]);

  if (!open) return null;

  const copyLink = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedUrl(url);
      setTimeout(() => setCopiedUrl((p) => (p === url ? null : p)), 1600);
    } catch {
      // ignore
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
      onClick={onClose}
      onWheel={(e) => e.stopPropagation()}
      role="dialog"
      aria-modal="true"
      aria-label="Download Nebron"
    >
      <div
        className="w-full max-w-4xl max-h-[88vh] overflow-y-auto rounded-2xl border border-white/15 bg-[#0c0e14] p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-cyan-400">
              All Platforms · Auto-detected
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Get Nebron Everywhere
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Web, Android, Windows, Linux, and macOS — always synced with your Zenuxs account.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close downloads"
            className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-slate-300 hover:bg-white/10 hover:text-white transition-colors"
          >
            ✕
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {ordered.map((platform) => {
            const isRec = platform.id === detected;
            return (
              <div
                key={platform.id}
                className={`rounded-xl border p-5 flex flex-col justify-between gap-4 transition-colors ${
                  isRec
                    ? "border-cyan-400/45 bg-gradient-to-br from-cyan-500/[0.08] to-white/[0.02] md:col-span-2"
                    : "border-white/10 bg-white/[0.03] hover:border-white/25"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div
                        className={`flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-gradient-to-br ${platform.accent} text-white`}
                      >
                        <PlatformIcon id={platform.id} className="h-4.5 w-4.5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-base font-bold text-white">{platform.name}</h3>
                          {isRec && (
                            <span className="rounded-full bg-cyan-500/20 px-2 py-0.5 text-[10px] font-mono uppercase text-cyan-300">
                              Recommended
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] font-mono text-slate-500">
                          {platform.requirements}
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[11px] font-mono text-cyan-300">
                      {platform.version}
                    </span>
                  </div>
                  <p className="mt-2.5 text-xs text-slate-400 leading-relaxed">
                    {platform.subtitle}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {platform.assets.map((asset) => (
                    <div key={asset.url} className="inline-flex items-stretch">
                      <a
                        href={asset.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1.5 rounded-l-lg px-3.5 py-2 text-xs font-semibold transition-all ${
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
                        title="Copy link"
                        onClick={() => copyLink(asset.url)}
                        className={`inline-flex items-center justify-center rounded-r-lg px-2 border-l transition-colors ${
                          asset.primary
                            ? "bg-slate-100 border-slate-300 text-slate-700 hover:bg-slate-200"
                            : "border border-white/15 bg-white/[0.04] text-slate-400 hover:bg-white/10 hover:text-white"
                        }`}
                      >
                        {copiedUrl === asset.url ? (
                          <CheckIcon className="h-3 w-3 text-emerald-500" />
                        ) : (
                          <CopyIcon className="h-3 w-3" />
                        )}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-xs text-slate-400">
          <div className="flex items-center gap-4">
            <a
              href={releasesUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-300 hover:text-white underline underline-offset-4"
            >
              All Releases on GitHub →
            </a>
            <Link
              href="/downloads"
              onClick={onClose}
              className="text-cyan-400 hover:text-cyan-300 underline underline-offset-4"
            >
              Open full Downloads page
            </Link>
          </div>
          <span>Open source · Signed in with Zenuxs</span>
        </div>
      </div>
    </div>
  );
}
