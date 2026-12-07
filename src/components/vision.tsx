import { ReelStill } from "./reel-still";

export function Vision() {
  return (
    <section className="section vision" aria-labelledby="vision-title">
      <div className="wrap vision-grid">
        <div>
          <h2 id="vision-title">Why we’re making it.</h2>
          <p className="lede">
            People save things they expect to need again. The hard part is later, when a fragment is all
            that’s left. StowMe is meant to close that gap.
          </p>
          <ul className="benefits">
            <li>Keep the reel, the photo, the note, the link.</li>
            <li>Get back to the useful detail without digging through everything.</li>
            <li>Have it ready in ordinary life, when you actually need it.</li>
          </ul>
        </div>
        <div
          className="cluster"
          role="img"
          aria-label="A reel, a voice note, a link, a document, and a note kept together."
        >
          <div className="scrap scrap-photo" aria-hidden="true">
            <ReelStill />
          </div>
          <div className="scrap scrap-wave" aria-hidden="true">
            <svg viewBox="0 0 220 48" className="mini-wave">
              <g fill="currentColor">
                {[12, 22, 14, 30, 18, 36, 20, 28, 16, 32, 14, 24, 18, 12].map((height, index) => (
                  <rect key={index} x={8 + index * 15} y={(48 - height) / 2} width="6" height={height} rx="3" />
                ))}
              </g>
            </svg>
          </div>
          <div className="scrap scrap-note" aria-hidden="true">
            <p>Friday at 7.</p>
          </div>
          <div className="scrap scrap-link" aria-hidden="true">
            <p className="link-scrap">Film Club</p>
          </div>
          <div className="scrap scrap-doc" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
        </div>
      </div>
    </section>
  );
}
