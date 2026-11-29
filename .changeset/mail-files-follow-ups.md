---
"@twentyfirstmedia/ui-core": minor
"@twentyfirstmedia/halo": minor
"@twentyfirstmedia/pro": minor
"@twentyfirstmedia/elements": minor
"@twentyfirstmedia/ui": minor
---

Follow-ups from apps' drive and webmail, all optional:

- `Modal` lies over the page in a portal (like `ConfirmDialog`), so `FileBrowser`'s "New folder" and "Move" dialogs do too; `inline` keeps it in place. A click on the backdrop closes it.
- `FileBrowser`: rights per item (`canRename`, `canMove`, `canTrash`), a word per upload (`note`), more list columns (`columns`). New `FilePicker`: a folder or a file picked in a dialog, loaded on demand (`pick`, `load`, `roots`, `onPick`).
- `MailHtml` allows only data images (`cid:` with `allowCid`) and takes the blocked note's words (`blockedLabel`).
- `InboxList`: marked search hits (`highlight` ranges, `snippet` as a node), `density="compact"`, Shift-click ranges (`onCheckedChange(ids, info)`), ↑/↓/Home/End between rows, `label`, `busy`, `focusId` and `data-id` per row.
- `MailThread`: `open` / `defaultOpen` / `onOpenChange` (a message that arrives opens) and `label`.
- `MailFolders`: `count`, `countTone: "signal"`, `countLabel`; links not followed when `onSelect` handles the pick; the server's refusal returned from `onCreate`/`onRename` shown inline; `parentPicker`, `canCreateIn`, `confirmMessage`.
- `MailComposer`: `format="text"`, a folded `quote`, attachment `note` and `thumb`, `onClose` that keeps the draft, quick "Send later" choices (`scheduleOptions`), `signatureUnavailable`, one sender as one field.
- `AccountSwitcher`: keyboard (search focused, ↑/↓, ↵), `shortcut` (⌘⇧A), `groupByDomain`, a `note` per address, `onHighlight`, values by `id`.
- `MailFilterBar` `toggles` and removable `chips`; `MailRulesEditor` `fields`, `ops`, `actionTypes`, `stopOption` (`MailRule.stop`), `reorderable`; `AutoReplyEditor` `withTime`, `contactsOnly`, `hint`; `SignatureEditor preview`.
- New `MailWorkspace`: folders, list and the open mail on hairlines, one pane at a time on phones with the way back.
