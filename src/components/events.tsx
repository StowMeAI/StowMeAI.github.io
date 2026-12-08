"use client";

import { EventPhoto } from "./event-photo";
import { PhoneFrame, type PreviewScene } from "./preview-phone";
import { ScrollSequence, type StoryScene } from "./scroll-story";

const eventQuestion = "When’s my stats final?";
const eventAnswer = "Your stats final is Tuesday at 9 AM in Room 204.";

const scenes: StoryScene[] = [
  {
    caption: "Save the timetable.",
    text: "The exam sheet stays in StowMe as the photo you took.",
    scene: "saved",
  },
  {
    caption: "Ask when the exam is.",
    text: `“${eventQuestion}”`,
    scene: "ask",
  },
  {
    caption: "Get the time and room.",
    text: `“${eventAnswer}”`,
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
            <p className="reel-title">Exam timetable</p>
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
            <p className="assistant-line">{eventAnswer}</p>
            <div className="reply-photo">
              <EventPhoto highlight />
            </div>
          </div>
        </div>
      ) : null}
    </PhoneFrame>
  );
}

export function Events() {
  return (
    <ScrollSequence
      id="how-it-works"
      titleId="events-title"
      title="When’s my stats final?"
      intro="You snapped a photo of the exam timetable. Now you need the time and room."
      scenes={scenes}
      phone={(scene, decorative) => <EventPhone scene={scene} decorative={decorative} />}
    />
  );
}
