# MaskEditor

Paint the part of an image an AI model should change, or extend the image's frame.

- **Inpaint**: a brush, an eraser and a rectangle paint a mask over the image (B, E, R; `[` `]` for the size; ⌘Z / ⇧⌘Z undo and redo; "Clear mask"). Painting works with one finger on touch screens; only the canvas blocks scrolling. Quick areas (whole image, halves, centre) make a mask without a pointer.
- **Outpaint**: the image sits in a frame with a handle on every side. Drag a handle, or focus it and use the arrow keys (Shift for bigger steps); presets extend to 1:1, 4:5, 9:16, 16:9 or zoom out. Each side shows how far it grows.
- `onSubmit` gets the mode, the prompt and either the mask (a PNG data URL at the image's size, white where it should change, plus the strokes) or the padding per side in pixels. Return a Promise to show "Working…" until it settles. A `ref` offers `toDataURL`, `toBlob`, `undo`, `redo` and `clear`.
- Mode, prompt, tool, brush size, strokes and padding can each be controlled. The mask is drawn in the signal colour from the tokens; the component loads nothing but the image you pass.
- **Your own presets**: `outpaintPresets` replaces the built-in presets with exactly what your server can do, each side as a share of the image's side (`{ id: "left", label: "Extend left", frame: { top: 0, right: 0, bottom: 0, left: 0.5 } }`); `maxPadding` then grows to fit the largest preset. With `snapToPresets` a dragged side settles on the nearest preset (or back to no extension) and the arrow keys on a handle jump to the next preset that way. The chosen preset's `id` comes as the second argument of `onPaddingChange` and as `preset` in `onSubmit`, and the status line names it.
