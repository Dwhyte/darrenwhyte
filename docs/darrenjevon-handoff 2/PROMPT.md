The design for darrenjevon.me changed. The updated package is in this folder.

1. Read `UPDATE.md` first. It lists every change and replaces sections 5.3 (Work) and 5.5 (Darren AI) of `HANDOFF.md`. Everything else in HANDOFF.md still applies (stack, tokens, SEO, performance, accessibility, server routes).
2. Treat `design-source/V2.dc.html` as the source of truth. Port markup, copy, CSS and animation timing from it exactly. Swap every `/_blob/<id>` using `ASSET-MAP.md`.
3. Build the four Work demos (Sema4 Document Intelligence, PartnrUp Creator Workspace, Gray Station Migration, Edulence Agent Platform) as Vue components. Each one gets its own small state machine ported from the matching prototype methods. Each autoplays once in view, has a Replay button, respects reduced motion and clears its timers on unmount.
4. Build the full-screen Darren AI Fit Report overlay and contact drawer. Make the Darren AI section full-bleed and flow into Evie. Add the page-length guide lines.
5. Match light mode, dark mode and mobile at 390px for every section. Compare side by side with the prototype before calling anything done.

Work section by section and commit after each one. When the prototype and UPDATE.md disagree, UPDATE.md wins. Ask me before changing any copy.
