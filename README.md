# StowMe website

A beta landing page for StowMe. The page shows how a detail you remember can help you find a saved reel or pull up the time and place from a flyer. It also collects interest for an early version.

The header switches between light and dark with a sun and moon control. With no saved choice, the page follows the system. A saved choice is kept in `localStorage` as `theme`. In dark mode the sample phone uses the app’s dark canvas, surface, and field colors. The privacy section describes on-device storage and photo text recognition, with a note about possible future cloud processing.

## Run it

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm test
npm run lint
npm run build
```

## Launch inputs

Copy `.env.example` to `.env.local`. Leave a line blank until the value is real. The page does not invent an Instagram handle, contact address, or privacy policy.

| Variable | Used for |
| --- | --- |
| `SITE_ORIGIN` | Metadata base URL, such as `https://stowme.ai`. |
| `BETA_FORM_URL` | Google Form for beta signup. The waitlist button opens it. |
| `INSTAGRAM_URL` | Profile link for “Follow on Instagram”. |
| `CONTACT_URL` | `mailto:name@example.com` or an `https` contact page. |
| `PRIVACY_URL` | Privacy link in the footer. |

`npm run build` reads Instagram, contact, privacy, and the beta form from the environment and writes them into `out/`. “Join the beta waitlist” opens `BETA_FORM_URL`. The site does not store email addresses. People who fill in the form can be emailed later, when there is an early version to try. Until the form URL is set, the waitlist says the form isn’t available yet.

The public site is https://github.com/StowMeAI/StowMeAI.github.io. `.github/workflows/pages.yml` builds `out/` and publishes GitHub Pages for `stowme.ai`. The same public values are set in that workflow. `.env.local` is only for your machine.

## Scroll story

The hero says “Remember less. Find more.” The stories run in this order: the exam timetable, Priya’s career-fair voice note, then the lemon pasta reel. “See how it works” opens the timetable story. You ask “When’s my stats final?” and get Tuesday at 9 AM in Room 204, with that row highlighted. The voice reply names Ryan from the campus rideshare team and stops at a “Career fair recap” card. A small silent waveform on that card moves once, then settles. Reduced motion leaves it still. The reel story is titled “Where’s that pasta reel?” and brings the original back. All three use a sticky phone when the viewport is at least 650 pixels tall and motion is allowed. The phone follows the scroll in both directions. Shorter viewports, reduced motion, and browsers without JavaScript get the scenes in a stack. The voice sample does not play audio or highlight a timestamped line.

Sample interface drawings are labeled “Sample preview”. They are not screenshots of the iPhone app.

## Verification

Older notes from December 6 described a workshop notice, an on-page email form, and `POST /api/signup`. Those are gone.

Checked through December 7, 2026:

- `npm test`: the URL parsing tests passed.
- `npm run build` wrote `out/index.html` with the beta form, Instagram, and contact links.
- GitHub Actions published that build. Pages uses the workflow, and the custom domain is `stowme.ai`.
- Public DNS returns the four GitHub Pages A records for `stowme.ai`. `www` points at `stowmeai.github.io`.
- `http://stowme.ai` returned the site. `https://stowme.ai` still presented the `*.github.io` certificate.
- The reel, flyer, and voice stories pin when the screen is at least 650px tall and motion is allowed. Scrolling back reverses them. Shorter screens and reduced motion stack the scenes.

## What is still needed

- A privacy policy URL
- GitHub’s certificate for `stowme.ai`, then Enforce HTTPS
