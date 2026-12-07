import { PreviewPhone } from "./preview-phone";
import { WorkshopNotice } from "./workshop-notice";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="status">An iPhone app in development</p>
          <h1 id="hero-title">
            Keep the moment. <em>Find the detail.</em>
          </h1>
          <p className="lede">
            A photo, a voice note, a useful link. Keep what matters together, and find it when you need it.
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
          <div className="hero-paper" aria-hidden="true">
            <WorkshopNotice />
          </div>
          <div className="hero-phone">
            <PreviewPhone scene="saved" decorative />
          </div>
          <figcaption className="sample-label">
            <span className="sr-only">
              A Repair Workshop notice, Saturday, 10:30 AM, Studio 4, saved in StowMe.
            </span>
            Sample preview
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
