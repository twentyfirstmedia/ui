---
"@twentyfirstmedia/ui-core": minor
"@twentyfirstmedia/halo": minor
"@twentyfirstmedia/pro": minor
"@twentyfirstmedia/elements": minor
"@twentyfirstmedia/ui": minor
---

Small follow-ups from apps' drive and webmail, all optional:

- `Menu` items can be links: `href`, `target` (`rel` defaults to `"noopener noreferrer"` with `_blank`) and `download` render the item as `<a role="menuitem">`, so a new tab and "Copy link" work; `onClick` still runs and the menu closes.
- `FileBrowser itemMenu(item)`: the app's own actions in every item's "…" menu, files and folders, before "Move to trash" (e.g. "Open in Google Drive" as a link item).
- `MailComposer`: `cc={false}` / `bcc={false}` leave out the field and its toggle (recipients already in the draft still show); `sendLabel` and `sendingLabel` for the send button's words.
- `AccountSwitcher`: the `shortcut` only opens a switcher that can be seen (not hidden, `inert` or without size), the first one when several are mounted; `triggerLabel` (text or `(account) => string`) names the trigger, followed by the line under the address. New type `AccountSwitcherAccount`.
- `MailRulesEditor matchOption={false}` leaves out the all/any choice; rules then read "If all of these match".
