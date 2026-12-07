import { EventPhone } from "./events";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="status">An iPhone app in development</p>
          <h1 id="hero-title">
            Get back to
            <br /> what you <em>saved.</em>
          </h1>
          <p className="lede">
            You keep a reel, a photo, or a note because you’ll need it later. Then you remember one detail
            and can’t find the thing itself. StowMe is for that.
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
              You ask, “Hey, do I have any upcoming events?” StowMe answers from a saved Film Club photo:
              Friday, December 12, 7:00 PM, Student Center, Room 214.
            </span>
            Sample preview
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
