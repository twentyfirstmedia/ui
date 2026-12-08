# CharacterSheet

The views of one AI person (front, three-quarter, side, back, or any list of panels you pass) per version.

- `versions`: each with its `panels` (label, `src`, optional `state`), `meta` and optional `state`. The newest is shown first; the stepper "‹ 3/3 ›" moves between them (`version`, `onVersionChange`).
- `current` + `onMakeCurrent`: "Make current" shows on a ready version that is not in use.
- `onRegenerate(mode)`: "Regenerate" opens a small menu with **keep** (the same person in new pictures), **evolve** (the same face, the rest may change) and **fresh** (a new person from the prompt).
- States per sheet and per panel: queued, generating (with a shimmer, still with reduced motion), ready, failed with its `error`.
- "Compare" shows two versions side by side, each picked from a menu (`compare`, `onCompareChange`).
- `onPanelOpen` makes each ready view a button, e.g. to open it large.
