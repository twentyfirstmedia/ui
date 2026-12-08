# ReferenceBoard and ReferenceTile

Reference images for a generation, each with a **role** (face, body, hair, outfit, pose, location, lighting, style, or your own role with a name in `roleLabels`), a **strength** (loose, normal, exact) and an **on/off switch** that keeps the image but leaves it out of the next generation.

- Sort by dragging the grip, or with the keyboard: Space picks a tile up, the arrow keys move it, Space drops it and Escape puts it back. Every step is announced to screen readers.
- `onUpload(files, role)` shows an upload tile (click or drop); upload the files yourself and add items with `state: "uploading"` and `progress`.
- `groupByRole` shows a section per role, each with its own upload tile; tiles then move within their role.
- `ReferenceTile` is one tile on its own, for your own layouts.
- `groupLayout="columns"` (with `groupByRole`) puts the role sections side by side in equal, top-aligned columns once the board is about 960px wide; it measures the board (a container query), not the window, and stacks them below that. Upload tiles and sorting work in every column.
