import LegalShell from "@/components/LegalShell";
import CopyEmailButton from "@/components/CopyEmailButton";
import { NEBRON_GITHUB_ORG, NEBRON_STATUS_URL } from "@/lib/downloads";

export const metadata = {
  title: "Contact Us — Nebron",
  description: "Get in touch with the Nebron team at nebron@zenuxs.in for support, security, legal, or partnership inquiries.",
};

const TOPICS = [
  {
    title: "General Support",
    desc: "Account access, Zenuxs SSO login issues, Crystel plans, or bug reports on Web, Android, and Desktop.",
    subject: "Nebron Support Request",
  },
  {
    title: "Security & Vulnerability Reports",
    desc: "Found a security issue or bug in our APIs or clients? Please disclose responsibly so we can fix it quickly.",
    subject: "Security Report — Nebron",
  },
  {
    title: "Privacy, Legal & Appeals",
    desc: "Data deletion requests, copyright/DMCA notices, Terms inquiries, or moderation appeals.",
    subject: "Legal / Privacy Inquiry — Nebron",
  },
  {
    title: "Feedback & Partnerships",
    desc: "Feature ideas, community verification requests, bot developer inquiries, or collaborations.",
    subject: "Partnership / Feedback — Nebron",
  },
];

export default function ContactPage() {
  return (
    <LegalShell
      badge="Support"
      title="Contact Us"
      subtitle="Need help, spotted a bug, or have a question about Nebron? Reach us directly by email and we'll get back to you as soon as possible."
      active="contact"
    >
      {/* Primary Email Card */}
      <section className="rounded-3xl border border-cyan-500/30 bg-gradient-to-br from-cyan-500/[0.1] via-white/[0.03] to-transparent p-7 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-widest text-cyan-300">
            Official Email
          </p>
          <a
            href="mailto:nebron@zenuxs.in"
            className="mt-1 block text-2xl sm:text-3xl font-black tracking-tight text-white hover:text-cyan-200 transition-colors"
          >
            nebron@zenuxs.in
          </a>
          <p className="mt-2 text-xs text-slate-400">
            Please include your username and platform (Web / Android / Windows / Linux / macOS) for faster help.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <a
            href="mailto:nebron@zenuxs.in?subject=Nebron%20Support"
            className="rounded-xl bg-white px-5 py-2.5 text-xs font-bold text-slate-950 hover:bg-slate-200 transition-colors"
          >
            Send Email
          </a>
          <CopyEmailButton email="nebron@zenuxs.in" />
        </div>
      </section>

      {/* Topics Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {TOPICS.map((t) => (
          <a
            key={t.title}
            href={`mailto:nebron@zenuxs.in?subject=${encodeURIComponent(t.subject)}`}
            className="rounded-2xl border border-white/10 bg-white/[0.025] p-6 hover:border-white/25 hover:bg-white/[0.04] transition-all block"
          >
            <h2 className="text-base font-bold text-white">{t.title}</h2>
            <p className="mt-2 text-xs text-slate-400 leading-relaxed">{t.desc}</p>
            <p className="mt-4 text-xs font-mono text-cyan-300">nebron@zenuxs.in →</p>
          </a>
        ))}
      </section>

      {/* Quick Self-Serve Links */}
      <section className="rounded-2xl border border-white/10 bg-white/[0.025] p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-sm font-bold text-white">Looking for live status or open-source issues?</h2>
          <p className="mt-1 text-xs text-slate-400">
            Check real-time service uptime or report bugs directly on GitHub.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href={NEBRON_STATUS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-white/10 transition-colors"
          >
            System Status
          </a>
          <a
            href={NEBRON_GITHUB_ORG}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-white/10 transition-colors"
          >
            GitHub Org
          </a>
        </div>
      </section>
    </LegalShell>
  );
}
