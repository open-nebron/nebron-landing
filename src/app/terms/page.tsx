import LegalShell from "@/components/LegalShell";

export const metadata = {
  title: "Terms of Service — Nebron",
  description: "Terms and conditions for using Nebron Web, Mobile, Desktop, Spaces, Bots, and Zenuxs integrations.",
};

const SECTIONS = [
  {
    title: "1. Acceptance of Terms",
    body: [
      "By accessing or using Nebron (including app.nebron.live, nebron.live, our Android app, desktop apps, and APIs), you agree to be bound by these Terms of Service and our Privacy Policy.",
    ],
  },
  {
    title: "2. Accounts & Security",
    bullets: [
      "You sign in using a Zenuxs account and are responsible for keeping your credentials and devices secure.",
      "Do not impersonate other people, brands, or Nebron staff, or create accounts for spam or automated abuse.",
      "You must be at least 13 years old (or the minimum age required in your jurisdiction) to use Nebron.",
    ],
  },
  {
    title: "3. Acceptable Use",
    bullets: [
      "Do not upload or share illegal content, malware, phishing links, harassment, hate speech, non-consensual explicit media, or content that infringes others' intellectual property.",
      "Do not attempt to disrupt, reverse-engineer, scrape, rate-limit bypass, or exploit Nebron services, bots, or voice servers.",
      "Space owners and moderators are responsible for managing their communities within these Terms.",
    ],
  },
  {
    title: "4. User Content & Licenses",
    body: [
      "You retain ownership of the content you post, upload, or send on Nebron. To operate the service, you grant Nebron a limited, non-exclusive, worldwide license to host, store, cache, encode, and display your content solely as needed to deliver the platform features you use.",
    ],
  },
  {
    title: "5. Crystel Plans & Zenuxs Wallet",
    body: [
      "Optional premium tiers (such as Crystel Lite and Crystel) and associated storage boosts (e.g., Zenuxs Drive) may be purchased via your Zenuxs Hub wallet. Plan features, limits, and pricing are configurable and may be updated with advance notice where required.",
    ],
  },
  {
    title: "6. Bots & Third-Party Integrations",
    body: [
      "Developers using the Nebron Bot SDK and Gateway must comply with rate limits, respect user privacy, and avoid unsolicited spam. We may disable or remove bots that violate these Terms.",
    ],
  },
  {
    title: "7. Moderation & Termination",
    body: [
      "We reserve the right to remove content, restrict features, or suspend/ban accounts that violate these Terms or pose a risk to the community or infrastructure. You can appeal moderation actions by contacting nebron@zenuxs.in.",
    ],
  },
  {
    title: "8. Software Updates & Availability",
    body: [
      "Nebron is provided \"as is\" without warranties of uninterrupted availability. For security and compatibility, certain desktop and mobile versions may display optional or required (forced) update notices.",
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalShell
      badge="Legal"
      title="Terms of Service"
      subtitle="The rules and expectations for using Nebron across Web, Android, Desktop, Spaces, and Developer APIs."
      updatedAt="December 26, 2026"
      active="terms"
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
        <h2 className="text-base font-bold text-white">Questions or Appeals?</h2>
        <p className="mt-1.5 text-slate-300">
          Contact us anytime at{" "}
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
