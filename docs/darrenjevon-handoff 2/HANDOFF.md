# darrenjevon.me build handoff

You are building Darren Whyte's personal portfolio site from an approved design prototype. The design and the motion are final. Your job is to turn it into a production site that is fast, accessible, findable in search and easy to maintain, without losing any of the feel.

**Read UPDATE.md first.** It lists the latest design changes and replaces sections 5.3 (Work) and 5.5 (Darren AI) below. Then read this whole file. When the prototype and this file disagree, this file wins (and UPDATE.md wins over both). When something isn't covered here, match the prototype.

---

## 0. What's in this package

```
darrenjevon-handoff/
  HANDOFF.md                  this file
  design-source/V2.dc.html    the approved prototype (single file: markup, CSS, JS)
  public/
    fonts/PaperMono-Regular.woff2
    images/portrait-ink.png               930x930, transparent, hero portrait
    images/evie/evie-*.webp               10 Evie app screens, 390x844
    logos/sema4.svg
    logos/gray-television.svg
    logos/james-ross.svg
    logos/partnrup.png                    800x200, transparent, black wordmark
    logos/partnrup-dark.png               same, white wordmark for dark mode
    logos/gray-g-mark.png, partnrup-mark.png   demo top-bar marks
    images/creators/*.jpg                 6 creator photos for the PartnrUp cards view
  UPDATE.md                   latest design changes, read first
  ASSET-MAP.md                maps every /_blob/<id> in the prototype to a file above
```

The prototype references images as `/_blob/<id>`. Use `ASSET-MAP.md` to swap each one for the real path under `/public`.

### How to read the prototype file

`V2.dc.html` was built in a design canvas tool, so it uses that tool's template syntax. Treat it as a spec, not code to copy:

- Markup sits inside `<x-dc> ... </x-dc>`. Global CSS sits inside `<helmet><style>`.
- `{{name}}` is a template hole filled by `renderVals()` in the `class Component extends DCLogic` script at the bottom.
- `<sc-if value="{{x}}">` is `v-if`. `<sc-for list="{{xs}}" as="x">` is `v-for`.
- `ref="{{fn}}"` is a callback ref. `onClick="{{fn}}"` is a click handler.
- `this.state` / `setState` is component state. Map it to Vue `ref`/`reactive` per component, or composables where it's shared.
- Some code is dead and can be dropped. Examples: the old Evie swipe deck (`deck.*`), the `pdark` image, the `q` search state, `noMatch`. If it isn't rendered in the markup, you don't need it.

Darren AI and contact are prototypes that fake their responses. Section 7 says how to make them real.

---

## 1. Stack (decided)

- **Nuxt**, latest stable major. Check npm first. Nuxt 4.x was current as of late 2026, and Nuxt 5 was in preparation. Use 5 only if it's marked stable on npm.
- **Vue 3** single-file components, `<script setup lang="ts">`, TypeScript strict.
- **Tailwind CSS**, latest major (v4 or newer). Use the CSS-first setup: `@import "tailwindcss";` plus `@theme` tokens in `assets/css/main.css`, via the official Vite plugin. **Do not create a `tailwind.config.js`** unless the installed version requires one.
- **Hosting: Cloudflare Workers** with static assets, using the Nitro `cloudflare` preset. Use `npm create cloudflare@latest -- --framework=nuxt --platform=workers` or follow the current Cloudflare Nuxt guide.
- **Rendering: prerender everything.** Every page is static HTML at build time (`routeRules: { '/**': { prerender: true } }`), served from Cloudflare's edge. The only server code is the API routes in section 7.
- **SEO: `@nuxtjs/seo`** (sitemap, robots, schema.org, OG image, link checker, site config).
- **Images:** `@nuxt/image`, or plain `<img>` with explicit width/height. The assets are already optimized, so keep it simple.
- **No UI kit, no animation library.** All motion is CSS keyframes plus small, vanilla-style composables. Don't add GSAP, Framer, Motion One and so on. The prototype proves none of them are needed.
- **No CSS-in-JS.** Tailwind utilities for layout and spacing. One CSS file for keyframes and the few effects utilities can't express (masks, view transitions, complex gradients).

If any of these versions or commands have changed by the time you build, use the current official docs and keep the intent.

---

## 2. The taste (read this twice)

This is the part that's easy to lose in a port.

1. **Minimal, editorial, left-aligned.** Lots of white space. One strong idea per section. Nothing centered except where noted.
2. **One alignment line.** Every section's content starts on the same left edge as "Hi, I'm Darren Whyte.". Section padding is `clamp(24px, 6vw, 96px)` and the inner content adds `clamp(18px, 2.8vw, 44px)` of left padding. Faint vertical hairlines in the hero mark that grid. Build this as one reusable `<SectionShell>` so alignment can't drift.
3. **Two typefaces only.** Geist for headings and body. Paper Mono for labels, metadata, agent tags, small UI. Mono is always small (11 to 13px) and never used for paragraphs.
4. **Agents are characters, not decoration.** Four cursors with name tags: Darren · PM (orange), Darren · Engineer (green), Darren · Agent (blue), Darren · Designer (cyan). They arrive, do one job, then *stay on screen idling*. They never vanish mid-sequence. Each tag fills with its solid color on hover.
5. **Motion is smooth, never bouncy for its own sake.** Default easing is `cubic-bezier(.2,.7,.2,1)`. Springy `cubic-bezier(.34,1.56,.64,1)` is used only for small tactile moments (button press, theme knob). Nothing blocks anything else; layered elements always have a clear z-order.
6. **Real over fake.** Employer work is under NDA, so work visuals are *coded illustrations* (looping mini UIs), never screenshots or invented dashboards dressed up as real. Labels say "illustrative" where the prototype does.
7. **Copy is approved.** Don't rewrite, shorten or "improve" any copy. Don't invent metrics, clients, titles or years. If a field says "Darren to add", leave a visible placeholder.
8. **No em dashes anywhere in the copy or UI.** Use periods, commas or "·".
9. **No generic AI look.** No purple gradients, no sparkle icons, no chat bubbles with avatars. Darren AI looks like a native composer, not a chatbot widget.

---

## 3. Design tokens

Put these in `@theme` (light) and override under a `.dark` class on `<html>` (section 6).

| Token | Light | Dark | Use |
|---|---|---|---|
| `--color-bg` | `#FFFFFF` | `#0C0C0C` | page |
| `--color-fg` | `#111111` | `#EDEDEA` | primary text |
| `--color-fg-2` | `#3D3D3D` | `#BDBDB8` | strong secondary |
| `--color-fg-3` | `#555555` | `#A8A8A3` | body secondary |
| `--color-fg-4` | `#8A8A8A` | `#6E6E6A` | mono meta |
| `--color-line` | `#EAEAE7` / `#F0F0EC` | `#262626` / `#1C1C1C` | borders, hairlines |
| `--color-surface` | `#F3F3F1` | `#141414` | work tiles |
| `--color-card` | `#FAFAF8` | `#EEEDE8` | portrait card (stays light in dark mode on purpose) |
| `--color-cta` | `#161616` | `#1B1B1D` | specular button base |
| `--color-blue` | `#2B4BFF` | `#2B4BFF` (love: `#6F87FF`) | brand blue, CTA "on", links |
| `--color-pm` | `#E8590C` | same | PM agent, portrait box |
| `--color-eng` | `#16A34A` | same | Engineer agent |
| `--color-agent` | `#2B4BFF` | same | Agent |
| `--color-designer` | `#0EA5C6` | same | Designer |
| `--color-ink` | `#0A0A0C` | same | Evie section background |

Fonts:

- **Geist** (OFL). Self-host it via `@fontsource-variable/geist`, the `geist` npm package or `@nuxt/fonts`. Don't load it from Google at runtime. Weights 400, 500, 600.
- **Paper Mono** (OFL, from github.com/paper-design/paper-mono). The file is in `public/fonts/`. Use `font-display: swap` and preload it.

Type scale (from the prototype):

- **Name (`<h1>`):** 20px, weight 500, letter-spacing `-0.02em`.
- **Hero headline:** `clamp(40px, 6vw, 86px)`, weight 500, letter-spacing `-0.045em`, line-height 1.02, max-width 1060px. It's a styled `<p>` in the prototype; keep it out of the heading outline or make it the `<h2>` of the hero.
- **Section titles (`<h2>`):** `clamp(26px, 2.6vw, 32px)` to `clamp(32px, 4vw, 48px)` (Evie uses `clamp(40px, 5vw, 64px)`), weight 500, letter-spacing about `-0.03em`.
- **Body:** 16 to 18px, line-height 1.6.

Radii: tiles 24px, portrait card 24px, pills 999px.

---

## 4. Page map: section → components

Single page (`pages/index.vue`) plus the shared layout. Suggested components:

```
components/
  layout/SectionShell.vue          alignment wrapper (padding + inner left inset)
  layout/DockNav.vue               floating bottom pill nav + theme button + Contact
  layout/ThemeSwitch.vue           top-right sun/moon pill (hero)
  ui/SpecularButton.vue            WebGL edge-light button (section 5.4)
  ui/AgentCursor.vue               arrow + name tag, color + label props, idle float
  ui/MonoLabel.vue                 "(01) Work" style scramble-in label
  hero/HeroIntro.vue               name, meta line, portrait, headline, paragraph, CTAs
  hero/PortraitCard.vue            ink portrait + PM drag/slant/box animation
  hero/useHeroTimeline.ts          the choreography (section 5.1)
  logos/LogoMarquee.vue            company banner (section 5.2)
  work/WorkSection.vue             title, intro, filter pills, company groups
  work/WorkGroup.vue               header row + tile row + pager + case-study slot
  work/WorkTile.vue                big gray tile, agent tag, demo slot, pills
  work/demos/*.vue                 8 looping illustrations (DemoLiveRun, DemoDocReview,
                                   DemoKanban, DemoVueMigration, DemoStations,
                                   DemoTerminal, DemoAdoption, DemoHelpdesk)
  work/case/CaseStudy.vue          expanded panel shell (title, tagline, close)
  work/case/SessionReplay.vue      Sema4 browser window: Brief, Board, Code, Shipped tabs + scrubber
  work/case/ProcessBoard.vue       draggable sticky-note board used by the other cases
  ai/DarrenAI.vue                  composer → agents working → streamed answer → contact
  ai/ContactForm.vue
  evie/EvieWall.vue                full-bleed grid-motion section (section 5.3)
  about/AboutSection.vue
  footer/ClosingCta.vue            "Tell me what you're building…" + note button + LinkedIn
```

Content lives in typed data files, not in templates:

```
content/
  work.ts        companies, outcomes, years, tiles, filters, case study copy
  darren-ai.ts   verified experience facts + the three résumé stories (A, B, H)
  logos.ts       marquee entries (name, logo, url, sizing)
```

Section order, ids and labels (keep the ids; the nav and in-page links use them):

1. `#top`: hero
2. logo band (no id, `aria-label="Companies Darren has built with"`)
3. `#work`: "(01) Work", **What are you working on?**
4. `#ai`: "(02) Darren AI", **Tell me what you're hiring for.**
5. `#evie`: "(03) Currently building", **Evie**
6. `#about`: "(04) About"
7. closing CTA + footer

---

## 5. Section specs

### 5.1 Hero (`#top`)

**Layout** (all left-aligned on the grid line):

- "Hi, I'm Darren Whyte." (Geist 500, 20px). This is the page's `<h1>`.
- Mono meta: `Product engineer · Fort Lauderdale, FL`
- Portrait card, 160px wide, rounded 24px
- Headline: `I help you build software your customers love using.` (wraps naturally into two lines), with **love** in italic blue after the sequence
- Paragraph (max-width 620px): *I help teams shape and build products, from the systems behind them to the screens people use. At Sema4.ai, I helped users see what their AI agents were doing in real time. At gen.video, I led the design and build of the entire interface for PartnrUp, the product the company rebranded around.*
- Button row: **See how I fit your role** (SpecularButton, scrolls to `#ai` and focuses the composer), **Explore my work** (underlined text link to `#work`), mono note `One person. Every hat.`
- ThemeSwitch: top right, level with the name, aligned to the right gridline.

**SEO rule for the hero:** the *complete* headline and paragraph must be in the server-rendered HTML. Typing and fade effects are visual only: render the full text, hide the not-yet-typed part with a transparent span or a clip, and never build the text up from an empty string in JS. Crawlers and screen readers must get the full sentence immediately. Use an `aria-label` or visually hidden copy where the animated nodes are split.

**Choreography** (implement in `useHeroTimeline.ts` as a promise/step sequence, not fixed `setTimeout` soup; each step starts when its dependency *finishes*). Times are approximate from page load:

| t | What happens |
|---|---|
| 0.5s | **PM** cursor drags the bare ink portrait (no card) in from off-canvas, lands at a slant, taps the corner and rights it. |
| ~3.6s | PM draws a box around it: 1.5px orange outline + 10% orange fill. |
| ~4.2s | Fill goes solid peach, corners round to 24px. |
| ~4.9s | As PM moves away, the box fades to the normal card color. PM parks above the name and idles. |
| 1.1s | Headline fades up as one block (opacity, 14px rise, 6px blur → 0). No per-letter typing. |
| 1.7s | **Engineer** flies in and idles just after "using.". |
| 1.8 to 1.9s | Paragraph appears; **Agent** clicks into it; a dashed blue box marks the area being written. |
| 2.9s → | Agent types the rest of the paragraph after the first sentence (~22ms/char). Dashed box fades when done. Agent parks above the paragraph. |
| 2.3s | Button row fades in. |
| 2.5s | **Designer** flies in and idles to the right of the paragraph. |
| 3.6s | Engineer goes to "love" and taps it. Selection box fades in, then a dark floating toolbar (`Semibold ⌃ · B · I · U · S`) pops below the word, then Engineer clicks **I**: "love" turns italic blue. Engineer returns to its idle spot. |
| after paragraph AND love are done | Designer moves to **See how I fit your role** and clicks: press, blue fill, a sheen sweeps across, arrow slides in, soft blue glow pulses. **The button stays blue** after this. Designer returns to idle. |

Rules:

- **Layering:** the Semibold toolbar is always above the paragraph's dashed box (the headline wrapper needs a higher z-index than the paragraph block). Agent and Designer cursors sit above everything.
- **Agents never disappear** once they arrive.
- **Measure, don't hardcode:** compute positions of "love", the italic button, the end of the headline and the CTA with `getBoundingClientRect` relative to the hero root, and pass them to CSS as custom properties. Re-measure on resize and after fonts load (`document.fonts.ready`).
- **Mobile (< 760px):** hide the floating toolbar and the Agent, Designer and Engineer cursors. Keep the fade, the paragraph typing, the italic "love" and the CTA highlight.
- **Reduced motion:** jump straight to the final state.

### 5.2 Logo marquee

- Hairline top and bottom border. Mono label `Teams and products I've built with`, aligned to the grid.
- One row scrolling right to left, about 48s per loop, made from two copies of the list (`translateX(0 → -50%)`). Edges fade out with a horizontal mask. Hover pauses the scroll.
- **Order:** Evie, Sema4.ai, gen.video, PartnrUp, Gray Television, Med Tech Worldwide, James Ross Interactive, Nebular Agency, Edulence.
- **Logos for:** Sema4.ai (32px tall), PartnrUp (42px), Gray Television (68px), James Ross (48px). The rest are Geist 600 wordmarks, about 17 to 21px, color `#ABABA6`.
- **Logo treatment, light mode:** `filter: grayscale(.8) opacity(.45)` at rest, `none` on hover.
- **Logo treatment, dark mode:**
  - Sema4 and James Ross (dark marks): `grayscale(1) invert(1) brightness(.9) opacity(.38)` at rest, `invert(1) hue-rotate(180deg) saturate(1.3)` on hover.
  - Gray Television and PartnrUp (colorful marks): `grayscale(1) brightness(1.6) opacity(.4)` at rest, `none` on hover.
  - PartnrUp swaps to `partnrup-dark.png` (white wordmark) in dark mode.
- **Links** (new tab, `rel="noopener noreferrer"`):
  - Sema4.ai: https://sema4.ai/
  - Gray Television: https://graymedia.com/
  - PartnrUp: https://partnrup.ai/
  - James Ross: https://jamesrossadvertising.com/
  - Evie: https://hievie.app/
  - The duplicate copy is `aria-hidden` with `tabindex="-1"`.
- **Reduced motion:** static, wrapped, centered row with no duplicates.

### 5.3 Work (`#work`)

> **Superseded by UPDATE.md.** The tiles and case studies below were replaced by four live demos. Keep the header copy and filter pills from this section.

**Header:** "(01) Work" label, **What are you working on?**, and intro: *I've helped small businesses and enterprise teams tackle some pretty gnarly technical problems. If one of these looks familiar, here's what we built and what changed.*

**Filter pills:** All work · AI products · Frontend · Product design · Data migration · Customer adoption. Map them as:

- All work: every company
- AI products: sema4
- Frontend: sema4, partnrup
- Product design: partnrup
- Data migration: gray
- Customer adoption: edulence

The active pill is solid black (inverted in dark mode). Hidden groups fade out and visible ones fade up. Make the pills a real `role="group"` with `aria-pressed`.

**Company groups**, newest first, inspired by davidtheophine.com:

| id | Header | Years | Tiles (name · agent tag · demo) |
|---|---|---|---|
| sema4 | **Sema4.ai,** Build AI features people can trust | 2025 to 2026 | Live agent runs · Engineer · DemoLiveRun; Document review · Engineer · DemoDocReview |
| partnrup | **gen.video / PartnrUp,** Turn a product vision into something people can use | 2022 to 2025 | Creator partnerships · Designer · DemoKanban; Angular 1 to Vue 3 · Engineer · DemoVueMigration |
| gray | **Gray Television,** Move critical content without losing any | 2020 to 2022 | Station migration · PM · DemoStations; Migration tooling · Engineer · DemoTerminal |
| edulence | **Edulence,** Help customers adopt software | 2013 to 2015 | Client adoption · PM · DemoAdoption; Help desk · PM · DemoHelpdesk |

**Tile row:**

- Horizontal scroll-snap row that bleeds to the right edge of the viewport, so the second tile peeks.
- Tile: `min(680px, 84vw)` wide, 420px tall (340px on mobile), `#F3F3F1`, radius 24px.
- Agent tag top left. Pills bottom left (name) and bottom right ("Case study →", where the arrow reveals on hover and the pill turns black).
- Hover: tile lifts 3px, soft shadow, demo scales to 1.025.
- Pager dashes under the row (active dash is wider and black) that track scroll and are clickable.

**Demos:** 8 pure CSS keyframe loops (about 9s each) of small mock UIs. Port them from the prototype. Each is a plain component with no JS. They pause under reduced motion and only animate while in view (`animation-play-state` toggled by an IntersectionObserver composable).

The demo copy is illustrative sample data: invoice INV-2041 for $1,284.00, the creator types, the help desk questions and the "Daily use" chart. Keep it, and add a visually subtle `aria-label`/title noting it's an illustration.

**Case studies:**

- Clicking any tile in a group opens that company's case study inline below the row, and the page smoothly scrolls to it.
- The panel has the outcome title, a red mono tagline and a **Close case study ×** pill.
- **Sema4** uses SessionReplay: a fake browser window with URL `darrenjevon.me/work/sema4/{tab}` and a "Darren is replaying the project" status. Tabs are grouped **Strategy** (Brief, Board) and **Implementation** (Code, Shipped), with an autoplay scrubber that starts when the panel scrolls into view.
- **Other cases** use ProcessBoard: draggable sticky notes with Discover, Shape, Build and Verify steps, "tap to flip" backs showing "Why · Darren to add", "Tidy up" and "Watch Darren work" controls, plus a hover-to-highlight code sketch.
- Port the copy exactly from the prototype.
- **SEO:** case study content should be in the prerendered HTML even when closed. Render it with `hidden` and toggle it, or give each case its own route (`/work/sema4`, and so on) that the inline panel mirrors. **Preferred: give each case its own prerendered route** with its own title, description and OG image, and have the inline panel link to it. This is the single biggest SEO win on the site.

### 5.4 SpecularButton (CTA + Contact)

This is a port of React Bits "Specular Button" (MIT). The GLSL shaders and the JS loop are in the prototype's `sbInit()` method. Copy them, and keep an MIT attribution comment.

- **Base:** pill, `var(--color-cta)` background, white text, inset top highlight `rgba(255,255,255,.07)`, soft drop shadow.
- **Light layer:** a `<canvas>` overlay `inset: -24px`, WebGL2, drawing a thin white rim highlight that glides around the rim toward the pointer.
  - Proximity 250px, idle intensity 0.35, shine size 10°, fade 34°, thickness 1.2, glow 1.
  - Press flares the highlight.
  - Pointer listeners on `window` (passive). Only render while in view and while settling.
- **Fallback:** if WebGL2 is unavailable, hide the canvas. The button still looks right.
- **Hero CTA states:** glass at rest. On the Designer's click it animates to `#2B4BFF` and **stays blue** with a slow glow pulse; the arrow stays visible. A real click flashes blue on `:active`.
- **Dock Contact:** the same component at nav size. Blue only on `:active` and hover.

### 5.5 Darren AI (`#ai`)

> **Superseded by UPDATE.md** for layout (full-bleed, fit report overlay). The copy, working state, server route and fallback below still apply.

A dark rounded card section (`#0E0E0E`, radius 28px, centered max-width 1240px) with its own hero moment.

- **Copy:** label "(02) Darren AI · built by Darren", title **Tell me what you're hiring for.**, and the subcopy from the prototype.
- **Composer:** a native-feeling textarea labelled "Role or job description", with placeholder *Tell me a little about the role or paste the job description. I'll show you where my experience fits.*, plus three example chips: "AI agent platform role", "Founding product engineer", "Senior iOS engineer". Enter sends.
- **Note under the composer:** "Answers come only from Darren's verified experience."
- **Working state:** three named agents with status lines (scout is reading the role · matcher is finding the proof · inker is writing your brief), then a streamed answer.
- **Answer block:** a lead paragraph, "Verified technologies" chips (scramble-in), "Most relevant work" links into the case studies, and buttons **Get my résumé** · **Revise the role** · **Start over**.
- **Contact form:** appears only after an answer. It's titled "Contact Darren" with the line "Goes straight to him. No account needed." Fields are Name, Work email, Company or role (optional) and Message, plus a checkbox "Include the role details I entered above". Button: **Send to Darren**. Success state: "Thanks. Darren will be in touch."
- **Out-of-scope roles** (`H` story, e.g. iOS or Kubernetes): an honest, warm answer that points to the contact form. No fake fit.
- **Real behavior:** see section 7.

### 5.6 Evie (`#evie`)

A full-bleed section on `#0A0A0C`.

**Blends into the page:**

- Top and bottom fade from `var(--color-bg)` into `#0A0A0C` over about 34% of the section height, using an eased curve with many stops. Use `color-mix(in srgb, var(--color-bg) X%, #0A0A0C)` so it works in both themes.
- A second overlay fades the wall itself into the page color.
- The side shading and the spotlight are masked with the same eased curve so nothing creates a hard band.
- Section min-height about `clamp(1100px, 132vh, 1320px)`.

**Grid-motion wall** (inspired by vue-bits Grid Motion, custom code):

- 4 rows × 9 tiles of the Evie screens (`public/images/evie/`), each `clamp(150px, 13vw, 200px)` wide at a 390:844 aspect, radius 26px.
- The whole wall is rotated −15°.
- **Rows drift:** a slow sine drift with alternating direction, plus pointer-driven horizontal offset (±260px), lerped in one rAF loop that only runs while the section is in view.
- **Spotlight:** a radial gradient following the pointer (lerped) dims everything except where the cursor rests.
- **Reduced motion:** static wall.

**Text** (left, over a left-to-right dark fade, max-width 520px):

- Label "(03) Currently building" in `#8EA0FF`, then **Evie** (`clamp(40px, 5vw, 64px)`).
- Two paragraphs from the prototype.
- **Visit hievie.app ↗**: a white pill with a soft blue glow by default, a 2px lift and stronger glow on hover. No hint text.

**Mobile:** the wall fills the top and the text sits below it.

**Note on the screens:** 9 of the 10 show Bernadette's selfie inside the Evie editor, and `evie-main.webp` includes a small beach thumbnail with her daughter. Confirm with Bernadette before launch. If she says no, drop `evie-main.webp` from the wall.

### 5.7 About (`#about`) and closing

- **About:** port the copy exactly. The key lines are "I like getting close to the people doing the work." and "…I stay close after launch to help with rollout and adoption, so what we built actually gets used."
- **Closing:** *Tell me what you're building and what you want your customers to be able to do.*, then **Leave Darren a note** (opens the Darren AI contact path), then LinkedIn ↗.
- **Footer:** © {current year} Darren J Whyte, centered. Nothing else.

### 5.8 Dock nav

- Fixed bottom center, frosted pill.
- Items: `DW` · Work · Résumé · About · theme icon button · **Contact** (SpecularButton).
- Mono 13px. Links get a soft pill on hover: `#F2F2EF` in light, `rgba(255,255,255,.09)` in dark.
- **Résumé:** make it a real link to the PDF (section 7) or to `#ai`.
- **Active section:** highlight it with an IntersectionObserver.

---

## 6. Dark mode

The prototype bolts dark mode on with attribute selectors. **Don't port that.** Do it properly:

- **Tokens:** use the Tailwind `dark:` variant driven by a `.dark` class on `<html>`, and set all colors through the tokens in section 3.
- **No flash of the wrong theme:** a tiny inline script in `<head>` (via `useHead`) reads `localStorage['dw-theme']` before first paint and sets the class. Default to light. Optionally respect `prefers-color-scheme` when nothing is saved; ask Darren.
- **Wave transition:**
  1. On toggle, call `document.startViewTransition`.
  2. Flip the class synchronously inside the callback.
  3. Animate `::view-transition-new(root)` with `clip-path: circle(0 at x y)` growing to cover the viewport. Use 900ms, `cubic-bezier(.7,0,.25,1)`, and origin at the click point.
  4. Set `::view-transition-old(root), ::view-transition-new(root) { animation: none; mix-blend-mode: normal; }`.
  5. Do not await a rAF inside the callback; it deadlocks. Fall back to an instant switch when the API is missing or motion is reduced.
- **Toggles:**
  - Hero ThemeSwitch: a pill with a sliding knob (spring easing), sun/moon icons that rotate slightly when active, `role="group"`, and `aria-pressed` on each button.
  - Dock button: sun rolls out, moon rolls in.
- **Portrait:** stays the ink drawing on its light card in dark mode, with the card at `#EEEDE8` and a dark border. **Don't invert the ink** (it reads as a photo negative).
- **Specific dark rules:** SpecularButton uses `#1B1B1D`. Tiles are `#141414`. Sticky notes keep their pastel colors with dark text. The Darren AI and Evie sections are unchanged.

---

## 7. Server routes (the only dynamic parts)

Put them in `server/api/`. They run on Cloudflare Workers. Keep secrets in Wrangler secrets, never in the client.

### `POST /api/darren-ai`

- **Input:** `{ role: string, turnstileToken: string }`, with role capped at about 6,000 characters.
- **Checks:** verify Cloudflare Turnstile, then rate limit per IP (Workers rate limiting binding or KV).
- **Model call:** call an LLM API (Darren's choice, e.g. the Anthropic Messages API) with a system prompt that only allows facts from `content/darren-ai.ts`: his verified experience, technologies, case studies and years. No invented employers, metrics or skills. If the role doesn't fit, say so kindly and steer to contact.
- **Output:** stream back structured output: `{ lead, technologies[], relevantWork[{caseId, why}], fit: 'strong'|'partial'|'out-of-scope', storyId }`.
- **Client:** shows the three-agent "working" state while streaming, then renders the answer.
- **Fallback:** if the API is down, use the prototype's keyword router (`pick()` → stories A, B or H) so the section never breaks.

### `POST /api/contact`

- **Input:** `{ name, email, company?, message, includeRole, role?, turnstileToken }`.
- **Checks:** validate with a schema (zod or valibot), Turnstile, rate limit, and a honeypot field.
- **Send:** email Darren via his chosen provider (Resend, Postmark, or Cloudflare Email Routing's send binding).
- **Success:** return 200 and show the prototype's success copy.

### Résumé

- Prebuild static PDFs, one per story (AI product role, product engineer, general), into `public/resume/` with clean filenames, e.g. `Darren-Whyte-Resume-AI-Product.pdf`.
- **Get my résumé** downloads the one matching the answer. No runtime PDF generation.

---

## 8. SEO, social and AI-search setup

Use `@nuxtjs/seo` and fill in **real** values (ask Darren for anything marked TODO):

- **Site config:** url `https://darrenjevon.me`, name "Darren Whyte", default locale `en`, `indexable: true` only in production. Set a canonical on every page, with trailing slashes normalized.
- **Home meta:**
  - title: `Darren Whyte · Product engineer, embedded with customers`
  - description (~155 chars): `Darren Whyte is a product engineer in Fort Lauderdale who builds software customers love using. AI agent tools at Sema4.ai, the PartnrUp interface and more.`
- **Case routes:** each gets its own title and description from `content/work.ts`.
- **Open Graph and Twitter:** `og:type=website` (or `profile` on home), `og:site_name`, `og:image` 1200×630, and `twitter:card=summary_large_image`. Generate OG images at build time with nuxt-og-image using a custom template that matches the site: white, the ink portrait, the headline in Geist, mono meta line. One per page. If the renderer is trouble on Workers, prerender them as static PNGs.
- **Schema.org JSON-LD:**
  - `Person`: Darren J Whyte, jobTitle "Product engineer", address Fort Lauderdale FL US, `sameAs` LinkedIn / GitHub (TODO URLs), knowsAbout.
  - `WebSite`.
  - `ProfilePage` on home.
  - `CreativeWork` or `Article` per case route, with `author` as the Person.
- **Crawl files:** `robots.txt` (allow all in prod, disallow previews) and `sitemap.xml`, both from the module.
- **Favicons and manifest:** generate a set: `favicon.svg` (a "DW" monogram in Geist on white, plus a dark variant via `prefers-color-scheme`), `apple-touch-icon.png` 180×180, `site.webmanifest`.
- **Semantics:** exactly one `<h1>` ("Hi, I'm Darren Whyte.") and one `<h2>` per section. Use `<main>`, `<nav>`, `<section aria-labelledby>`, `<footer>`. Alt text on every meaningful image; decorative images use `alt=""`.
- **AI search:** an `llms.txt` at the root summarizing who Darren is, what he does and links to each case route. The `nuxt-ai-ready` submodule can help. Keep it factual and in sync with `content/`.
- **Analytics:** Cloudflare Web Analytics (cookieless, no banner needed).
- **Search consoles:** set up Google Search Console and Bing Webmaster Tools after the first deploy, and submit the sitemap.

---

## 9. Performance budget

Target **Lighthouse 95+** on all four scores, mobile, on the deployed URL.

- **LCP** under 1.8s, **CLS** under 0.05, **INP** under 150ms.
- **JS:** under 90KB gzipped on initial load, ideally much less. Lazy-load or hydrate on visible: DarrenAI, CaseStudy/SessionReplay/ProcessBoard, EvieWall and SpecularButton's WebGL (`<LazyX hydrate-on-visible>` or equivalent).
- **Fonts:** preload Geist 500 and Paper Mono, swap, and subset if easy.
- **Images:**
  - explicit width/height everywhere;
  - `loading="lazy"` and `decoding="async"` below the fold;
  - the portrait is the hero image, so `fetchpriority="high"` and no lazy-load;
  - Evie screens are already 390×844 WebP, so don't re-encode them bigger.
- **Animation:**
  - animate only `transform` and `opacity` where possible;
  - pause every loop and rAF when it's out of view;
  - one shared IntersectionObserver composable;
  - honor `prefers-reduced-motion` everywhere.
- **Caching:** hashed assets get `Cache-Control: public, max-age=31536000, immutable`; HTML gets a short cache plus revalidate.
- **Third parties:** none at load except Turnstile, which loads only when the composer or form is focused.

---

## 10. Accessibility

- **Focus:** keyboard reachable everything, with visible focus rings (2px `#2B4BFF`, offset 3px).
- **Decorative motion:** agent cursors, fake toolbars and demo tiles are `aria-hidden`.
- **Live regions:** the Darren AI answer area is `aria-live="polite"`.
- **Contrast:** check `#8A8A8A` mono on white against WCAG AA for small text. Darken to about `#6F6F6F` if it fails, and do the same check in dark mode.
- **Dialogs:** none. Case studies are inline and the Close button returns focus to the tile that opened it.
- **Targets:** 44px minimum on touch.

---

## 11. Working method for the agent

1. **Scaffold** Nuxt + Tailwind + Cloudflare preset + `@nuxtjs/seo`, and deploy an empty page to a preview `*.workers.dev` URL first.
2. **Foundations:** tokens, fonts, SectionShell and the dark mode plumbing (no flash, plus the wave).
3. **Build in page order:** hero (static first, then the timeline), marquee, work (groups, tiles, demos, then case studies), Darren AI (UI with the local fallback, then the API), Evie wall, About, closing, dock.
4. **Compare after each section:** check it side by side with `design-source/V2.dc.html` open in a browser at 1440px and 390px, in light and dark. Match spacing to within a few pixels.
5. **Then** SEO, OG images, `llms.txt`, the performance pass, and the accessibility pass.
6. **Ship** with a README covering local dev, env vars, how to edit content in `content/*.ts`, and how to deploy.

### Definition of done

- [ ] Every section matches the prototype in light and dark at 1440px and 390px.
- [ ] The hero sequence plays in order, nothing overlaps wrongly, agents stay on screen, and the CTA stays blue.
- [ ] The full headline and paragraph text are in the page source (View Source, not DevTools).
- [ ] Case studies have their own prerendered routes with unique meta and OG images.
- [ ] Darren AI works against the real API, falls back gracefully, and is protected by Turnstile and rate limiting.
- [ ] The contact form delivers to Darren's inbox.
- [ ] Lighthouse mobile: 95+ across the board on the production URL.
- [ ] Rich Results Test validates the Person and WebSite schema.
- [ ] No em dashes in any user-facing copy (search the repo for the character U+2014).
- [ ] There are no "Darren to add" placeholders left unless Darren has approved leaving them.

---

## 12. Open items for Darren

- LinkedIn and GitHub URLs for the footer and schema `sameAs`.
- The "Why" text for each process-board step (currently "Darren to add").
- Approval for Bernadette's photos in the Evie wall (see 5.6).
- Logo files, if wanted, for gen.video, Med Tech Worldwide, Nebular Agency, Edulence and Evie.
- LLM provider and API key for Darren AI; email provider for contact.
- The three résumé PDFs.
- Whether dark mode should follow the system setting when there's no saved choice.
