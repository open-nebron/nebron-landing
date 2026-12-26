import Link from "next/link";
import {
  NEBRON_GITHUB_ORG,
  NEBRON_LOGIN_URL,
  NEBRON_STATUS_URL,
  NEBRON_WEB_URL,
} from "@/lib/downloads";

export default function LegalShell({
  badge,
  title,
  subtitle,
  updatedAt,
  active,
  children,
}: {
  badge: string;
  title: string;
  subtitle: string;
  updatedAt?: string;
  active: "privacy" | "terms" | "contact";
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-screen bg-[#08090d] text-white overflow-x-clip">
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-cyan-500/8 blur-[120px]" />
        <div className="absolute bottom-0 -right-40 h-[360px] w-[480px] rounded-full bg-indigo-500/8 blur-[120px]" />
      </div>

      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#08090d]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6 lg:px-8">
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
            <Link
              href="/downloads"
              className="rounded-lg px-3 py-1.5 hover:bg-white/5 hover:text-white"
            >
              Downloads
            </Link>
            <Link
              href="/privacy"
              className={`rounded-lg px-3 py-1.5 transition-colors ${
                active === "privacy"
                  ? "bg-white/10 text-cyan-300 font-semibold"
                  : "hover:bg-white/5 hover:text-white"
              }`}
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              className={`rounded-lg px-3 py-1.5 transition-colors ${
                active === "terms"
                  ? "bg-white/10 text-cyan-300 font-semibold"
                  : "hover:bg-white/5 hover:text-white"
              }`}
            >
              Terms
            </Link>
            <Link
              href="/contact"
              className={`rounded-lg px-3 py-1.5 transition-colors ${
                active === "contact"
                  ? "bg-white/10 text-cyan-300 font-semibold"
                  : "hover:bg-white/5 hover:text-white"
              }`}
            >
              Contact
            </Link>
          </nav>

          <div className="flex items-center gap-2">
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
              className="rounded-lg bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-950 hover:bg-slate-200 transition-colors"
            >
              Launch Web
            </a>
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pt-12 pb-20">
        <div className="border-b border-white/10 pb-8">
          <p className="text-xs font-mono uppercase tracking-widest text-cyan-400">{badge}</p>
          <h1 className="mt-3 text-3xl sm:text-5xl font-black tracking-tight text-white">
            {title}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-400 leading-relaxed max-w-2xl">
            {subtitle}
          </p>
          {updatedAt && (
            <p className="mt-3 text-xs font-mono text-slate-500">Last updated: {updatedAt}</p>
          )}
        </div>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-slate-300">{children}</div>

        <footer className="mt-16 border-t border-white/10 pt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <Link href="/downloads" className="hover:text-white transition-colors">
              Downloads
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
              href={NEBRON_STATUS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Status
            </a>
            <a
              href={NEBRON_GITHUB_ORG}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              GitHub
            </a>
          </div>
          <span>© 2026 Open Nebron · nebron@zenuxs.in</span>
        </footer>
      </main>
    </div>
  );
}
