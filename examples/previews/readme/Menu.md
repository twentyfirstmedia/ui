# Menu

A list of actions: items with icons and shortcuts, separators, danger items, checkbox and radio
items and submenus. Use it inside a `Popover` and close it from `onClose`.

- Keyboard: ↑/↓, Home/End and typeahead move; Enter/Space run; → opens a submenu, ← and Escape
  close it.
- An item with `href` is a link (`<a role="menuitem">`), so opening it in a new tab and copying the
  address work as in the browser; `target`, `rel` (with `target="_blank"` it defaults to
  `"noopener noreferrer"`) and `download` pass through. `onClick` still runs and the menu closes.
  A disabled link item is a disabled button and is never followed.

```tsx
<Menu
  label="Actions for Plan.pdf"
  onClose={close}
  items={[
    { label: "Rename", icon: "edit", shortcut: "F2", onClick: rename },
    { label: "Open in Google Drive", icon: "arrowUpRight", href: url, target: "_blank" },
    { label: "Download", icon: "download", href: fileUrl, download: "Plan.pdf" },
    "-",
    { label: "Delete", icon: "trash", danger: true, onClick: remove },
  ]}
/>
```
