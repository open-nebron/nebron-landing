import LegalShell from "@/components/LegalShell";

export const metadata = {
  title: "Privacy Policy — Nebron",
  description: "How Nebron collects, encrypts, uses, and protects your information across Web, Mobile, and Desktop.",
};

const SECTIONS = [
  {
    title: "1. Who We Are",
    body: [
      "Nebron (nebron.live / app.nebron.live) is a real-time communication and community platform operated as part of the Zenuxs ecosystem. This Privacy Policy explains how we handle personal information across our Web App, Android App, and Desktop clients (Windows, Linux, macOS).",
    ],
  },
  {
    title: "2. Information We Collect",
    bullets: [
      "Account information: your Zenuxs account identifier, username, display name, email address, avatar, bio, and authentication tokens.",
      "Content you create: posts, reels, stories, space messages, group messages, direct messages, comments, reactions, and uploaded media.",
      "Voice & video sessions: temporary session signaling metadata required to connect you to LiveKit voice rooms and calls. We do not record voice or video calls by default.",
      "Device & diagnostics data: app platform (web, android, windows, linux, macos), app version (used to check optional or required updates), IP address, and basic error/performance logs.",
    ],
  },
  {
    title: "3. Encryption & Local Storage",
    bullets: [
      "Direct messages that use end-to-end encryption (E2EE) are encrypted on your device before transmission.",
      "Our web and desktop clients use local browser storage and IndexedDB to cache recent chats, spaces, and profiles for faster loading and offline resilience.",
      "We do not sell your personal information to advertisers or third-party data brokers.",
    ],
  },
  {
    title: "4. How We Use Information",
    bullets: [
      "To authenticate you via Zenuxs Single Sign-On (SSO) and operate Nebron features.",
      "To deliver messages, notifications, voice/video calls, and community Spaces.",
      "To personalize feeds (e.g., For You recommendations) and keep the platform safe from spam and abuse.",
      "To deliver app updates (including optional or required security updates) on mobile and desktop.",
      "To respond to support requests sent to nebron@zenuxs.in.",
    ],
  },
  {
    title: "5. Sharing & Infrastructure",
    body: [
      "We share data only with the infrastructure services strictly necessary to run Nebron (authentication via Zenuxs, object storage for uploaded media, real-time messaging/voice servers, and system monitoring) or when required by law.",
    ],
  },
  {
    title: "6. Data Retention & Your Rights",
    bullets: [
      "You can edit your profile, delete your posts/stories/reels, and leave spaces at any time from the app.",
      "You may request access to, correction of, or deletion of your account data by emailing nebron@zenuxs.in from your registered email address.",
      "Stories automatically expire according to platform TTL settings (default 24 hours).",
    ],
  },
  {
    title: "7. Children's Privacy",
    body: [
      "Nebron is not intended for children under 13 years of age. If you believe a child has created an account without consent, please contact us at nebron@zenuxs.in so we can review and remove it.",
    ],
  },
  {
    title: "8. Changes to This Policy",
    body: [
      "We may update this Privacy Policy as Nebron evolves. Material changes will be reflected by updating the date at the top of this page.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <LegalShell
      badge="Legal"
      title="Privacy Policy"
      subtitle="Clear, plain-English details on how Nebron handles your account, messages, media, and device information."
      updatedAt="December 26, 2026"
      active="privacy"
    >
      {SECTIONS.map((s) => (
        <section
          key={s.title}
          className="rounded-2xl border border-white/10 bg-white/[0.025] p-6 space-y-3"
        >
          <h2 className="text-lg font-bold text-white">{s.title}</h2>
          {s.body?.map((p, i) => (
            <p key={i} className="text-slate-300 leading-relaxed">
              {p}
            </p>
          ))}
          {s.bullets && (
            <ul className="list-disc list-inside space-y-1.5 text-slate-300">
              {s.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          )}
        </section>
      ))}

      <section className="rounded-2xl border border-cyan-500/25 bg-cyan-500/[0.06] p-6">
        <h2 className="text-base font-bold text-white">Privacy Questions?</h2>
        <p className="mt-1.5 text-slate-300">
          Reach our privacy &amp; support team anytime at{" "}
          <a
            href="mailto:nebron@zenuxs.in"
            className="font-mono text-cyan-300 underline underline-offset-4 hover:text-cyan-200"
          >
            nebron@zenuxs.in
          </a>
          .
        </p>
      </section>
    </LegalShell>
  );
}
