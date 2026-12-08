---
"@twentyfirstmedia/ui-core": minor
"@twentyfirstmedia/halo": minor
"@twentyfirstmedia/pro": minor
"@twentyfirstmedia/elements": minor
"@twentyfirstmedia/ui": minor
---

Creator components, follow-ups from an app using them (all optional, defaults unchanged):

- `PostCard`: `showCaptionCount` (default true) hides the caption counter in overview grids. With `onOpen` or `href` the whole card opens the post: one button or link stretched over the card (no nested buttons), with the checkbox, links and `actions` clickable above it and the focus ring around the card.
- `ReferenceBoard`: `groupLayout="columns"` (with `groupByRole`) puts the role sections side by side in equal, top-aligned columns once the board is about 960px wide (a container query on the board), stacked below that.
- `ModelCompare`: `onOpen(resultId)` makes each finished picture a button ("View larger: <model>", new string `enlargeResult`) for a full-screen view; with a before/after slider the area outside the handle opens it.
- `PromptField`: `libraryMode="replace"` makes a library entry replace the whole text through the browser's editing, so Ctrl/⌘+Z brings the old text back (new string `promptReplaced`, announced politely).
