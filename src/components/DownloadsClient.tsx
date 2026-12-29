"use client";

import Image from "next/image";
import { useEffect, useState, useSyncExternalStore } from "react";
import { Header, Foot } from "./SiteChrome";
import { DownloadIcon, ExternalIcon, PlatformIcon } from "./PlatformIcons";
import {
  NEBRON_DOWNLOADS, NEBRON_DESKTOP_RELEASES, NEBRON_WEB_URL,
  detectClientPlatform, latestDesktop, fetchLiveDownloads,
} from "@/lib/downloads";

function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}
function selected() {
  return NEBRON_DOWNLOADS.find(p => "#" + p.id === window.location.hash)?.id ?? detectClientPlatform();
}

export default function DownloadsClient() {
  const [platforms, setPlatforms] = useState(NEBRON_DOWNLOADS);
  const id = useSyncExternalStore(subscribe, selected, () => "windows");
  const platform = platforms.find(p => p.id === id) ?? platforms[0];

  useEffect(() => {
    let current = true;
    const github = latestDesktop(NEBRON_DOWNLOADS).catch(() => NEBRON_DOWNLOADS);
    void Promise.all([fetchLiveDownloads(), github]).then(([admin, releases]) => {
      if (!current) return;
      setPlatforms(admin.platforms.map(p => {
        const release = releases.find(r => r.id === p.id);
        return release && p.category === "desktop" &&
          release.version.localeCompare(p.version, "en", { numeric: true }) > 0 ? release : p;
      }));
    });
    return () => { current = false; };
  }, []);

  return <div className="site download-page">
    <div className="panorama">
      <div className="sky"><Image src="/summit.png" alt="" fill preload sizes="100vw" /></div>
      <Header downloads />
      <div className="frame download-head">
        <h1>Get <em>Nebron.</em></h1>
        <p>Choose your device or <a href={NEBRON_WEB_URL}>open Nebron in your browser ↗</a></p>
      </div>
    </div>
    <main className="frame download-content">
      <nav className="systems" aria-label="Operating systems">
        {platforms.map(p => <a key={p.id} href={"#" + p.id} aria-current={p.id === id ? "true" : undefined}>
          <PlatformIcon id={p.id} className="size-5" />{p.id === "web" ? "Web" : p.name}
        </a>)}
      </nav>
      <section className="setup" aria-live="polite">
        <div>
          <div className="system-name"><PlatformIcon id={platform.id} className="size-9" />
            <h2>{platform.name}</h2><small>{platform.version}</small>
          </div>
          <p>{platform.subtitle}</p>
          <div className="requirements">{platform.requirements}</div>
          <div className="packages">
            {platform.assets.map(asset => <a key={asset.url} href={asset.url} className={asset.primary ? "preferred" : ""}>
              {id === "web" ? <ExternalIcon /> : <DownloadIcon className="size-5" />}
              {asset.label}<span>{asset.meta}</span>
            </a>)}
          </div>
        </div>
        <div className="steps">
          <h3>{id === "web" ? "Getting started" : "How to install"}</h3>
          <ol>{platform.installSteps.map(step => <li key={step}>{step}</li>)}</ol>
        </div>
      </section>
      <aside className="release">
        <div><h3>Game activity on desktop</h3>
          <p>In Settings → Connections → Live activity → Games, turn on automatic detection. Choose who can see what you play and hide individual games.</p>
        </div>
        <a href={NEBRON_DESKTOP_RELEASES}>All releases <ExternalIcon /></a>
      </aside>
    </main>
    <Foot />
  </div>;
}
