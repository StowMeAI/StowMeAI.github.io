"use client";

import { EventPhoto } from "./event-photo";
import { PhoneFrame, type PreviewScene } from "./preview-phone";
import { ScrollSequence, type StoryScene } from "./scroll-story";

const eventQuestion = "When’s Film Club?";

const facts = [
  { label: "Date", value: "Friday, December 12" },
  { label: "Time", value: "7:00 PM" },
  { label: "Place", value: "Student Center, Room 214" },
];

const scenes: StoryScene[] = [
  {
    caption: "Snap a photo.",
    text: "Save the Film Club flyer in StowMe.",
    scene: "saved",
  },
  {
    caption: "Ask what you need.",
    text: `“${eventQuestion}”`,
    scene: "ask",
  },
  {
    caption: "Get the time and place.",
    text: "Friday, December 12 at 7:00 PM in the Student Center, Room 214.",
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
          <p className="ask-bubble">{eventQuestion}</p>
        </div>
      ) : null}
      {showFound ? (
        <div className={scene === "found" ? "layer layer-found is-static" : "layer layer-found"}>
          <p className="ask-bubble">{eventQuestion}</p>
          <div className="story-reply">
            <p className="assistant-name">StowMe</p>
            <p className="assistant-line">Here’s what the flyer says.</p>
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
      title="The details are in the photo."
      intro="You remember taking a picture of the flyer. Now you need to know when to show up."
      scenes={scenes}
      phone={(scene, decorative) => <EventPhone scene={scene} decorative={decorative} />}
    />
  );
}
