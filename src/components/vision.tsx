import { WorkshopNotice } from "./workshop-notice";

export function Vision() {
  return (
    <section className="section vision" aria-labelledby="vision-title">
      <div className="wrap vision-grid">
        <div>
          <h2 id="vision-title">We’re building a better way to return to the things you save.</h2>
          <ul className="benefits">
            <li>Keep things you might need again.</li>
            <li>Return to useful details without digging.</li>
            <li>Make saved information useful in everyday life.</li>
          </ul>
        </div>
        <div
          className="cluster"
          role="img"
          aria-label="A photo, a voice note, a link, a document, and a note kept together."
        >
          <div className="scrap scrap-photo" aria-hidden="true">
            <WorkshopNotice />
          </div>
          <div className="scrap scrap-wave" aria-hidden="true">
            <svg viewBox="0 0 220 48" className="mini-wave">
              <g fill="#1C1915">
                {[12, 22, 14, 30, 18, 36, 20, 28, 16, 32, 14, 24, 18, 12].map((height, index) => (
                  <rect key={index} x={8 + index * 15} y={(48 - height) / 2} width="6" height={height} rx="3" />
                ))}
              </g>
            </svg>
          </div>
          <div className="scrap scrap-note" aria-hidden="true">
            <p>Spare bench by the window.</p>
          </div>
          <div className="scrap scrap-link" aria-hidden="true">
            <p className="link-scrap">Workshop hours</p>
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
