import { EventPhoto } from "./event-photo";
import { ReelStill } from "./reel-still";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="status">An iPhone app in development</p>
          <h1 id="hero-title">
            Where did I
            <br /> <em>save that?</em>
          </h1>
          <p className="lede">
            Save reels, photos, and notes in StowMe. When you need something back, just ask about the detail
            you remember.
          </p>
          <div className="hero-actions">
            <a className="button" href="#waitlist">
              Join the beta waitlist
            </a>
            <a className="text-link" href="#how-it-works">
              See how it works
            </a>
          </div>
        </div>
        <figure className="hero-keeps">
          <div className="keep keep-photo">
            <EventPhoto />
            <p>A flyer</p>
          </div>
          <div className="keep keep-reel">
            <ReelStill />
            <p>A reel</p>
          </div>
          <div className="keep keep-voice">
            <VoiceBars />
            <p>A voice note</p>
          </div>
          <figcaption className="sample-label">
            <span className="sr-only">
              Three things saved in StowMe: a Film Club flyer, a lemon pasta reel, and a voice note about
              meeting Maya.
            </span>
            What you keep
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

function VoiceBars() {
  const heights = [10, 18, 12, 24, 16, 28, 14, 22, 12, 20, 16, 26];
  return (
    <svg className="keep-wave" viewBox="0 0 168 36" aria-hidden="true">
      {heights.map((height, index) => (
        <rect key={index} x={4 + index * 14} y={(36 - height) / 2} width="6" height={height} rx="3" />
      ))}
    </svg>
  );
}
