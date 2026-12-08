---
"@twentyfirstmedia/ui-core": minor
"@twentyfirstmedia/halo": minor
"@twentyfirstmedia/pro": minor
"@twentyfirstmedia/elements": minor
"@twentyfirstmedia/ui": minor
---

OverlayEditor and MaskEditor follow-ups (all optional, defaults unchanged):

- `OverlayEditor`: the value takes `squash` (0.1–1, default 1) and `tilt` (−90…90°, default 0); `perspective` shows "Squash" and "Tilt" sliders and the preview draws them as `rotate(tilt) scaleY(squash) rotate(−tilt)` on `.tf-overlayed-art` (now a documented, stable class). `showOpacity={false}` hides the opacity slider; the preview then uses `previewOpacity` (default 1). New helper `overlayPerspective`.
- `MaskEditor`: `outpaintPresets` (`{ id, label, frame }`, each side a share of the image) replaces the built-in frame presets, and `maxPadding` grows to fit them; `snapToPresets` snaps a dragged side to the nearest preset and makes the arrow keys jump between presets. With either, `onPaddingChange` gets the matching preset id as its second argument, `onSubmit` gets `preset`, and the status line names it. New helpers `framePadding`, `nearestFrame`, `stepFrame`; new type `OutpaintFramePreset`.
- New strings `overlaySquash`, `overlayTilt`, `overlayPerspective`, `maskPresetActive` and `maskSnapKeys` in `CREATOR_EDIT_STRINGS`.
