---
"@twentyfirstmedia/ui-core": minor
"@twentyfirstmedia/halo": minor
"@twentyfirstmedia/pro": minor
"@twentyfirstmedia/elements": minor
"@twentyfirstmedia/ui": minor
---

Creator: posts and planning for apps that make social content.

- `PostCard`: a post in its format (feed 4:5, square 1:1, story and reel 9:16) with status (draft, in review, scheduled, publishing, live, failed), channel, caption with a character counter (`maxCaption`), scheduled or published time, an ad disclosure, selection for bulk actions and a link or `onOpen`.
- `PostPreview`: the post in a phone frame as the channel shows it (stories and reels full height, the caption behind "more") or the profile's three-column grid with the post marked.
- `ContentCalendar`: a month of thumbnails with a status dot per post, "+n" for full days and "+" on empty ones; drag (or Space, arrows, Enter) to reschedule with the time of day kept; an agenda on phones; the week starts per locale.
- `ReelPlayer`: a 9:16 video tile with AssetCard's states, play/pause, seek, time and mute; muted autoplay only, never with reduced motion.
- `captionLength` (counts what a person sees as one character) and `weekStartOf(locale)`.
