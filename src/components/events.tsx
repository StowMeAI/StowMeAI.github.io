"use client";

import { EventPhoto } from "./event-photo";
import { PhoneFrame, type PreviewScene } from "./preview-phone";
import { ScrollSequence, type StoryScene } from "./scroll-story";

const facts = [
  { label: "Date", value: "Friday, December 12" },
  { label: "Time", value: "7:00 PM" },
  { label: "Place", value: "Student Center, Room 214" },
];

const scenes: StoryScene[] = [
  {
    caption: "You save the photo.",
    text: "The Film Club photo stays in StowMe, poster and all.",
    scene: "saved",
  },
  {
    caption: "You ask what’s coming up.",
    text: "“Hey, do I have any upcoming events?”",
    scene: "ask",
  },
  {
    caption: "The plans come back.",
    text: "StowMe answers with Friday, December 12, 7:00 PM, Student Center, Room 214.",
    scene: "found",
  },
];

export function EventPhone({ scene, decorative = false }: { scene: PreviewScene; decorative?: boolean }) {
  const showSaved = scene === "saved" || scene === "all";
  const showAsk = scene === "ask" || scene === "all";
  const showFound = scene === "found" || scene === "all";

  return (
    <PhoneFrame decorative={decorative}>
      {showSaved ? (
        <div className="layer layer-saved">
          <div className="saved-photo">
            <EventPhoto />
            <p className="reel-title">Film Club</p>
            <p className="reel-kind">Photo</p>
          </div>
        </div>
      ) : null}
      {showAsk ? (
        <div className={scene === "ask" ? "layer layer-ask is-static" : "layer layer-ask"}>
          <p className="ask-bubble">Hey, do I have any upcoming events?</p>
        </div>
      ) : null}
      {showFound ? (
        <div className={scene === "found" ? "layer layer-found is-static" : "layer layer-found"}>
          <p className="ask-bubble">Hey, do I have any upcoming events?</p>
          <div className="story-reply">
            <p className="assistant-name">StowMe</p>
            <p className="assistant-line">Yes. It’s on the photo you saved.</p>
            <div className="reply-photo">
              <EventPhoto />
            </div>
            <ul className="phone-facts">
              {facts.map((fact) => (
                <li key={fact.label}>
                  <span>{fact.label}</span>
                  {fact.value}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}
    </PhoneFrame>
  );
}

export function Events() {
  return (
    <ScrollSequence
      id="events"
      titleId="events-title"
      title="A photo from a club."
      intro="You saved a photo from Film Club. You ask if anything is coming up, and the date, time, and place on that photo come back."
      scenes={scenes}
      phone={(scene, decorative) => <EventPhone scene={scene} decorative={decorative} />}
    />
  );
}
