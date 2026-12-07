import Image from "next/image";
import { WorkshopNotice } from "./workshop-notice";

type PreviewScene = "saved" | "details" | "found" | "all";

function AppBar({ label }: { label: string }) {
  return (
    <div className="app-bar">
      <span className="app-name">
        <Image src="/mark.png" alt="" width={16} height={16} />
        StowMe
      </span>
      <span>{label}</span>
    </div>
  );
}

function SearchGlyph() {
  return (
    <svg className="search-glyph" viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="7" cy="7" r="4.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10.4 10.4 L13.2 13.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function PreviewPhone({
  scene,
  decorative = false,
}: {
  scene: PreviewScene;
  decorative?: boolean;
}) {
  const showSaved = scene === "saved" || scene === "all";
  const showDetails = scene === "details" || scene === "all";
  const showFound = scene === "found" || scene === "all";

  return (
    <div className="phone">
      <div className="phone-screen">
        {showSaved ? (
          <div className="layer layer-saved">
            <AppBar label="Saved" />
            <div className="shot">
              <WorkshopNotice labelId={scene === "saved" && !decorative ? "saved-notice" : undefined} />
            </div>
          </div>
        ) : null}
        {showDetails ? (
          <div className={scene === "details" ? "layer layer-details is-static" : "layer layer-details"}>
            <AppBar label="Details" />
            <div className="notice-crop">
              <WorkshopNotice />
            </div>
            <div className="ocr">
              <p className="ocr-line">Repair Workshop</p>
              <p className="ocr-line">Saturday, 10:30 AM</p>
              <p className="ocr-line">Studio 4</p>
            </div>
            <p className="summary">Saturday at 10:30 AM in Studio 4. Bring the piece you want to fix.</p>
          </div>
        ) : null}
        {showFound ? (
          <div className={scene === "found" ? "layer layer-found is-static" : "layer layer-found"}>
            <AppBar label="Search" />
            <div className="search-field">
              <SearchGlyph />
              <span>repair workshop</span>
            </div>
            <div className="search-result">
              <div className="thumb">
                <WorkshopNotice />
              </div>
              <div>
                <p className="result-title">Repair Workshop</p>
                <p className="result-meta">Saturday, 10:30 AM · Studio 4</p>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
