import Image from "next/image";
import Link from "next/link";
import { Header, Foot, Wave } from "@/components/SiteChrome";
import { DownloadIcon, ExternalIcon, PlatformIcon } from "@/components/PlatformIcons";
import { NEBRON_DOWNLOADS, NEBRON_WEB_URL, NEBRON_REGISTER_URL } from "@/lib/downloads";
import Tour from "@/components/Tour";

const questions = [
  ["Can I use Nebron without installing it?", "Yes. Open Nebron in your browser and sign in with your Zenuxs account. You can message friends, join Spaces and hop into voice channels from the web."],
  ["What is a Space?", "A Space is a home for a group. Set up channels for separate conversations, create voice rooms, invite people and choose what members can do with roles and permissions."],
  ["What can my friends see when I play?", "Game detection is optional in the desktop app. Under Settings → Connections → Games, turn on detection and choose who sees your activity. You can hide individual games or pause sharing for everyone."],
  ["Can I use the same account on my phone and laptop?", "Yes. Sign in with the same account on Android, desktop or the web to find your conversations and Spaces. On iPhone and iPad, use the web app."],
];

export default function Home() {
  return <div className="site">
    <div className="panorama">
      <div className="sky"><Image src="/summit.png" alt="" fill preload sizes="(max-width: 760px) 200vw, 115vw" /></div>
      <Header />
      <main className="frame intro">
        <div className="pitch">
          <Link href="/downloads" className="badge-link"><span>NEW</span> Game activity on desktop <b>→</b></Link>
          <h1>Your people.<br /><em>Your space.</em></h1>
          <p>Chat with friends, jump into voice, and build a Space for the things you love. All in one place.</p>
          <div className="actions">
            <Link className="pill primary" href="/downloads"><DownloadIcon className="size-5" /> Download Nebron</Link>
            <a className="pill ghost" href={NEBRON_WEB_URL}>Open in browser <ExternalIcon /></a>
          </div>
        </div>
        <div className="radio-tag" aria-hidden="true"><Wave /> Campfire <span>•</span> 2 in voice</div>
      </main>
    </div>
    <div className="platform-strip">
      <div className="frame">
        <span className="overline">Available on</span>
        {NEBRON_DOWNLOADS.map(p => <Link key={p.id} href={p.id === "web" ? NEBRON_WEB_URL : "/downloads#" + p.id}>
          <PlatformIcon id={p.id} className="size-5" />{p.id === "web" ? "Web" : p.name}
        </Link>)}
      </div>
    </div>
    <Tour />
    <section className="frame questions" id="faq">
      <div><span className="overline">FAQ</span><h2>Good to know.</h2><Link href="/contact">Contact us →</Link></div>
      <div>{questions.map(([q, answer]) => <details key={q}><summary>{q}</summary><p>{answer}</p></details>)}</div>
    </section>
    <section className="closing frame">
      <h2>Bring your people.</h2>
      <div className="actions"><a href={NEBRON_REGISTER_URL} className="pill primary">Create an account <ExternalIcon /></a>
      <Link href="/downloads" className="pill ghost">Get the app</Link></div>
    </section>
    <Foot />
  </div>;
}
