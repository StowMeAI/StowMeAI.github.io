export function Privacy() {
  return (
    <section className="section privacy" aria-labelledby="privacy-title">
      <div className="wrap privacy-grid">
        <div>
          <h2 id="privacy-title">Your life. Your data.</h2>
          <p className="lede">Personal AI should stay personal.</p>
        </div>
        <div>
          <ul className="privacy-points">
            <li>
              <strong>On-device AI</strong>
              StowMe can read text in a saved photo right on your iPhone.
            </li>
            <li>
              <strong>Saved on your iPhone</strong>
              What you save in StowMe is stored on your device.
            </li>
          </ul>
          <p className="disclaimer">
            Some tasks may use cloud processing in the future.
          </p>
        </div>
      </div>
    </section>
  );
}
