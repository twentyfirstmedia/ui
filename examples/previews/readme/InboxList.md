# InboxList

Webmail pieces: `AccountSwitcher` (one login, every address), `InboxList` (with agent state per mail), `MailThread`, `SignatureEditor`, `AttachmentPreview`.

AccountSwitcher: `accounts` ({address, domain, unread}), `value` (null = all inboxes), `onChange`, `unread`, `allLabel`.
InboxList: `items` ({id, from, time, subject, snippet, unread, to, agent: {label, tone}, tags}), `selected`, `onOpen`.
MailThread: `subject`, `messages` ({id, from, to, time, snippet, body, agent, tint, agentNote, attachments}), `reply` (node). Oldest collapsed, newest open; agent mails carry a signal edge.
SignatureEditor: `value` / `onChange` ({name, role, company, phone, website}), `fields`, `note`, `extra`.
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
