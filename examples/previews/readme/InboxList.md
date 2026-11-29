# InboxList

Webmail pieces: `AccountSwitcher` (one login, every address), `InboxList` (with agent state per mail), `MailThread`, `SignatureEditor`, `AttachmentPreview`.

AccountSwitcher: `accounts` ({id, address, domain, unread, note, tone}), `value` (an account's `id`, else its address; null = all inboxes), `onChange`, `unread`, `allLabel`.
InboxList: `items` ({id, from, time, subject, snippet, unread, to, agent: {label, tone}, tags}), `selected`, `onOpen`.
MailThread: `subject`, `messages` ({id, from, to, time, snippet, body, agent, tint, agentNote, attachments}), `reply` (node). Oldest collapsed, newest open; agent mails carry a signal edge.
SignatureEditor: `value` / `onChange` ({name, role, company, phone, website}), `fields`, `note`, `extra`, `preview`.
AttachmentPreview: `name`, `meta`, children (the document on paper), `facts` (KeyValue), `found`, `actions`, `onClose`.

## Slots for your app

What an app puts at a mail, and where it goes:

| Need | Where |
|---|---|
| An agent's draft with its approval (A–D) at the mail | `MailThread` `after` (thread) or `messages[].after`; in the composer `MailComposer before` |
| "Hand to agent", reply and other buttons | `MailThread actions` (thread) or `messages[].actions` (the open message) |
| Print, download .eml, save to your drive | `MailThread menuItems` / `messages[].menuItems`, `MailComposer menuItems`, `InboxList rowMenu` |
| A receipt handed to bookkeeping, an attachment saved to your drive | `MailThread attachmentMenu(attachment, message)` |
| An invitation card above the body | `messages[].before` with `EventInvite` |
| Unsubscribe | `MailThread unsubscribe` (one click, RFC 8058) |
| Attach from your drive | `MailComposer attachSources` |
| A badge in the list ("Draft waiting for you") | `InboxList` item `meta` |
| Rules and the out-of-office reply from the folder menu | `MailFolders folderMenu`, `footer` |

- `InboxList` items take `date` instead of `time`: the time today, the date before, in
  `UIProvider timeZone` (`now` for stable tests); `MailThread` messages too.
- Attachments take `href` (opens or downloads the file).

## Search hits, density, selection and keys

- Items take `highlight` ranges (`[start, end)`) from your search server for `from`, `subject` and a
  string `snippet`; the hits are marked. `snippet` also takes your own node.
- `density="compact"` puts sender, subject, tags and time on one line without the snippet.
- With `selectable`, Shift-click on a checkbox ticks (or unticks) the range from the row ticked
  last; `onCheckedChange(ids, { id, checked, range })` says what happened.
- ↑/↓, Home and End move between the rows (letters stay with your app, e.g. J/K). Every row has
  `data-id`; `focusId` focuses a row when it changes (after J/K, a move or a delete), also once a
  row that was not there arrives.
- `label` names the list ("Inbox, 24 messages"), `busy` marks it as loading.

```tsx
<InboxList
  items={hits.map((h) => ({ ...h, highlight: { subject: h.subjectRanges } }))}
  density={settings.compact ? "compact" : "comfortable"}
  selectable
  checked={checked}
  onCheckedChange={setChecked}
  focusId={focused}
  label={`Inbox, ${total} messages`}
  busy={loading}
/>
```

## MailThread: which messages are open

- `open` / `defaultOpen` (ids) / `onOpenChange` decide which messages are open; by default the
  newest. A message that arrives opens (also when controlled, through `onOpenChange`).
- `label` names the conversation as a region ("Conversation with 2 messages").

## AccountSwitcher by keyboard

- The search has the focus when it opens; ↑/↓ and ↵ pick, Escape closes. `shortcut` opens it with
  ⌘⇧A / Ctrl+Shift+A from anywhere.
- `groupByDomain` puts the addresses under a heading per domain; an account's `note` ("Not
  syncing", in the `tone` colour) replaces its domain line.
- `onHighlight(value)` reports the entry under the pointer or the keys (load it ahead).
- `value` and `onChange` use an account's `id` when it has one.
- The shortcut only opens a switcher that can be seen: not one in a hidden layout (`display: none`,
  `visibility: hidden`), inside `inert` or without a size. With several on the page (a desktop and
  a phone layout both mounted), the first one that can be seen opens.
- `triggerLabel` names the trigger for screen readers, as text or from the picked address (`null`
  for all inboxes). Keep the shown words in it (the address, or "All inboxes"): a name that leaves
  out what is on screen fails WCAG 2.5.3. The line under them (domain, note, count) follows after a
  comma ("Mailbox: a@example.com, Not syncing").

```tsx
<AccountSwitcher
  accounts={accounts}
  value={mailbox}
  onChange={setMailbox}
  shortcut
  triggerLabel={(a) => (a ? `Mailbox: ${a.address}` : "Mailbox: all inboxes")}
/>
```

## SignatureEditor: the preview as it goes out

`preview` replaces the built-in preview with your own rendering (a node, or a function of the
fields), e.g. by the rule your server adds the signature with (`-- ` and the lines under it).
