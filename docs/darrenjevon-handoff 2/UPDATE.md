# UPDATE: latest design changes

This file wins over HANDOFF.md and over your memory of the earlier prototype. `design-source/V2.dc.html` is the new source of truth for every change below. Port markup, copy, CSS and timing from it exactly.

## 1. Global

- **Page guide lines.** Two 1px vertical lines run the full height of the page at `left/right: clamp(24px, 6vw, 96px)`. They sit on a `z-index: -1` layer inside an isolated root (`position: relative; isolation: isolate`), so they show in open space and pass under sections and demos. Light `#F0F0EC`, dark `#1E1E1E`. The faint center line stays in the hero only. Prototype: `.pgguide`.
- **Hero meta line:** `Product engineer · Fort Lauderdale, FL`.
- **Footer:** only `© {year} Darren J Whyte`, centered.
- **Demo captions:** under each Work demo, Geist 15 to 16.5px, line-height 1.6, `#3D3D3D` (dark `#BDBDB8`), max-width 760px. Prototype: `.dicap`.

## 2. Work section (replaces HANDOFF 5.3 tiles and case studies)

Keep the header, intro and filter pills. Each company group now has the same shape:

1. Group header line (company, outcome, years). Edulence's outcome is now **Ship sites and apps that agents actually use**.
2. An h3 demo title with a mono subline on the right.
3. A live demo in a rounded frame (`.di` base) with a **brand-colored top bar**, a status label and a **Replay** button.
4. The caption.

**Demo rules (all four):**

- Each demo autoplays once when 40 to 45% visible (IntersectionObserver), then stays interactive.
- Replay restarts it.
- Reduced motion jumps straight to the final state.
- All timers are cleared on unmount.
- Build each one as a component with a small state machine, ported from the matching prototype methods.
- Sample data is illustrative and the captions say so. Keep it as is.

| Group | Demo | Top bar | Prototype state + methods | CSS prefix |
|---|---|---|---|---|
| Sema4.ai | **Document Intelligence**: chat composer types "Analyze my document", receipt attaches, agent steps + streamed answer, receipt scans with bounding boxes, split view with Extracted fields panel, tax auto-corrected 1.43 to 1.34, "Saved as eval labels". Click any value to edit it. | Sema4 green `#2E5842`, inline white Sema4 hexagon SVG, "Agent · Document Intelligence" | `di`, `dr`, `diPlay`, `diStop`, `diFinal`, `diAnswer` | `.di`, `.dr`, `.s4bar` |
| gen.video / PartnrUp | **Creator Workspace**, Airtable style: import modal (xlsx + typed handles), rows stagger in, "+" field-type menu, Product / Cost / Contract / Signed / UGC columns slide in, "Contracts pending" view with filter, then a **Creator cards** gallery view as the last step (photo cards). Views and status pills are clickable. Footer shows records, Avg ER, Sum cost. | PartnrUp blue `#5271FF`, tabs band `#3F5EF0`, P mark in a white tile | `pu`, `puPlay`, `puStop` | `.pu`, `.pc-`, `.puc` |
| Gray Television | **Station Migration** console: 62-square station grid, big counter ending on **4M+**, six station rows with stage-colored progress (Ingest, Convert, Validate, Import), WOIO fails at Validate, fix shipped, `php artisan queue:retry --queue=woio-validate` types, retry, all green. Visitors can click **Re-run**. Light by default, dark in dark mode via CSS vars (`--gi --gc --gv --gok --gerr`). | Gray navy `#1D3F8A`, G mark in a white tile | `gr`, `grPlay`, `grFix`, `grType`, `grStop` | `.gr` |
| Edulence | **Agent Platform**, two tabs. WordPress: new agent site form fills, 4 provisioning steps, browser preview builds from skeletons, "Live". K2: SmartForm article, workflow Draft to Published, Users & roles grid (checkboxes clickable). | WP charcoal `#23282D`, blue "e" tile | `ed`, `edPlay`, `edStop`, `edFinal` | `.ed` |

Old tile rows, pager dashes, SessionReplay and ProcessBoard are gone. Don't build them. Case-study routes (`/work/sema4` etc.) are still welcome for SEO: render the demo title, caption and the case copy there.

## 3. Darren AI (replaces HANDOFF 5.5 layout)

- **Section:** full-bleed dark band (`#0E0E0E`, no radius, no side margin), content centered at 820px. It flows straight into Evie: Evie's top fade now starts from `#0E0E0E` (`--gmtop`), and Evie has no top margin.
- **Composer:** unchanged.
- **On send, open a full-screen Fit Report overlay** (`.fr`). It follows the site theme, has a solid background, closes with Esc or the close button, and locks body scroll while open.
  - **Top bar:** "D." avatar, "Darren AI", "Fit report · answers only from verified experience", close button.
  - **Left rail (sticky):** the role (clamped), Edit role, Get my résumé, Contact Darren, Start over.
  - **Report:**
    1. The working state (3 agents).
    2. A large streamed **Fit summary**.
    3. **What you need / What Darren did** rows. Each row has a requirement, the proof, and a "See it in {company} ↗" link. Rows whose keywords appear in the role get an "In your description" tag.
    4. **Verified tech** chips. Chips mentioned in the role are filled with the accent.
    5. **See the work** cards in brand colors. A card click closes the overlay, resets the filter to All work, and smooth-scrolls to that demo.
  - **Contact** is a right-side drawer with the message prefilled and the "include role" box checked.
  - The row and card data per story (A, B, H) is in the `fr` block of `renderVals()`. With the real `/api/darren-ai`, return `needs[{need, proof, demoId, keywords}]` alongside the existing fields.
- **After closing**, the section shows a "Your fit report" bar with Open report and Start over.
- **Dock "Contact" without a role** opens the in-section contact form. Inputs are rounded 12px boxes on `#171718` with a `#2C2C2E` border. Focus is a `#8EA0FF` border plus a 4px soft ring, never the browser outline. Custom checkbox.

## 4. Dark mode

Every demo has explicit dark styles in the prototype (search `.thm.dk .di`, `.thm.dk .pu`, `.thm.dk .gr`, `.thm.dk .ed`, `.thm.dk .dr`). Rules worth knowing:

- The Sema4 receipt stays white paper with dark ink in both modes.
- The Edulence site preview stays white.
- Disabled buttons ("Import 6 creators", "Create site") look disabled until ready.

## 5. Mobile (≤640px)

Port the `@media (max-width:640px)` block that sits right above `@keyframes hpop` in the prototype. In short:

- Demo top bars drop secondary text.
- The PartnrUp table scrolls sideways.
- The Gray rows become station, progress and job id.
- Edulence shows the site preview, without the form.
- The Fit Report is one column with full-screen cards and drawer.

Check every demo at 390px wide after it finishes playing.

## 6. Assets

New files are in `public/` and mapped in ASSET-MAP.md: Gray and PartnrUp marks, and six creator photos (Unsplash license, free commercial use, no credit required).
