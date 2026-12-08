"use client";

import { useEffect, useRef, useState } from "react";
import { PhoneFrame, type PreviewScene } from "./preview-phone";
import { ScrollSequence, type StoryScene } from "./scroll-story";

const recorded =
  "Ryan from the campus rideshare team asked me to send him my portfolio on Monday.";
const voiceQuestion = "Hey, who asked for my portfolio at the career fair?";
const voiceAnswer =
  "That was Ryan from the campus rideshare team. You mentioned him in your career fair recap.";

const scenes: StoryScene[] = [
  {
    caption: "Record the recap.",
    text: `“${recorded}”`,
    scene: "saved",
  },
  {
    caption: "Ask who asked.",
    text: `“${voiceQuestion}”`,
    scene: "ask",
  },
  {
    caption: "See the note it used.",
    text: `“${voiceAnswer}”`,
    scene: "found",
  },
];

const waveHeights = [18, 28, 16, 36, 22, 44, 30, 20, 38, 26, 48, 34, 18, 40, 24, 32, 14, 28, 42, 20, 36, 16, 30, 22];

function Wave() {
  return (
    <svg className="waveform" viewBox="0 0 320 72" aria-hidden="true">
      {waveHeights.map((height, index) => (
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

function SourceWave() {
  const ref = useRef<HTMLDivElement>(null);
  const [settle, setSettle] = useState(false);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const layer = root.closest(".layer") ?? root;
    const section = root.closest(".story") ?? root;
    let played = false;
    let frame = 0;

    const stop = () => window.cancelAnimationFrame(frame);

    const watch = () => {
      if (played) return;
      if (root.getClientRects().length === 0) return;
      const box = root.getBoundingClientRect();
      const onScreen = box.height > 0 && box.bottom > 0 && box.top < window.innerHeight;
      if (onScreen && Number(getComputedStyle(layer).opacity) > 0.75) {
        played = true;
        setSettle(true);
        return;
      }
      frame = window.requestAnimationFrame(watch);
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || played) return;
      stop();
      frame = window.requestAnimationFrame(watch);
    });
    observer.observe(section);
    return () => {
      observer.disconnect();
      stop();
    };
  }, []);

  return (
    <div ref={ref} className={settle ? "source-wave is-settling" : "source-wave"}>
      <Wave />
    </div>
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
            <p>{recorded}</p>
            <p className="reel-kind">Voice note</p>
          </div>
        </div>
      ) : null}
      {showAsk ? (
        <div className={scene === "ask" ? "layer layer-ask is-static" : "layer layer-ask"}>
          <p className="ask-bubble">{voiceQuestion}</p>
        </div>
      ) : null}
      {showFound ? (
        <div className={scene === "found" ? "layer layer-found is-static" : "layer layer-found"}>
          <p className="ask-bubble">{voiceQuestion}</p>
          <div className="story-reply">
            <p className="assistant-name">StowMe</p>
            <p className="assistant-line">{voiceAnswer}</p>
            <div className="source-card">
              <SourceWave />
              <p className="reel-title">Career fair recap</p>
              <p className="reel-kind">Voice note</p>
              <p>{recorded}</p>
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
      title="Who asked for my portfolio?"
      intro="After the career fair, Priya records a quick note about who she met."
      scenes={scenes}
      phone={(scene, decorative) => <VoicePhone scene={scene} decorative={decorative} />}
    />
  );
}
