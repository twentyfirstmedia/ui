# PostCard

A social post as a card: the media in its format (feed 4:5, square 1:1, story and reel 9:16), its status (draft, in review, scheduled, publishing, live, failed), the channel, the caption with a character counter (`maxCaption`, default 2200, red when over), the scheduled or published time in the provider's locale and an ad or paid-partnership label (`post.ad`).

- `href` (with `linkAs`) or `onOpen` makes the whole card open the post: one link or button stretched over the card (no nested buttons), with the checkbox, links and `actions` clickable above it and a focus ring around the card. `selectable` adds a checkbox for bulk actions (`selected`, `onSelectedChange`).
- `showCaptionCount={false}` hides the counter, for overview grids; keep it in editors.
- `actions` go under the post; a failed post shows `post.error`.
- Cards fill a grid: give the grid the column width, the card keeps its format.
