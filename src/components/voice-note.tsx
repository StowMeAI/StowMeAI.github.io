export function VoiceNote() {
  return (
    <section className="section voice" aria-labelledby="voice-title">
      <div className="wrap voice-grid">
        <div>
          <h2 id="voice-title">Find the part you said out loud.</h2>
          <p className="lede">
            StowMe can find the line you need in a voice note and show you where you said it.
          </p>
        </div>
        <figure className="voice-card">
          <svg className="waveform" viewBox="0 0 320 72" aria-hidden="true">
            <g className="wave-dim">
              {bars(false)}
            </g>
            <g className="wave-hot">
              {bars(true)}
            </g>
          </svg>
          <p className="transcript">
            Quick reminder. I told Maya I’d meet her there.{" "}
            <mark>
              Film Club, Friday at 7, Student Center.
              <span className="time">0:06</span>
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
