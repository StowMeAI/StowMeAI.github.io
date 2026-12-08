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

`npm run build` writes a static site to `out/`. `next start` does not serve this project, because `output` is `"export"`.

## Decisions already made

Do not reopen these unless the owner asks.

- The site lives in this folder, `StowMeAI.github.io`. It is not a sibling directory named `stowme-web`.
- Privacy stays blank until a real policy exists. Do not guess it. Contact is `mailto:stowme.ai@gmail.com`. Instagram is `https://www.instagram.com/stowme.ai/`. The public site origin is `https://stowme.ai`. Beta signup opens the Google Form in `BETA_FORM_URL`. Those values live in `.env.local`, which is not committed.
- A short voice-note sample is included. It does not play audio and has no play button.
- Sample interface drawings are original SVG, labeled “Sample preview.” They are not screenshots of the iOS app. No marketing screenshots exist in the app repo.
- One dominant call to action: “Join the beta waitlist.” Header and hero go to `#waitlist`. That button opens the Google Form. It does not grant beta access or imply the App Store.
- The repo is https://github.com/StowMeAI/StowMeAI.github.io. GitHub Actions publishes Pages from `out/`. The custom domain is `stowme.ai`. Do not commit `.env.local`.
- As of December 7, 2026, public DNS points `stowme.ai` at GitHub Pages, `http://stowme.ai` can serve the site, and GitHub had not issued the HTTPS certificate yet. Do not turn on Enforce HTTPS until that certificate exists.
- Do not modify the iOS app (`../StowMeAI_Frontend`) or the old early-access site (`Rathish-Rajendran/mnemu-ai-early-access`).

## Page, in order

1. Header: mark, wordmark, text link to `#waitlist`.
2. Hero: “An iPhone app in development.” Headline “Remember less. / Find more.” Supporting line: “Save photos, voice notes, and links. When you need something back, ask about the bit you remember.” Primary button to `#waitlist`. Secondary “See how it works” to `#how-it-works`, the photo story. The first screen shows three saved things — a timetable, a reel, and a voice note — and no phone. Do not repeat the hero lines elsewhere.
3. Photo story `#how-it-works`. Title “When’s my stats final?” Intro: “You saved the timetable. Now you need the time and room.” Three states: “Save the timetable.”, “Ask when it starts.”, “Get the time and room.” The question is “When’s my stats final?” The reply is “Your stats final is Tuesday at 9 AM in Room 204.” The sample timetable highlights the Statistics row only in that answer. Sample preview.
4. Voice `#voice`. Title “Who asked for my portfolio?” Intro: “Priya records a quick recap after the career fair.” Note: “Ryan from the campus rideshare team asked me to send him my portfolio on Monday.” Steps: “Record the recap.”, “Ask about the portfolio.”, “Get the answer and the source.” The question is “Hey, who asked for my portfolio at the career fair?” The reply is “Ryan from the campus rideshare team. You mentioned him in your career fair recap.” It stops at a source card titled “Career fair recap,” labeled “Voice note.” A small silent waveform on that card rises and falls once, then settles. Reduced motion keeps it still. No highlighted transcript, timestamp, audio, or play button. Sample preview.
5. Reel `#reel`. Title “Where’s that pasta reel?” Intro: “Two weeks later, all you remember is the lemon pasta.” Three states: “Save it for later.”, “Ask for it.”, “Find the original.” The question is “Can you find that lemon pasta reel I saved?” The reply is “Here’s the reel you saved.” The reel is “Lemon ricotta pasta.” Do not claim the video was watched or transcribed. Sample preview.
6. Vision: “Just stow it.” Three benefits: keep photos, voice notes, and links together; pick out details like dates and places; ask for the original or just the detail. A small cluster, including the reel and the club. Not a feature grid, roadmap, or coming-soon list.
7. Privacy: “Your life. Your data.” Lede “Personal AI should stay personal.” Points: “On-device AI” (read text in a saved photo on the iPhone) and “Saved on your iPhone.” Disclaimer: “Some tasks may use cloud processing in the future.”
8. Signup `#waitlist`: “Want to try StowMe early?” Support: “We’ll email you when there’s a beta to try.” The button opens `BETA_FORM_URL` in a new tab. There is no on-page email form and no signup API. If the URL is missing, the section says the beta form isn’t available yet.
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

## Beta form

There is no signup endpoint and the site does not store email addresses. “Join the beta waitlist” opens `BETA_FORM_URL`. The people who fill in that form are emailed later, when there is an early version to try.

`getSiteConfig` in `src/lib/site.ts` parses URLs. `javascript:` and URLs with userinfo are rejected. `CONTACT_URL` may be `mailto:` (query stripped) or `http(s)`. External `http(s)` links use `target="_blank"` and `rel="noopener noreferrer"`. `mailto:` stays in the same tab.

## Next.js 16 constraints

`next.config.ts` sets `output: "export"` and `images.unoptimized: true`. It does not set `cacheComponents` or `partialPrefetching`. Read `node_modules/next/dist/docs/` before using unfamiliar Next APIs. `AGENTS.md` is regenerated by Next; leave it.

- The site is a static export. Instagram, contact, privacy, and the beta form are read when the site is built. GitHub Actions in `.github/workflows/pages.yml` builds `out/` and publishes GitHub Pages. `public/CNAME` is `stowme.ai`.
- `SITE_ORIGIN` is read in `generateMetadata` for `metadataBase`. An invalid origin omits `metadataBase`.
- Page and layout props are explicit types. Do not rely on the generated `PageProps` / `LayoutProps` globals; plain `tsc` does not see them.

## File map

| Path | Role |
| --- | --- |
| `src/app/page.tsx` | Composes the page. |
| `src/app/layout.tsx` | Fonts, metadata, skip link. |
| `src/app/globals.css` | Design system, sticky story, breakpoints. |
| `src/lib/site.ts` | Env parsing. |
| `src/lib/site.test.ts` | URL parsing tests. |
| `src/components/scroll-story.tsx` | Client scroll sequence. |
| `src/components/preview-phone.tsx` | Sample chat phone. Scenes: `saved`, `ask`, `found`, `all`. |
| `src/components/events.tsx` | Exam timetable scroll story. |
| `src/components/voice-note.tsx` | Career-fair voice note scroll story. |
| `src/components/hero.tsx` | First screen. Flyer, reel, and voice note. No phone. |
| `src/components/privacy.tsx` | On-device privacy note and the cloud disclaimer. |
| `src/components/site-sections.tsx` | Beta form link, connect, footer. |
| `public/mark.png`, `src/app/icon.png` | Brand mark. |
| `.env.example` | Launch inputs. Copy to `.env.local`. |
| `README.md` | Setup, contract, verification notes. Update it when behavior changes. |

## Verification already recorded

The December 6 notes described an older page: a workshop notice, an on-page email form, and `POST /api/signup`. Ignore those.

Checked later, through December 7, 2026:

- `npm test`: the URL parsing tests in `src/lib/site.test.ts` passed.
- `npm run build` wrote a static site to `out/`, including the beta form, Instagram, and `mailto:stowme.ai@gmail.com`.
- The GitHub Actions deploy succeeded. Pages is published from that workflow.
- Public DNS for `stowme.ai` returns the four GitHub Pages A records. `www` is a CNAME to `stowmeai.github.io`.
- `http://stowme.ai` returned the site when requested with those addresses. `https://stowme.ai` still presented the `*.github.io` certificate.
- The three scroll stories pin when the viewport is at least 650px tall and motion is allowed, and they reverse when scrolling up.

Local values also live in `.env.local`, which is not committed. The same public values are set in `.github/workflows/pages.yml` so the Pages build can see them. Privacy is still unset.

## Still open, only when the owner asks

- Set `PRIVACY_URL` when a real policy exists, in `.env.local` and in the Pages workflow.
- Turn on Enforce HTTPS after GitHub issues a certificate for `stowme.ai`.
- Replace sample drawings with real screenshots only if the owner supplies them. Keep the “Sample preview” label until then.

## Working rules for the next model

- Change the smallest surface that solves the request. Match the existing copy tone.
- If you change the beta form, config, or a scroll story, update `README.md` and the tests.
- Do not add an email-collecting signup endpoint unless the owner asks. The beta list lives in the Google Form.
- Keep email addresses out of logs and source, other than the public contact address the owner supplied.
- Verify UI changes in a browser: desktop and a phone width, scroll forward and back, reduced motion, and the waitlist link.
- `npm test` needs a normal process (tsx opens an IPC pipe). A locked-down sandbox can fail it with `EPERM`.
- Do not start a second dev server on a port that is already serving this app. Check a production build by opening `out/index.html` or the deployed site.
