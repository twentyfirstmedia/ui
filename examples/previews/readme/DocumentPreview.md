# DocumentPreview

A change to a document: text documents as a line diff of `before` and `after` (unchanged runs folded, `context` lines kept), spreadsheets as the cells before → after (`cells`, with the `range`). `href` opens the document (`linkAs` for a router).

- `lines` takes a line diff you already have (`DiffLine[]`) instead of `before` / `after`.
- `label` names the cells table (default the `title` when it is a string).
