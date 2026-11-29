# ApprovalInbox

All open approvals across projects, oldest first, next to the selected ApprovalCard.

Props: `items` ({id, title, agent, project, family, familyLabel, age, ageMin, urgent, decision, href}), `selected` / `defaultSelected`, `onSelect(id)`, `onDecide(id, key)`, `filters` (`true` or a list of "project", "family", "agent"), `filter` / `defaultFilter` / `onFilterChange`, `view` / `defaultView` / `onViewChange` ("open" | "done"), `showDone`, `escalationWarning`, `linkAs`, `emptyTitle`, `emptyText`, `label`.

- Oldest first: the one closest to escalation is on top; `urgent` turns its age into a warning and the inbox warns above the list ("2 approvals escalate soon").
- J / K or ↓ / ↑ move the selection; A–D answer the selected approval through `onDecide` (B and D usually open the text field of the card next to it).
- Items with a `decision` move to the "Done" view with the answer, who and when.
- Filters list the projects, families and agents found in the items; all of them are controlled or uncontrolled.

- `globalKeys`: J and K move the selection from anywhere on the page (never while typing in a
  field); the row scrolls into view and focus stays where it is. A–D still need the list's focus.
- `collapseFilters`: below 560px the filters fold behind a "Filter (n)" button, n the active ones.
- `mobileHref` on an item: below 560px the row is a link to the approval's deep link; on wider
  screens it selects as before and the card shows beside the list.
