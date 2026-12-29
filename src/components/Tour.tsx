"use client";
import { useState } from "react";
import { Wave } from "./SiteChrome";
import { NEBRON_WEB_URL } from "@/lib/downloads";

const sections = [
  { name: "Spaces", title: "Give every topic a home.", text: "Keep trip plans, game nights and everyday chat in separate channels. Invite your group, assign roles and pin the details everyone needs." },
  { name: "Voice", title: "Drop in when you’re ready.", text: "See who’s already talking, join a voice room and share your screen. Keep the call going while you catch up on other chats." },
  { name: "Messages", title: "Pick up where you left off.", text: "Send a voice note, react to a photo or reply to a single message. Find the files and links you shared without scrolling through the entire conversation." },
  { name: "Activity", title: "Share what you’re into.", text: "Show a supported game from the desktop app, or link Spotify to share your current track. Set a different audience for games and music." },
];
const classmates = ["Mira", "Kai", "Jules"];

export default function Tour() {
  const [index, setIndex] = useState(0);
  const current = sections[index];
  return <section id="features" className="frame tour">
    <span className="overline">Inside Nebron</span>
    <div className="tour-title"><h2>Stay close, anywhere.</h2>
      <div className="switches">{sections.map(({ name }, i) =>
        <button key={name} aria-pressed={index === i} onClick={() => setIndex(i)}>{name}</button>)}</div>
    </div>
    <div className="showcase">
      <div className="explain" aria-live="polite">
        <h3>{current.title}</h3><p>{current.text}</p>
        <a href={NEBRON_WEB_URL}>Try Nebron →</a>
      </div>
      <div className="sample" aria-label="Feature preview">
        <div className="example" key={index}>
          <div className="example-head"><strong>{["Summit Club", "Campfire", "Mira", "Kai"][index]}</strong>
            <small>{["3 channels", "Voice connected", "Online", "Playing now"][index]}</small></div>
          {index === 0 && ["trail-plans", "photo-dump", "game-night"].map((name,i) =>
            <div key={name} className="channel"><b>#</b>{name}{i===0 && <small>2 new</small>}</div>)}
          {index === 1 && <div className="callers">{classmates.map((name,i) => <div key={name}><b>{name[0]}</b>{name}{i===0 && <Wave />}</div>)}</div>}
          {index === 2 && <div className="messages"><span>Sunrise hike tomorrow?</span><span>I’ll bring the coffee ☕</span><span>See you at six!</span></div>}
          {index === 3 && <div className="game"><b>CS</b><div>Counter-Strike 2<small>Playing for 38 minutes</small></div></div>}
        </div>
      </div>
    </div>
  </section>;
}
