---
"@twentyfirstmedia/ui-core": minor
"@twentyfirstmedia/halo": minor
"@twentyfirstmedia/pro": minor
"@twentyfirstmedia/elements": minor
"@twentyfirstmedia/ui": minor
---

Creator components for apps that make AI people and their content:

- `CharacterSheet`: the views of a person (front, three-quarter, side, back or any panels) per version, with the version stepper, "Make current", "Regenerate" with the modes keep, evolve and fresh, the states queued, generating, ready and failed per sheet and per view, and two versions side by side.
- `ReferenceBoard` and `ReferenceTile`: reference images with a role (face, body, hair, outfit, pose, location, lighting, style or your own), a strength (loose, normal, exact) and an on/off switch; sorted by dragging or with the keyboard (announced to screen readers), an upload tile, optional sections per role.
- `ModelCompare`: two to eight results of the same prompt with model, time, cost and size, "Pick winner" and an optional before/after slider per result (uses `BeforeAfter`).
- `PromptField`: a prompt used word for word, with an "Avoid" chip list (uses `TagInput`), variables inserted at the cursor, a character counter and "Insert from library".
