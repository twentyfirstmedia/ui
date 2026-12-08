# PostCard

A social post as a card: the media in its format (feed 4:5, square 1:1, story and reel 9:16), its status (draft, in review, scheduled, publishing, live, failed), the channel, the caption with a character counter (`maxCaption`, default 2200, red when over), the scheduled or published time in the provider's locale and an ad or paid-partnership label (`post.ad`).

- `href` (with `linkAs`) or `onOpen` makes the media open the post; `selectable` adds a checkbox for bulk actions (`selected`, `onSelectedChange`).
- `actions` go under the post; a failed post shows `post.error`.
- Cards fill a grid: give the grid the column width, the card keeps its format.
