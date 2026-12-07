# Handoff: StowMe beta landing page

Use this file to continue the StowMe website. The first version is implemented and verified in this folder. Read this file, then `README.md`, before changing code. The product brief is `/Users/rajarajendrananbazhagan/Downloads/STOWME_LANDING_PAGE.md`. When they conflict, the brief wins on claims and copy. This file wins on decisions already made with the owner.

## What this is

A one-page marketing site for StowMe, an iPhone app in development. It shows a saved reel and a saved flyer being found again by asking, and collects interest for an early version.

Package name: `stowme-web`. Stack: Next.js 16.5.0 (App Router), React 19.3.1, TypeScript, GSAP 3.15.1 + ScrollTrigger. Tests use `node:test` via `tsx`.

```bash
npm install
npm run dev          # http://localhost:3000
npm test             # src/lib/*.test.ts
npm run lint
npx tsc --noEmit
npm run build
```

Production check: `npx next start -H 127.0.0.1 -p <port>`. Binding without `-H` can fail in a restricted sandbox because `os.networkInterfaces()` throws.

## Decisions already made

Do not reopen these unless the owner asks.

- The site lives in this folder, `StowMeAI.github.io`. It is not a sibling directory named `stowme-web`.
- Missing Instagram, contact, privacy, site origin, and signup endpoint stay as honest “not configured yet” states. Do not guess handles, emails, team names, photos, or bios.
- A short voice-note sample is included. It does not play audio and has no play button.
- Sample interface drawings are original SVG, labeled “Sample preview.” They are not screenshots of the iOS app. No marketing screenshots exist in the app repo.
- One dominant call to action: “Join the beta waitlist.” Header and hero both go to `#waitlist`. Default intent is “I’d like to test the beta.”
- Signup success means interest was registered. It does not grant beta access or imply the App Store.
- Repository creation, commit, push, and publishing wait for an explicit instruction. Do not commit `.env.local` or any file that contains an email address or API key.
- Do not modify the iOS app (`../StowMeAI_Frontend`) or the old early-access site (`Rathish-Rajendran/mnemu-ai-early-access`).

## Page, in order

1. Header: mark, wordmark, text link to `#waitlist`.
2. Hero: “An iPhone app in development.” Headline “Where did I save that?” Supporting line: “Save reels, photos, and notes in StowMe. When you need something back, just ask about the detail you remember.” Primary button to `#waitlist`. Secondary “See how it works” to `#how-it-works`. The phone shows the Film Club flyer reply: Friday, December 12 at 7:00 PM, Student Center, Room 214. There is no extra card beside it. The copy and phone sit together in the middle of the first screen.
3. Scroll story `#how-it-works`. Title “That reel you saved.” Three states: “Save it for later.”, “Ask for it.”, “Get the original back.” The question is “Can you find that lemon pasta reel I saved?” The reply is “Here’s the reel you saved.” The reel is “Lemon ricotta pasta.” Do not claim the video was watched or transcribed.
4. Events `#events`, directly after the reel. Title “The details are in the photo.” Three states: “Snap a photo.”, “Ask what you need.”, “Get the time and place.” The question is “When’s Film Club?” The reply is “Here’s what the flyer says.” with Friday, December 12, 7:00 PM, Student Center, Room 214.
5. Voice `#voice`, the same scroll as the reel and the flyer. Title “Said it. It’s on the calendar.” You say you’ll meet Maya at Film Club, Friday at 7, Student Center. StowMe notices a meetup and adds an event: Meet Maya, Friday, December 12, 7:00 PM, Student Center. Do not show this as jumping to an exact line in the recording. No audio and no play button.
6. Vision: “Just stow it.” Three benefits: keep photos, voice notes, and links together; pick out details like dates and places; ask for the original or just the detail. A small cluster, including the reel and the club. Not a feature grid, roadmap, or coming-soon list.
7. Privacy: “Your life. Your data.” Lede “Personal AI should stay personal.” Points: “On-device AI” (read text in a saved photo on the iPhone) and “Saved on your iPhone.” Disclaimer: “Some tasks may use cloud processing in the future.”
8. Signup `#waitlist`: “Want to try StowMe?” Email plus “I’d like to test the beta” or “Keep me updated.” Consent: “We’ll only email you about the option you choose.”
9. Connect: “Follow the build.” and “Have a question or an idea?” Buttons appear only when `INSTAGRAM_URL` or `CONTACT_URL` is a real URL. Missing links say they aren’t available yet.
10. Footer: brand, plus Instagram, contact, and privacy only when those URLs are set.

## Copy and claim limits

Plain language. Benefit before AI. Skimmable. Say the problem in a sentence a person would actually use: you save something because you’ll need it, then a fragment is all you remember. Do not restore paired slogan headlines. Do not imply the app is available now.

Do not explain the whole product. Do not claim:

- video-content analysis (video storage exists; analysis is still being developed)
- that saving a social link means the video was watched or transcribed
- an unrestricted AI assistant
- “nothing ever leaves your phone,” Apple Intelligence, or that every future task will stay on the phone. The privacy section says photo text is read on the iPhone and what you save is stored on the device, and that some tasks may use cloud processing in the future.
- cloud sync, perfect recall, certifications, pricing, public availability, testimonials, or usage stats

The broader vision is “what we are building,” not a shipped feature list.

## Visual direction

Warm paper, dark type, restrained yellow. Original identity with Apple-like pacing.

- Paper `#F3EEE6`, ink `#1C1915`, ink-soft `#5E584E`
- Brand yellow `#FADF5C` for the primary button, with dark text
- Amber `#BC8C34` is decorative only. It fails as text.
- Disabled button: `#f6edb0` with `#4e493f` text and an inset hairline, so it stays visible on the `#e7dfd2` card
- Header height `--header-h: 4.5rem`, solid paper, not glass
- Dark mode follows the system. The header control is a sun, a switch, and a moon. A saved choice is stored in `localStorage` under `theme`. The page uses warm near-black paper. The phone preview switches to the app’s dark colors: black canvas `#000000`, surface `#1C1C1E`, field `#2C2C2E`. The reel and flyer pictures stay as drawn. Yellow buttons keep dark text.
- Mark: `public/mark.png` (transparent) and `src/app/icon.png`. Yellow question-mark pencil. Do not replace it with a generic logo.
- Fonts: Instrument Sans and Instrument Serif via `next/font/google`

Avoid purple or blue AI gradients, orbs, particles, neural-net graphics, glass cards, bento grids, a phone floating on a gradient, tickers, and buzzwords.

## Scroll behavior

Native document scroll. No smooth-scroll library. GSAP and ScrollTrigger only, imported inside `useLayoutEffect` in `src/components/scroll-story.tsx`.

- With motion allowed and a viewport at least 650px tall, CSS `position: sticky` pins the stage on desktop and mobile. The extra pinned distance is `clamp(630px, 135svh, 1280px)`, so each of the three steps holds before the next. GSAP scrubs a timeline and reverses when the user scrolls up. The trigger reads the sticky stage’s computed pixel offset and height. Do not also pin with ScrollTrigger.
- Scope tweens with `gsap.context` to `.story-stage`. The static stacked phones must not receive inline styles.
- Use `fromTo` with an explicit visible end state. A GSAP `from()` tween treats the element’s current CSS opacity as both start and end, so text that starts at `opacity: 0` never appears. Only `.layer-ask` and `.layer-found` inside the animated stage start hidden in CSS.
- Short viewports, `prefers-reduced-motion: reduce`, and no JavaScript get three stacked scenes. The sticky stage is enabled only after the client loads the animation.
- Do not set `overflow: hidden` on `html` or `body`. That breaks sticky. The animated class is `is-animated`, added only after the client loads GSAP.

## Signup

Server route: `POST /api/signup`. Environment is server-only. Never use `NEXT_PUBLIC_*` for the endpoint or API key.

Closed endpoint (`SIGNUP_ENDPOINT` empty or not `http`/`https`): return 503 `not_configured` before reading the body. Message: “Beta signup isn’t connected yet, so an email can’t be saved.”

Configured endpoint receives JSON `{ "email", "intent", "source": "stowme-web" }` with optional `Authorization: Bearer <SIGNUP_API_KEY>`. `intent` is `beta` or `updates`. Redirect mode `error`, `cache: "no-store"`, 8 second timeout. Do not read or log the upstream body. Do not log the email.

Other rules already implemented in `src/lib/signup.ts` and the route:

- Same-origin check via `Origin` or `Referer` host match. Otherwise 403 `rejected`.
- Honeypot field `company`: respond as registered and do not forward.
- In-memory rate limit: 5 attempts per 10 minutes per IP.
- Reject `Content-Length` over 20kb.
- `X-Requested-With: fetch` gets JSON. A normal document post gets `303` to `/?ticket=<uuid>#waitlist`.
- Tickets live in a module `Map` for 2 minutes and are not deleted on read, so React strict mode can read twice. Do not use a spoofable `?signup=registered` flag.
- Client form in `src/components/signup-form.tsx` progressively enhances the same POST. Show real loading, error, and success. Disabled submit while closed.

`getSiteConfig` in `src/lib/site.ts` parses URLs. `javascript:` and URLs with userinfo are rejected. `CONTACT_URL` may be `mailto:` (query stripped) or `http(s)`. External `http(s)` links use `target="_blank"` and `rel="noopener noreferrer"`. `mailto:` stays in the same tab.

## Next.js 16 constraints

`next.config.ts` sets `cacheComponents: true` and `partialPrefetching: true`. Read `node_modules/next/dist/docs/` before using unfamiliar Next APIs. `AGENTS.md` is regenerated by Next; leave it.

- Do not export `dynamic` or `runtime` from the signup route. `cacheComponents` rejects that.
- Request-time data goes behind Suspense. `SignupSection`, `Connect`, and `Footer` call `connection()` from `next/server` so Instagram, contact, privacy, and signup-open state are read per request and are not frozen at build time.
- `SITE_ORIGIN` is read in `generateMetadata` for `metadataBase`. An invalid origin omits `metadataBase`.
- Page and layout props are explicit types. Do not rely on the generated `PageProps` / `LayoutProps` globals; plain `tsc` does not see them.

## File map

| Path | Role |
| --- | --- |
| `src/app/page.tsx` | Composes the page. |
| `src/app/layout.tsx` | Fonts, metadata, skip link. |
| `src/app/globals.css` | Design system, sticky story, breakpoints. |
| `src/app/api/signup/route.ts` | POST handler. |
| `src/lib/site.ts` | Env parsing. |
| `src/lib/signup.ts` | Validation, honeypot, rate limit, upstream post, tickets. |
| `src/lib/signup-messages.ts` | User-facing copy. Safe for the client to import. |
| `src/lib/*.test.ts` | 12 tests. |
| `src/components/scroll-story.tsx` | Client scroll sequence. |
| `src/components/preview-phone.tsx` | Sample phone. Scenes: `saved`, `details`, `found`, `all`. |
| `src/components/workshop-notice.tsx` | The notice artwork. |
| `src/components/signup-form.tsx` | Client form. |
| `src/components/site-sections.tsx` | Signup gate, connect, footer. |
| `public/mark.png`, `src/app/icon.png` | Brand mark. |
| `.env.example` | Launch inputs. Copy to `.env.local`. |
| `README.md` | Setup, contract, verification notes. Update it when behavior changes. |

## Verification already recorded

December 6, 2026. Details are in `README.md`.

- `npm test`: 12 passed.
- `tsc --noEmit` and `eslint`: clean.
- `npm run build`: page is a partial prerender. `POST /api/signup` is dynamic.
- Desktop: hero fills the first screen. Story goes saved → details (OCR lines and summary) → search result, and reverse scroll returns to saved.
- Reduced motion: stacked scenes, no pinned stage.
- 390px: no horizontal overflow. Headline and waitlist come before the phone. Closed signup shows the honest note and a disabled pale-yellow button.
- Unconfigured POST returns 503 JSON `not_configured` and does not echo the email.
- Against a temporary local endpoint, a valid beta signup returned the registered message and posted `{ email, intent: "beta", source: "stowme-web" }` with the bearer token. Invalid email returned 400. That env was process-only and is not in the repo.

The shipped default has no `.env.local`. Signup, Instagram, and contact render their closed or missing states.

## Still open, only when the owner asks

- Set `SIGNUP_ENDPOINT`, optional `SIGNUP_API_KEY`, `INSTAGRAM_URL`, `CONTACT_URL`, `PRIVACY_URL`, and `SITE_ORIGIN`.
- Create the GitHub repo under the StowMeAI account, commit, push, or publish.
- Replace sample drawings with real screenshots only if the owner supplies them. Keep the “Sample preview” label until then.

## Working rules for the next model

- Change the smallest surface that solves the request. Match the existing copy tone.
- If you change signup, config, or the scroll story, update `README.md` and the tests.
- Keep emails out of logs, source, tickets, and error messages.
- Verify UI changes in a browser: desktop and a phone width, scroll forward and back, reduced motion, keyboard, and the closed and configured signup states when those paths change.
- `npm test` needs a normal process (tsx opens an IPC pipe). A locked-down sandbox can fail it with `EPERM`.
- Do not start a second dev server on a port that is already serving this app. Prefer `next start -H 127.0.0.1` for production checks.
