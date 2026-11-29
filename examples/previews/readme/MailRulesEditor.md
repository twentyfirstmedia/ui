# MailRulesEditor

Rules for incoming mail: if all (or any) of the conditions match (from, to, subject or text contains, doesn't contain, is, starts or ends with), then run the actions (move to a folder, archive, mark as read, star, forward, hand to an agent, delete). Each rule has a name and can be switched off. The value is a list of `MailRule`s; `onSave` adds a save button.

- `before` sits above the rules (a note, the mailbox they belong to); `footer` adds controls next
  to "Save rules".

- `fields`, `ops` and `actionTypes` offer only what your mail server understands, in your order
  (`fields={["from", "to", "subject"]}`, `ops={["contains"]}`,
  `actionTypes={["move", "markRead", "star"]}`); new rules start with the first of each.
- `stopOption` adds "Don't apply further rules after this one" per rule (`MailRule.stop`).
- `reorderable` adds up and down buttons: rules run in their order.

```tsx
<MailRulesEditor
  value={rules}
  onChange={setRules}
  fields={["from", "to", "subject"]}
  ops={["contains"]}
  actionTypes={["move", "markRead", "star"]}
  stopOption
  reorderable
/>
```

- `matchOption={false}` leaves out the choice between all and any conditions when your server
  knows only one: the rule reads "If all of these match", and new rules get `match: "all"`.

```tsx
<MailRulesEditor value={rules} onChange={setRules} matchOption={false} />
```
