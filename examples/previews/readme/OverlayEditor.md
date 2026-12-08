# OverlayEditor

Place one overlay, a logo or a product face such as a watch dial, on an image: drag it, scale it from the corner, turn it with the handle above, and set its opacity. The arrow keys move it, `+` and `-` scale and `[` `]` turn it (Shift for bigger steps); the sliders do the same.

`value` is `{ x, y, scale, rotation, opacity }` relative to the image (centre 0–1, width as a share of the image's width), so it maps to any resolution. `confidence` (0–1, e.g. from a detector) shows as a percentage; below `reviewThreshold` (default 0.7), or with `needsReview`, the editor is marked "Needs review" with an optional `reviewReason`. `onApply` may return a Promise.

**Perspective**: with `perspective` the editor adds "Squash" and "Tilt" sliders for the value's `squash` (0.1–1, the short axis against the long one; default 1) and `tilt` (−90…90°, which way it is foreshortened; default 0), so a round dial on a wrist seen at an angle becomes the matching ellipse. The preview draws them as `rotate(tilt) scaleY(squash) rotate(−tilt)` on the overlay image, `.tf-overlayed-art`, a stable class you may style. `showOpacity={false}` hides the opacity slider; the preview then uses `previewOpacity` (default 1).
