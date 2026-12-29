import Image from "next/image";
import Link from "next/link";
import { NEBRON_GITHUB_ORG, NEBRON_LOGIN_URL, NEBRON_STATUS_URL, NEBRON_WEB_URL } from "@/lib/downloads";
import { ExternalIcon } from "./PlatformIcons";

function Brand() {
  return <Link href="/" className="brand"><Image src="/logo-icon.jpg" width={40} height={40} alt="" />Nebron</Link>;
}

export function Header({ downloads = false }: { downloads?: boolean }) {
  return <header className="mast frame">
    <Brand />
    <nav aria-label="Main">
      <Link href="/#features">Features</Link>
      <Link href="/downloads" aria-current={downloads ? "page" : undefined}>Downloads</Link>
      <Link href="/#faq">FAQ</Link>
      <a href={NEBRON_GITHUB_ORG}>GitHub <ExternalIcon /></a>
    </nav>
    <div className="mast-actions">
      <a href={NEBRON_LOGIN_URL}>Sign in</a>
      <a className="pill small" href={NEBRON_WEB_URL}>Open Nebron <ExternalIcon /></a>
    </div>
  </header>;
}

export function Foot() {
  return <footer className="frame endcap">
    <Brand />
    <nav aria-label="Footer">
      <Link href="/downloads">Downloads</Link>
      <a href={NEBRON_STATUS_URL}>Status</a>
      <Link href="/contact">Contact</Link>
      <Link href="/privacy">Privacy</Link>
      <Link href="/terms">Terms</Link>
    </nav>
    <span>© 2026 Nebron</span>
  </footer>;
}

export function Wave() {
  return <span className="signal" aria-hidden="true">{[7,13,22,14,8,18,12,6].map((height,i) =>
    <i key={i} style={{height, animationDelay: i * -0.24 + "s"}} />)}</span>;
}
