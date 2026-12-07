export function VoiceNote() {
  return (
    <section className="section voice" aria-labelledby="voice-title">
      <div className="wrap voice-grid">
        <div>
          <h2 id="voice-title">A sentence you can return to.</h2>
          <p className="lede">
            A voice note can bring you back to the line you meant, still tied to its place in the recording.
          </p>
        </div>
        <figure className="voice-card">
          <svg className="waveform" viewBox="0 0 320 72" aria-hidden="true">
            <g fill="#D9D0C2">
              {bars(false)}
            </g>
            <g fill="#FADF5C">
              {bars(true)}
            </g>
          </svg>
          <p className="transcript">
            Leave it on the bench.{" "}
            <mark>
              Repair workshop, Saturday at 10:30, Studio 4.
              <span className="time">0:08</span>
            </mark>
          </p>
          <figcaption className="sample-label">Sample preview</figcaption>
        </figure>
      </div>
    </section>
  );
}

function bars(highlight: boolean) {
  const heights = [18, 28, 16, 36, 22, 44, 30, 20, 38, 26, 48, 34, 18, 40, 24, 32, 14, 28, 42, 20, 36, 16, 30, 22];
  return heights.map((height, index) => {
    const x = 8 + index * 13;
    const inHighlight = index >= 8 && index <= 16;
    if (highlight !== inHighlight) return null;
    return <rect key={index} x={x} y={(72 - height) / 2} width="6" height={height} rx="3" />;
  });
}
