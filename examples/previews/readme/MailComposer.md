# MailComposer

Writing a mail: from (a select when you may send from several addresses), To, Cc and Bcc as `RecipientInput`, subject, the text in the `RichTextEditor`, the signature with a switch, and attachments.

- **Attachments**: `onFiles` gets the files picked on the device; `attachSources` adds places such as "From Drive" (your picker). Uploads show their progress; Send waits for them.
- **Draft**: the whole draft goes to `onChange`; `saved` and `savedAt` show "Draft saved 10:42".
- **Sending**: Send or ⌘/Ctrl+Enter. With `onUndoSend` a toast offers Undo for `undoSeconds` (default 10); hold the mail that long. "Send later" picks a date and time (`onSchedule`).

- `before` sits above the fields: the `ApprovalCard` of an agent's draft (the draft is in the
  composer, A–D above it), or a note on where the reply goes.
- `menuItems` adds a "…" menu to the head (print, download as .eml, save to your drive).
- `attachSources` lists more places to attach from ("From Drive", opening your picker) beside
  "From this device".
- "Send later" picks the day and time in `UIProvider timeZone` and hands back the real moment.

- `format="text"`: a plain text field for mail sent as text/plain (the draft's `text`), where bold
  or a list would be lost on the way out; the default `"html"` uses the RichTextEditor.
- `quote` is the quoted original under the text and the signature, folded behind "Show quoted text".
- Attachments take a `note` ("Being checked …", beside the progress or in place of the size) and a
  `thumb` image.
- `onClose` adds a close button that keeps the draft, beside `onDiscard`, which throws it away.
- "Send later" offers quick choices before the date and time: tomorrow morning, tomorrow afternoon
  and next Monday morning by default, your own with `scheduleOptions` (`{ label, at }`), none with
  `false`.
- `signatureUnavailable` switches the signature off and disables the switch with your word ("This
  address has no signature").
- With one sender the From field stays one field (read only), as with several.

```tsx
<MailComposer
  format="text"
  senders={[{ address: "support@example.com", name: "Support" }]}
  quote={original.text}
  onClose={keepDraft}
  onDiscard={discard}
  scheduleOptions={[{ label: "After the weekend", at: mondayAt9 }]}
  signatureUnavailable={signature ? undefined : "This address has no signature"}
/>
```

- `cc={false}` and `bcc={false}` leave out that field and its toggle (your server or this kind of
  mail has none). Recipients a draft already carries in `cc` or `bcc` still show, so nobody gets
  the mail without being seen.
- `sendLabel` and `sendingLabel` replace the send button's words ("Send", "Sending…"), e.g. when
  the mail goes to an approval first.

```tsx
<MailComposer
  bcc={false}
  sendLabel="Send for approval"
  sendingLabel="Asking for approval…"
  onSend={askForApproval}
/>
```
