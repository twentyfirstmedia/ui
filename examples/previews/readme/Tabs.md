# Tabs

A tab bar that switches views. With `panels` it renders the panels too, wired with the tab,
tablist and tabpanel roles; without, it is a bar you connect to your own content.

- Keyboard: ←/→ move between tabs and select them, Home/End jump; only the selected tab is in the
  tab order.
- `block` stretches the tabs to the full width.

- `items` take `TabItem`s too: `{ value, label, count, countTone }`. The count shows as a badge
  after the label (hidden at 0) and is read with it ("Approvals, 3"); `countTone: "signal"` draws
  it in the signal colour. `value`, `onChange` and `panels` use `value` (default the label).

```tsx
<Tabs items={[{ value: "chat", label: "Chat" }, { value: "approvals", label: "Approvals", count: 3, countTone: "signal" }]} />
```
