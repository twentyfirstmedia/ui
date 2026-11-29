# MailFilterBar

Filters for a mail list in one row: account and domain (menus), unread, starred and with attachments (toggles), and the agent that handled the mail. "Clear filters" appears when any is set; `count` shows how many messages match. The value is `{ account, domain, agent, unread, starred, attachments }`.

- `toggles` picks the toggles your server can filter by (`["unread"]`), default all three.
- `chips` are filters of your own (a project, an address) as removable chips:
  `{ id, label, onRemove }`; "Clear filters" removes them too.

```tsx
<MailFilterBar
  toggles={["unread", "starred"]}
  chips={project ? [{ id: "project", label: `Project: ${project.name}`, onRemove: clearProject }] : []}
/>
```
