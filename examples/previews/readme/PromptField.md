# PromptField

A prompt that is used word for word, with the hint saying so (`verbatim={false}` hides it).

- **Avoid**: what the result must not show, as chips under the prompt (`avoid`, `onAvoidChange`).
- **Variables**: chips that insert `{name}` at the cursor; the ones already in the text are ticked.
- **Insert from library**: `library` lists saved prompts in a small menu and inserts one at the cursor; or `onLibrary(insert)` opens your own picker.
- A character counter; past `max` the field and the counter turn red, typing goes on.
- `libraryMode="replace"` makes a library entry (or `onLibrary`'s callback) replace the whole text instead of inserting at the cursor. It goes through the browser's editing, so Ctrl/⌘+Z brings the old text back, and screen readers hear that it was replaced.
