---
"@twentyfirstmedia/ui-core": minor
"@twentyfirstmedia/halo": minor
"@twentyfirstmedia/pro": minor
"@twentyfirstmedia/elements": minor
"@twentyfirstmedia/ui": minor
---

Options and slots for apps with many agents, mail, calendars and files. Everything is optional; apps on 0.15 keep working unchanged.

Frame:

- `AppShell`: `tabBar={{ items, more }}` picks the phone tabs (page ids or `MobileTabBarItem`s) and what "More" lists; `brandHref` makes the brand a link, `brandMark` shows a logo mark alone in the collapsed sidebar, `brandLabel` names it. `TopBar` takes `brandHref` and `brandLabel` too.
- `AppearanceMenu`: `extraRows` (`{ id, label, node }`) adds rows of your own, placed by their id in `rows`.
- `NotificationCenter` and `NotificationList`: `filters` (`{ id, label, match, count }`) instead of "All / Unread", controlled with `filter` / `defaultFilter` / `onFilterChange`; items take a `kind`.
- `Tabs`: items can be `TabItem`s (`{ value, label, count, countTone }`), the count as a badge read with the label.

Agents and chat:

- `AgentNetwork`: leads fold (`collapsed` on a node, `defaultCollapsed`, controlled `collapsed` ids with `onCollapsedChange`) in graph and list, the lead shows how many agents are hidden, handoffs to a hidden agent travel to its lead; `minZoom` keeps names readable and the stage pans (drag, scroll, focus) instead.
- `ChatList`: `approvals` per conversation (a signal count next to the unread one), `quickFilters` ("All", "Unread", "Approvals" with counts), `collapsible` groups with `defaultOpen`, `avatars` for a pair, `badge` under the name.
- `ChatWorkspace`: `backButton={false}` and `view="both"` (list and thread together on narrow screens).
- `Composer`: `onVoiceStart()` / `onVoiceEnd(cancelled)` when the app records, `dictation.lockField`, and `onSend` returning `false` or a promise keeps the text.
- `ChatMessage`: `traceHref` (or `onTrace`, `traceLabel`) next to the time, `authorRole` beside the name, `domId` for deep links.

Approvals:

- `ApprovalCard`: `options[].sub` (a consequence line), `options[].choices` (variants as radios; `onDecide` gets `{ choice }` as a third argument), `options[].onSelect` (your own editor instead of the inline field), `label` (its own accessible name); `ApprovalDecision.choice`.
- `ApprovalInbox`: `globalKeys` (J/K from anywhere on the page), `collapseFilters` ("Filter (n)" on narrow screens), `mobileHref` per item (the row links to the deep link on phones only).
- Previews: `ChangePreview label` and `ChangeField.id` (`data-field` on the row); `MoneyPreview label`, bookings with `net`, `tax` (columns and sums) and `meta`; `DocumentPreview lines` and `label`; `EventPreview facts`; `MessagePreview media.node`; `CommandPreview title`.

Time zone, calendar, files and mail:

- `UIProvider timeZone`: every date and time the kit shows is in that zone (`useFormat().formatDate`, `CalendarView`, `EventInvite`, `EventPreview`, `DaySeparator`, mail and file dates, timeline day groups); default the browser's. New helpers `toZoned`, `fromZoned`, `localTimeZone` and the hook `useTimeZone`.
- `EventInvite`: `calendars` / `calendarId` / `defaultCalendarId` / `onCalendarChange` (a picker beside "Add to calendar") and `note`.
- `FileBrowser`: `createActions` (one "New" menu) and `loadFolders(parentId)` (the move picker loads folders on demand; `hasChildren` on folders).
- Webmail: `InboxList` `rowMenu`, `meta` and `date` per item; `MailThread` `before`, `after`, `menuItems`, `attachmentMenu`, and per message `before`, `after`, `actions`, `menuItems`, `date` and attachment `href`; `MailComposer` `before` and `menuItems` ("Send later" in the provider's zone); `MailFolders` `folderMenu` and `footer`; `MailRulesEditor` and `AutoReplyEditor` `before` and `footer`. The `InboxList` docs list which slot serves which need.

Settings, sign-in and error pages:

- `StatusScreen`: titles, texts, the default actions and the reference line come from the strings (`statusTitles`, `statusTexts`, `backToOverview`, `contactSupport`, `statusReference`).
- `AuthCard`: `aside`, a brand panel beside the form (above it on phones).
- `SettingsRow`, new: a row of `SettingsLayout`, which takes rows as children now (`sections` is optional).
- `SecretField`: `writeOnly` (with `stored`, `onSave`, `label`, `placeholder`) enters a secret once and then only says "Stored"; the value is never shown or copied.
