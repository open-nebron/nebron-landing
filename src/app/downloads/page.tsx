import Link from "next/link";
import {
  NEBRON_DESKTOP_RELEASES,
  NEBRON_DOWNLOADS,
  NEBRON_GITHUB_ORG,
  NEBRON_WEB_URL,
} from "@/lib/downloads";

export const metadata = {
  title: "Download Nebron — Web, Android, Windows, Linux & macOS",
  description:
    "Download Nebron for Windows (.exe, .msi), Linux (.deb, .AppImage, .rpm), macOS (.dmg), Android (.apk), or launch the Web App instantly.",
};

export default function DownloadsPage() {
  return (
    <main className="min-h-screen bg-[#08090d] text-white px-4 sm:px-6 lg:px-8 py-16">
      <div className="mx-auto max-w-5xl">
        <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-6">
          <Link href="/" className="flex items-center gap-2.5 group">
            <img
              src="/logo-icon.jpg"
              alt="Nebron"
              className="h-8 w-8 rounded-lg object-cover ring-1 ring-white/15"
            />
            <span className="text-lg font-bold tracking-widest text-white group-hover:text-slate-200">
              NEBRON
            </span>
          </Link>
          <a
            href={NEBRON_WEB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-white px-4 py-1.5 text-xs font-semibold text-slate-950 hover:bg-slate-200 transition-colors"
          >
            Launch Web App
          </a>
        </div>

        <div className="mt-12 text-center max-w-2xl mx-auto">
          <p className="text-xs font-mono uppercase tracking-widest text-cyan-400">
            Official Downloads
          </p>
          <h1 className="mt-3 text-4xl sm:text-5xl font-black tracking-tight">
            Nebron on every device
          </h1>
          <p className="mt-4 text-sm sm:text-base text-slate-400">
            Choose your platform below. All builds connect seamlessly with your Zenuxs account.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-5">
          {NEBRON_DOWNLOADS.map((platform) => (
            <section
              key={platform.id}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 flex flex-col justify-between gap-5"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-xl font-bold text-white">{platform.name}</h2>
                  <span className="rounded-full border border-white/15 bg-white/5 px-3 py-0.5 text-xs font-mono text-cyan-300">
                    {platform.version}
                  </span>
                </div>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                  {platform.subtitle}
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {platform.assets.map((asset) => (
                  <a
                    key={asset.url}
                    href={asset.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex flex-col items-start rounded-xl px-4 py-2.5 text-xs font-semibold transition-all ${
                      asset.primary
                        ? "bg-white text-slate-950 hover:bg-slate-200"
                        : "border border-white/15 bg-white/5 text-white hover:bg-white/10"
                    }`}
                  >
                    <span>{asset.label}</span>
                    <span
                      className={`text-[11px] font-normal ${
                        asset.primary ? "text-slate-600" : "text-slate-400"
                      }`}
                    >
                      {asset.meta}
                    </span>
                  </a>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-5">
            <a
              href={NEBRON_DESKTOP_RELEASES}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white underline underline-offset-4"
            >
              GitHub Desktop Releases
            </a>
            <a
              href={NEBRON_GITHUB_ORG}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white underline underline-offset-4"
            >
              open-nebron on GitHub
            </a>
            <Link href="/" className="hover:text-white">
              ← Back to Home
            </Link>
          </div>
          <span>© 2026 Open Nebron · Open Source</span>
        </div>
      </div>
    </main>
  );
}
