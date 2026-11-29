# MailFolders

The folder tree of a mailbox: standard folders with their icons (inbox, drafts, sent, scheduled, starred, archive, junk, trash) and your own folders, nested, with unread counts.

Each folder has a menu, from its "…" button, a right click or Shift+F10: a new folder inside, rename and delete for own folders, and "Empty folder" for trash and junk. Deleting and emptying ask first. Renaming and new folders are edited in place (Enter saves, Esc cancels). Folders with `href` render as links (`linkAs`).

- `folderMenu(folder)` adds items to a folder's "…" menu (rules for this folder, the
  out-of-office reply …); `footer` sits under the folders (a status line such as
  "Out-of-office reply on").

- `count` shows a number that is not unread mail (drafts waiting, planned mails) in place of
  `unread`; `countTone: "signal"` paints it in the signal colour (something waits for a person) and
  `countLabel` is what a screen reader says ("2 drafts waiting for you"), not "unread".
- A folder with `href` is a link; with `onSelect` the pick is yours and the link is not followed
  (⌘/Ctrl-click still opens a new tab).
- The mail server may refuse a name: `onCreate` and `onRename` return (or resolve) a string to keep
  the editor open with that message under it; a rejected Promise shows its message.
- `parentPicker` puts a "Inside" select beside a new folder's name: the top level or any folder
  `canCreateIn(folder)` allows. `canCreateIn` also decides where "New folder inside" is offered
  (e.g. not in the standard folders).
- `confirmMessage(folder, kind)` is the text of the delete and empty confirmations ("12 mails go to
  the trash").

```tsx
<MailFolders
  folders={[
    { id: "drafts", label: "Drafts", role: "drafts", count: 2, countTone: "signal",
      countLabel: "2 drafts from agents waiting" },
    { id: "clients", label: "Clients", href: "/mail/clients" },
  ]}
  onSelect={openFolder}
  parentPicker
  canCreateIn={(f) => !f.role}
  onCreate={async (name, parent) => {
    const r = await api.createFolder(name, parent);
    if (!r.ok) return r.message; // shown under the name
  }}
  confirmMessage={(f, kind) => `${f.total} mails ${kind === "empty" ? "are deleted" : "go to the trash"}.`}
/>
```
