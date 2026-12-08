# OverlayEditor

Place one overlay, a logo or a product face such as a watch dial, on an image: drag it, scale it from the corner, turn it with the handle above, and set its opacity. The arrow keys move it, `+` and `-` scale and `[` `]` turn it (Shift for bigger steps); the sliders do the same.

`value` is `{ x, y, scale, rotation, opacity }` relative to the image (centre 0–1, width as a share of the image's width), so it maps to any resolution. `confidence` (0–1, e.g. from a detector) shows as a percentage; below `reviewThreshold` (default 0.7), or with `needsReview`, the editor is marked "Needs review" with an optional `reviewReason`. `onApply` may return a Promise.
