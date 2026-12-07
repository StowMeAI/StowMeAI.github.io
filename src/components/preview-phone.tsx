import type { ReactNode } from "react";
import { ReelStill } from "./reel-still";

export type PreviewScene = "saved" | "ask" | "found" | "all";

export const reelQuestion = "Can you find that lemon pasta reel I saved?";

function ChatChrome() {
  return (
    <div className="chat-top">
      <div>
        <p className="chat-title">
          Your chat <span aria-hidden="true">▾</span>
        </p>
        <p className="chat-sub">Organize your thoughts</p>
      </div>
      <span className="voice-pill">
        <svg viewBox="0 0 16 10" aria-hidden="true">
          <rect x="1" y="3" width="2" height="4" rx="1" />
          <rect x="5" y="1" width="2" height="8" rx="1" />
          <rect x="9" y="2" width="2" height="6" rx="1" />
          <rect x="13" y="3" width="2" height="4" rx="1" />
        </svg>
        Voice mode
      </span>
    </div>
  );
}

function Composer() {
  return (
    <div className="composer">
      <span>Message or ask about your notes…</span>
    </div>
  );
}

export function PhoneFrame({
  decorative = false,
  children,
}: {
  decorative?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="phone" aria-hidden={decorative || undefined}>
      <div className="phone-screen chat-screen">
        <ChatChrome />
        <div className="chat-stack">{children}</div>
        <Composer />
        <Tabs />
      </div>
    </div>
  );
}

function Tabs() {
  const tabs = ["To-do", "Calendar", "Chat", "Notes", "Reminders"];
  return (
    <div className="tab-bar">
      {tabs.map((tab) => (
        <span key={tab} className={tab === "Chat" ? "is-current" : undefined}>
          {tab}
        </span>
      ))}
    </div>
  );
}

function SavedReel() {
  return (
    <div className="saved-reel">
      <div className="reel-thumb">
        <ReelStill />
      </div>
      <div>
        <p className="reel-title">Lemon ricotta pasta</p>
        <p className="reel-kind">Reel · 2 weeks ago</p>
      </div>
    </div>
  );
}

function AskBubble() {
  return <p className="ask-bubble">{reelQuestion}</p>;
}

function ReelReply() {
  return (
    <div className="reel-reply story-reply">
      <p className="assistant-name">StowMe</p>
      <p className="assistant-line">Here’s the reel you saved.</p>
      <div className="video-card">
        <div className="reel-thumb">
          <ReelStill />
          <span className="play" aria-hidden="true" />
        </div>
        <p className="reel-title">Lemon ricotta pasta</p>
        <p className="reel-kind">Reel</p>
      </div>
    </div>
  );
}

export function PreviewPhone({
  scene,
  decorative = false,
}: {
  scene: PreviewScene;
  decorative?: boolean;
}) {
  const showSaved = scene === "saved" || scene === "all";
  const showAsk = scene === "ask" || scene === "all";
  const showFound = scene === "found" || scene === "all";

  return (
    <PhoneFrame decorative={decorative}>
      {showSaved ? (
        <div className="layer layer-saved">
          <SavedReel />
        </div>
      ) : null}
      {showAsk ? (
        <div className={scene === "ask" ? "layer layer-ask is-static" : "layer layer-ask"}>
          <AskBubble />
        </div>
      ) : null}
      {showFound ? (
        <div className={scene === "found" ? "layer layer-found is-static" : "layer layer-found"}>
          <AskBubble />
          <ReelReply />
        </div>
      ) : null}
    </PhoneFrame>
  );
}
