---
"@twentyfirstmedia/ui-core": minor
"@twentyfirstmedia/halo": minor
"@twentyfirstmedia/pro": minor
"@twentyfirstmedia/elements": minor
"@twentyfirstmedia/ui": minor
---

Creator: editing tools for apps that make images with AI.

- `MaskEditor`: paint the part of an image to change with a brush, an eraser or a rectangle (B, E, R; `[` `]` size; undo, redo, clear), or pick a quick area without a pointer; or switch to outpaint and extend the frame by dragging a handle per side, by the arrow keys or with presets (1:1, 4:5, 9:16, 16:9, zoom out). `onSubmit` gets the prompt and the mask as a PNG data URL at the image's size (white = change) or the padding per side; a `ref` exports the mask (`toDataURL`, `toBlob`). Pure helpers `maskHistory`, `maskRegion`, `outpaintPreset`, `clampPadding`, `renderMask`.
- `OverlayEditor`: place a logo or a product face on an image: move, scale and turn it by pointer or keyboard, set its opacity, see the detector's confidence and a "Needs review" state below a threshold. Helpers `clampOverlay`, `overlayKey`.
- `JobTray`: the background jobs as a collapsible panel (progress or an indeterminate bar, step, estimated cost, cancel, retry, clear finished) or as a pill with a count for the top bar that opens the list (a sheet on phones); finished and failed jobs are announced to screen readers.
