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

Copy `.env.example` to `.env.local`. Leave a line blank until the value is real. The page does not invent an Instagram handle, contact address, privacy policy, or signup list.

| Variable | Used for |
| --- | --- |
| `SITE_ORIGIN` | Metadata base URL, such as `https://stowme.ai`. Read when the site is built. |
| `SIGNUP_ENDPOINT` | Server-only URL that receives signup JSON. |
| `SIGNUP_API_KEY` | Optional bearer token sent only to that endpoint. |
| `INSTAGRAM_URL` | Profile link for “Follow on Instagram”. |
| `CONTACT_URL` | `mailto:name@example.com` or an `https` contact page. |
| `PRIVACY_URL` | Privacy link in the form and footer. |

Instagram, contact, privacy, and whether signup is open are read on each request. Until `SIGNUP_ENDPOINT` is an `http` or `https` URL, the form stays closed and says an email cannot be saved. Nothing is stored in the meantime.

A configured endpoint receives:

```json
{ "email": "person@example.com", "intent": "beta", "source": "stowme-web" }
```

`intent` is `beta` or `updates`. Beta buttons preselect “I’d like to test the beta”. Success means interest was registered, not that the person has the app.

The form posts without JavaScript. With JavaScript it stays on the page and shows the same messages. Requests must come from this site. A hidden company field is ignored and not forwarded. Each network gets five attempts in ten minutes. Addresses are not written to logs.

## Scroll story

In the first sample, you save a pasta reel link, ask for the lemon pasta reel, and get the original back. In the second, you save a Film Club flyer, ask “When’s Film Club?”, and get the time and place from the photo. Both stories use a single sticky phone on desktop and mobile when the viewport is at least 650 pixels tall and motion is allowed. The phone follows the scroll in both directions. Shorter viewports, reduced motion, and browsers without JavaScript get the scenes in a stack. A third scroll shows a voice note: StowMe hears a meetup with Maya and adds it to the calendar. It does not play audio or jump to an exact line.

Sample interface drawings are labeled “Sample preview”. They are not screenshots of the iPhone app.

## Verification

Checked on December 6, 2026:

- `npm test`: 12 tests passed, covering closed signup, a real registration, the honeypot, invalid input, upstream failure, rate limiting, origin checks, tickets, and site URL parsing.
- `npx tsc --noEmit` and `npx eslint .` completed with no errors.
- `npm run build` completed. The page is a partial prerender. `POST /api/signup` stays dynamic.
- Chrome scroll check at 1200×720 and 390×720: both phone previews show the saved item, the question, and the result as the scroll advances. Scrolling back restores the earlier screens. The Film Club details fit inside the phone at both widths.
- At 390×600, both stories use the stacked scenes.
- With reduced motion, the three scenes stack in normal document flow and the pinned stage is not used.
- At a 390px width, the page does not scroll sideways. The headline and waitlist come before the phone. The signup section says an email cannot be saved, and the button is disabled.
- With no signup endpoint, `POST /api/signup` returns 503 and does not include the address in the response.
- With a local endpoint, a valid beta signup returns the registered message, sends the bearer token, and posts the address, intent, and source. An invalid address returns 400. The success message says interest was registered, not that the person has the app.
- Dark mode follows the system until the header control saves a choice. The page turns warm near-black. The sample phone uses the app’s black canvas, with dark gray search and summary fields, while the paper notice stays light. Checked on a desktop layout and at 390px wide, with no sideways scrolling.

## What is still needed before launch

- A real signup endpoint and, if it requires one, an API key
- The Instagram URL
- A contact email or page
- A privacy policy URL
- The public site origin
- Repository creation and publishing, when you want them
