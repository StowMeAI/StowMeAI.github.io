# StowMe website

A beta landing page for StowMe. It explains why the app exists: you save something because you’ll need it, then you remember one detail and can’t find the thing. The page shows one saved pasta reel being asked for and brought back, and collects interest for an early version.

The header switches between light and dark with a sun and moon control. With no saved choice, the page follows the system. A saved choice is kept in `localStorage` as `theme`. In dark mode the sample phone uses the app’s dark canvas, surface, and field colors. A privacy section says what you save stays on the iPhone and is not sent anywhere else, and that a heavy task may later use a cloud provider.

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

One saved pasta reel moves through three states in the sample chat: the reel is saved, you ask where the lemon recipe from a couple of weeks ago went, and StowMe answers with that reel. On a wide screen with motion allowed, that sequence sticks and follows the scroll in both directions. Phones, reduced motion, and browsers without JavaScript get the three scenes in a stack. The Film Club photo has the same scroll: the photo is saved, you ask “Hey, do I have any upcoming events?”, and Friday, December 12, 7:00 PM, Student Center, Room 214 come back. A short voice-note sample does not play audio. The reel reply returns the reel you saved. It does not claim the video was watched or transcribed.

Sample interface drawings are labeled “Sample preview”. They are not screenshots of the iPhone app.

## Verification

Checked on December 6, 2026:

- `npm test`: 12 tests passed, covering closed signup, a real registration, the honeypot, invalid input, upstream failure, rate limiting, origin checks, tickets, and site URL parsing.
- `npx tsc --noEmit` and `npx eslint .` completed with no errors.
- `npm run build` completed. The page is a partial prerender. `POST /api/signup` stays dynamic.
- Desktop browser: the hero fills the first screen. The workshop story sticks and moves from the saved notice, to its words and summary, to a search for “repair workshop.” Scrolling back returns to the saved notice.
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
