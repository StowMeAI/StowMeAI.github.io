export function Privacy() {
  return (
    <section className="section privacy" aria-labelledby="privacy-title">
      <div className="wrap privacy-grid">
        <div>
          <h2 id="privacy-title">Your life. Your data.</h2>
          <p className="lede">
            What you save in StowMe stays on your iPhone. It is not sent anywhere else.
          </p>
        </div>
        <div>
          <ul className="privacy-points">
            <li>
              <strong>On the phone.</strong>
              A photo, a note, or a reel you saved is read on the device.
            </li>
            <li>
              <strong>Not sent elsewhere.</strong>
              StowMe does not send what you save to a server or anyone else.
            </li>
          </ul>
          <p className="disclaimer">
            This is subject to change. A heavy task the phone can’t support may later be handled by a cloud
            provider.
          </p>
        </div>
      </div>
    </section>
  );
}
