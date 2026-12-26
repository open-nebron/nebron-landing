"use client";

import { useEffect } from "react";
import Link from "next/link";
import { NEBRON_DESKTOP_RELEASES, NEBRON_DOWNLOADS } from "@/lib/downloads";

interface DownloadsModalProps {
  open: boolean;
  onClose: () => void;
}

export default function DownloadsModal({ open, onClose }: DownloadsModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
      onClick={onClose}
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
              All Platforms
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
          {NEBRON_DOWNLOADS.map((platform) => (
            <div
              key={platform.id}
              className="rounded-xl border border-white/10 bg-white/[0.03] p-5 flex flex-col justify-between gap-4 hover:border-white/25 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-bold text-white">{platform.name}</h3>
                  <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[11px] font-mono text-cyan-300">
                    {platform.version}
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-slate-400 leading-relaxed">
                  {platform.subtitle}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {platform.assets.map((asset) => (
                  <a
                    key={asset.url}
                    href={asset.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex flex-col items-start rounded-lg px-3.5 py-2 text-xs font-semibold transition-all ${
                      asset.primary
                        ? "bg-white text-slate-950 hover:bg-slate-200"
                        : "border border-white/15 bg-white/5 text-white hover:bg-white/10"
                    }`}
                  >
                    <span>{asset.label}</span>
                    <span
                      className={`text-[10px] font-normal ${
                        asset.primary ? "text-slate-600" : "text-slate-400"
                      }`}
                    >
                      {asset.meta}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-xs text-slate-400">
          <div className="flex items-center gap-4">
            <a
              href={NEBRON_DESKTOP_RELEASES}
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
