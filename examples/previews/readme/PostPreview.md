# PostPreview

The post as the channel will show it, inside a phone frame: the account with avatar and verified mark, the media, the action row and the caption folded after `captionPreview` characters behind "more". Stories and reels fill the frame with the header and caption on the picture.

"Grid" shows the profile's grid in three columns with this post first and marked, so you see how it sits next to the last posts (`posts`). `view`/`onViewChange` make the switch controlled; `showViewSwitch={false}` hides it. It is at most 340px wide and fits a drawer at 320px.
