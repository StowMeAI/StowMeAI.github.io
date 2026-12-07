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

Instagram, contact, privacy, and the beta form are read on each request. “Join the beta waitlist” opens `BETA_FORM_URL`. The site does not store email addresses. People who fill in the form can be emailed later, when there is an early version to try. Until the form URL is set, the waitlist says the form isn’t available yet.

## Scroll story

In the first sample, you save a pasta reel link, ask for the lemon pasta reel, and get the original back. In the second, you save a Film Club flyer, ask “When’s Film Club?”, and get the time and place from the photo. Both stories use a single sticky phone on desktop and mobile when the viewport is at least 650 pixels tall and motion is allowed. The phone follows the scroll in both directions. Shorter viewports, reduced motion, and browsers without JavaScript get the scenes in a stack. A third scroll shows a voice note: StowMe hears a meetup with Maya and adds it to the calendar. It does not play audio or jump to an exact line.

Sample interface drawings are labeled “Sample preview”. They are not screenshots of the iPhone app.

## Verification

Checked on December 6, 2026:

- `npm test`: site URL parsing tests passed.
- `npx tsc --noEmit` and `npx eslint .` completed with no errors.
- `npm run build` completed. The page is a partial prerender.
- Chrome scroll check at 1200×720 and 390×720: both phone previews show the saved item, the question, and the result as the scroll advances. Scrolling back restores the earlier screens. The Film Club details fit inside the phone at both widths.
- At 390×600, both stories use the stacked scenes.
- With reduced motion, the three scenes stack in normal document flow and the pinned stage is not used.
- At a 390px width, the page does not scroll sideways. The headline and waitlist come before the phone.
- Dark mode follows the system until the header control saves a choice. The page turns warm near-black. The sample phone uses the app’s black canvas, with dark gray fields. Checked on a desktop layout and at 390px wide, with no sideways scrolling.

## What is still needed before launch

- A privacy policy URL
- The same environment values on the host that serves the public site: `BETA_FORM_URL`, `INSTAGRAM_URL`, `CONTACT_URL`, and `SITE_ORIGIN`
- Repository creation and publishing, when you want them
