# PromptField

A prompt that is used word for word, with the hint saying so (`verbatim={false}` hides it).

- **Avoid**: what the result must not show, as chips under the prompt (`avoid`, `onAvoidChange`).
- **Variables**: chips that insert `{name}` at the cursor; the ones already in the text are ticked.
- **Insert from library**: `library` lists saved prompts in a small menu and inserts one at the cursor; or `onLibrary(insert)` opens your own picker.
- A character counter; past `max` the field and the counter turn red, typing goes on.
