"use client";

import { PhoneFrame, type PreviewScene } from "./preview-phone";
import { ScrollSequence, type StoryScene } from "./scroll-story";

const scenes: StoryScene[] = [
  {
    caption: "You mention a meetup.",
    text: "“I’ll meet Maya at Film Club. Friday at 7, Student Center.”",
    scene: "saved",
  },
  {
    caption: "StowMe notices.",
    text: "It hears a plan in the voice note, not a sentence to look up.",
    scene: "ask",
  },
  {
    caption: "It’s on your calendar.",
    text: "Meet Maya at Film Club, Friday, December 12 at 7:00 PM, Student Center.",
    scene: "found",
  },
];

function Wave() {
  const heights = [18, 28, 16, 36, 22, 44, 30, 20, 38, 26, 48, 34, 18, 40, 24, 32, 14, 28, 42, 20, 36, 16, 30, 22];
  return (
    <svg className="waveform" viewBox="0 0 320 72" aria-hidden="true">
      {heights.map((height, index) => (
        <rect
          key={index}
          x={8 + index * 13}
          y={(72 - height) / 2}
          width="6"
          height={height}
          rx="3"
          fill="currentColor"
        />
      ))}
    </svg>
  );
}

function VoicePhone({ scene, decorative = false }: { scene: PreviewScene; decorative?: boolean }) {
  const showSaved = scene === "saved" || scene === "all";
  const showAsk = scene === "ask" || scene === "all";
  const showFound = scene === "found" || scene === "all";

  return (
    <PhoneFrame decorative={decorative}>
      {showSaved ? (
        <div className="layer layer-saved">
          <div className="voice-clip">
            <Wave />
            <p>I’ll meet Maya at Film Club. Friday at 7, Student Center.</p>
            <p className="reel-kind">Voice note</p>
          </div>
        </div>
      ) : null}
      {showAsk ? (
        <div className={scene === "ask" ? "layer layer-ask is-static" : "layer layer-ask"}>
          <p className="ask-bubble">I’ll meet Maya at Film Club, Friday at 7.</p>
          <p className="assistant-name">StowMe</p>
          <p className="assistant-line">That’s a meetup.</p>
        </div>
      ) : null}
      {showFound ? (
        <div className={scene === "found" ? "layer layer-found is-static" : "layer layer-found"}>
          <p className="ask-bubble">I’ll meet Maya at Film Club, Friday at 7.</p>
          <div className="story-reply">
            <p className="assistant-name">StowMe</p>
            <p className="assistant-line">I added it to your calendar.</p>
            <div className="plan-card">
              <p className="reel-kind">Event</p>
              <p className="reel-title">Meet Maya</p>
              <p>Film Club</p>
              <p className="reel-kind">Friday, December 12 · 7:00 PM</p>
              <p className="reel-kind">Student Center</p>
            </div>
          </div>
        </div>
      ) : null}
    </PhoneFrame>
  );
}

export function VoiceNote() {
  return (
    <ScrollSequence
      id="voice"
      titleId="voice-title"
      title="Said it. It’s on the calendar."
      intro="You mention meeting Maya. StowMe notices the plan and adds the event."
      scenes={scenes}
      phone={(scene, decorative) => <VoicePhone scene={scene} decorative={decorative} />}
    />
  );
}
