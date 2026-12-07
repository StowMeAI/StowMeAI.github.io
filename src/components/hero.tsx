import { EventPhone } from "./events";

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
        <figure className="hero-composition">
          <div className="hero-phone">
            <EventPhone scene="found" decorative />
          </div>
          <figcaption className="sample-label">
            <span className="sr-only">
              StowMe finds the Film Club details in a saved photo. Friday, December 12 at 7:00 PM in the
              Student Center, Room 214.
            </span>
            Sample preview
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
