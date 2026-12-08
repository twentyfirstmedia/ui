# @twentyfirstmedia/pro

## 0.20.0

### Minor Changes

- [#87](https://github.com/twentyfirstmedia/ui/pull/87) [`5ac1f85`](https://github.com/twentyfirstmedia/ui/commit/5ac1f851fd0015b6fadd47b2f69491db35e01416) Thanks [@robintrepte](https://github.com/robintrepte)! - Creator components, follow-ups from an app using them (all optional, defaults unchanged):
  
  - `PostCard`: `showCaptionCount` (default true) hides the caption counter in overview grids. With `onOpen` or `href` the whole card opens the post: one button or link stretched over the card (no nested buttons), with the checkbox, links and `actions` clickable above it and the focus ring around the card.
  - `ReferenceBoard`: `groupLayout="columns"` (with `groupByRole`) puts the role sections side by side in equal, top-aligned columns once the board is about 960px wide (a container query on the board), stacked below that.
  - `ModelCompare`: `onOpen(resultId)` makes each finished picture a button ("View larger: <model>", new string `enlargeResult`) for a full-screen view; with a before/after slider the area outside the handle opens it.
  - `PromptField`: `libraryMode="replace"` makes a library entry replace the whole text through the browser's editing, so Ctrl/⌘+Z brings the old text back (new string `promptReplaced`, announced politely).

- [#87](https://github.com/twentyfirstmedia/ui/pull/87) [`5ac1f85`](https://github.com/twentyfirstmedia/ui/commit/5ac1f851fd0015b6fadd47b2f69491db35e01416) Thanks [@robintrepte](https://github.com/robintrepte)! - OverlayEditor and MaskEditor follow-ups (all optional, defaults unchanged):
  
  - `OverlayEditor`: the value takes `squash` (0.1–1, default 1) and `tilt` (−90…90°, default 0); `perspective` shows "Squash" and "Tilt" sliders and the preview draws them as `rotate(tilt) scaleY(squash) rotate(−tilt)` on `.tf-overlayed-art` (now a documented, stable class). `showOpacity={false}` hides the opacity slider; the preview then uses `previewOpacity` (default 1). New helper `overlayPerspective`.
  - `MaskEditor`: `outpaintPresets` (`{ id, label, frame }`, each side a share of the image) replaces the built-in frame presets, and `maxPadding` grows to fit them; `snapToPresets` snaps a dragged side to the nearest preset and makes the arrow keys jump between presets. With either, `onPaddingChange` gets the matching preset id as its second argument, `onSubmit` gets `preset`, and the status line names it. New helpers `framePadding`, `nearestFrame`, `stepFrame`; new type `OutpaintFramePreset`.
  - New strings `overlaySquash`, `overlayTilt`, `overlayPerspective`, `maskPresetActive` and `maskSnapKeys` in `CREATOR_EDIT_STRINGS`.

### Patch Changes

- Updated dependencies [[`5ac1f85`](https://github.com/twentyfirstmedia/ui/commit/5ac1f851fd0015b6fadd47b2f69491db35e01416), [`5ac1f85`](https://github.com/twentyfirstmedia/ui/commit/5ac1f851fd0015b6fadd47b2f69491db35e01416)]:
  - @twentyfirstmedia/ui-core@0.20.0

## 0.19.0

### Minor Changes

- [#85](https://github.com/twentyfirstmedia/ui/pull/85) [`313d19f`](https://github.com/twentyfirstmedia/ui/commit/313d19f97eb7d5b48057021787ea110312e79a90) Thanks [@robintrepte](https://github.com/robintrepte)! - Creator: editing tools for apps that make images with AI.
  
  - `MaskEditor`: paint the part of an image to change with a brush, an eraser or a rectangle (B, E, R; `[` `]` size; undo, redo, clear), or pick a quick area without a pointer; or switch to outpaint and extend the frame by dragging a handle per side, by the arrow keys or with presets (1:1, 4:5, 9:16, 16:9, zoom out). `onSubmit` gets the prompt and the mask as a PNG data URL at the image's size (white = change) or the padding per side; a `ref` exports the mask (`toDataURL`, `toBlob`). Pure helpers `maskHistory`, `maskRegion`, `outpaintPreset`, `clampPadding`, `renderMask`.
  - `OverlayEditor`: place a logo or a product face on an image: move, scale and turn it by pointer or keyboard, set its opacity, see the detector's confidence and a "Needs review" state below a threshold. Helpers `clampOverlay`, `overlayKey`.
  - `JobTray`: the background jobs as a collapsible panel (progress or an indeterminate bar, step, estimated cost, cancel, retry, clear finished) or as a pill with a count for the top bar that opens the list (a sheet on phones); finished and failed jobs are announced to screen readers.

- [#85](https://github.com/twentyfirstmedia/ui/pull/85) [`313d19f`](https://github.com/twentyfirstmedia/ui/commit/313d19f97eb7d5b48057021787ea110312e79a90) Thanks [@robintrepte](https://github.com/robintrepte)! - Creator: posts and planning for apps that make social content.
  
  - `PostCard`: a post in its format (feed 4:5, square 1:1, story and reel 9:16) with status (draft, in review, scheduled, publishing, live, failed), channel, caption with a character counter (`maxCaption`), scheduled or published time, an ad disclosure, selection for bulk actions and a link or `onOpen`.
  - `PostPreview`: the post in a phone frame as the channel shows it (stories and reels full height, the caption behind "more") or the profile's three-column grid with the post marked.
  - `ContentCalendar`: a month of thumbnails with a status dot per post, "+n" for full days and "+" on empty ones; drag (or Space, arrows, Enter) to reschedule with the time of day kept; an agenda on phones; the week starts per locale.
  - `ReelPlayer`: a 9:16 video tile with AssetCard's states, play/pause, seek, time and mute; muted autoplay only, never with reduced motion.
  - `captionLength` (counts what a person sees as one character) and `weekStartOf(locale)`.

- [#85](https://github.com/twentyfirstmedia/ui/pull/85) [`313d19f`](https://github.com/twentyfirstmedia/ui/commit/313d19f97eb7d5b48057021787ea110312e79a90) Thanks [@robintrepte](https://github.com/robintrepte)! - Creator components for apps that make AI people and their content:
  
  - `CharacterSheet`: the views of a person (front, three-quarter, side, back or any panels) per version, with the version stepper, "Make current", "Regenerate" with the modes keep, evolve and fresh, the states queued, generating, ready and failed per sheet and per view, and two versions side by side.
  - `ReferenceBoard` and `ReferenceTile`: reference images with a role (face, body, hair, outfit, pose, location, lighting, style or your own), a strength (loose, normal, exact) and an on/off switch; sorted by dragging or with the keyboard (announced to screen readers), an upload tile, optional sections per role.
  - `ModelCompare`: two to eight results of the same prompt with model, time, cost and size, "Pick winner" and an optional before/after slider per result (uses `BeforeAfter`).
  - `PromptField`: a prompt used word for word, with an "Avoid" chip list (uses `TagInput`), variables inserted at the cursor, a character counter and "Insert from library".

- [#85](https://github.com/twentyfirstmedia/ui/pull/85) [`313d19f`](https://github.com/twentyfirstmedia/ui/commit/313d19f97eb7d5b48057021787ea110312e79a90) Thanks [@robintrepte](https://github.com/robintrepte)! - New library icons for creator apps: `characterSheet`, `reference`, `maskBrush`, `outpaint`, `reel`, `story` and `wardrobe` (register them with `registerIcons` from `@twentyfirstmedia/ui-core/icons`). The docs show every exported component on a page, among them `ModelPicker`, `ThinkingLine`, `TypingDots`, `MentionText`, `BudgetStop`, `Legend`, `FormField`, `SignatureEditor`, `AttachmentPreview`, `SideRail`, `FileCard`, `FileThumb`, `PermissionMatrix` and `StatusShape`, and carry the new 21ui logo.

### Patch Changes

- Updated dependencies [[`313d19f`](https://github.com/twentyfirstmedia/ui/commit/313d19f97eb7d5b48057021787ea110312e79a90), [`313d19f`](https://github.com/twentyfirstmedia/ui/commit/313d19f97eb7d5b48057021787ea110312e79a90), [`313d19f`](https://github.com/twentyfirstmedia/ui/commit/313d19f97eb7d5b48057021787ea110312e79a90), [`313d19f`](https://github.com/twentyfirstmedia/ui/commit/313d19f97eb7d5b48057021787ea110312e79a90)]:
  - @twentyfirstmedia/ui-core@0.19.0

## 0.18.0

### Minor Changes

- [#82](https://github.com/twentyfirstmedia/ui/pull/82) [`57415f3`](https://github.com/twentyfirstmedia/ui/commit/57415f3a1bc4fc1f7060a690d417992f83cb8773) Thanks [@robintrepte](https://github.com/robintrepte)! - Small follow-ups from apps' drive and webmail, all optional:
  
  - `Menu` items can be links: `href`, `target` (`rel` defaults to `"noopener noreferrer"` with `_blank`) and `download` render the item as `<a role="menuitem">`, so a new tab and "Copy link" work; `onClick` still runs and the menu closes.
  - `FileBrowser itemMenu(item)`: the app's own actions in every item's "…" menu, files and folders, before "Move to trash" (e.g. "Open in Google Drive" as a link item).
  - `MailComposer`: `cc={false}` / `bcc={false}` leave out the field and its toggle (recipients already in the draft still show); `sendLabel` and `sendingLabel` for the send button's words.
  - `AccountSwitcher`: the `shortcut` only opens a switcher that can be seen (not hidden, `inert` or without size), the first one when several are mounted; `triggerLabel` (text or `(account) => string`) names the trigger, followed by the line under the address. New type `AccountSwitcherAccount`.
  - `MailRulesEditor matchOption={false}` leaves out the all/any choice; rules then read "If all of these match".

### Patch Changes

- Updated dependencies [[`57415f3`](https://github.com/twentyfirstmedia/ui/commit/57415f3a1bc4fc1f7060a690d417992f83cb8773)]:
  - @twentyfirstmedia/ui-core@0.18.0

## 0.17.0

### Minor Changes

- [#81](https://github.com/twentyfirstmedia/ui/pull/81) [`daded66`](https://github.com/twentyfirstmedia/ui/commit/daded665066667e48a2a982246c971098df3912f) Thanks [@robintrepte](https://github.com/robintrepte)! - Follow-ups from apps' drive and webmail, all optional:
  
  - `Modal` lies over the page in a portal (like `ConfirmDialog`), so `FileBrowser`'s "New folder" and "Move" dialogs do too; `inline` keeps it in place. A click on the backdrop closes it.
  - `FileBrowser`: rights per item (`canRename`, `canMove`, `canTrash`), a word per upload (`note`), more list columns (`columns`). New `FilePicker`: a folder or a file picked in a dialog, loaded on demand (`pick`, `load`, `roots`, `onPick`).
  - `MailHtml` allows only data images (`cid:` with `allowCid`) and takes the blocked note's words (`blockedLabel`).
  - `InboxList`: marked search hits (`highlight` ranges, `snippet` as a node), `density="compact"`, Shift-click ranges (`onCheckedChange(ids, info)`), ↑/↓/Home/End between rows, `label`, `busy`, `focusId` and `data-id` per row.
  - `MailThread`: `open` / `defaultOpen` / `onOpenChange` (a message that arrives opens) and `label`.
  - `MailFolders`: `count`, `countTone: "signal"`, `countLabel`; links not followed when `onSelect` handles the pick; the server's refusal returned from `onCreate`/`onRename` shown inline; `parentPicker`, `canCreateIn`, `confirmMessage`.
  - `MailComposer`: `format="text"`, a folded `quote`, attachment `note` and `thumb`, `onClose` that keeps the draft, quick "Send later" choices (`scheduleOptions`), `signatureUnavailable`, one sender as one field.
  - `AccountSwitcher`: keyboard (search focused, ↑/↓, ↵), `shortcut` (⌘⇧A), `groupByDomain`, a `note` per address, `onHighlight`, values by `id`.
  - `MailFilterBar` `toggles` and removable `chips`; `MailRulesEditor` `fields`, `ops`, `actionTypes`, `stopOption` (`MailRule.stop`), `reorderable`; `AutoReplyEditor` `withTime`, `contactsOnly`, `hint`; `SignatureEditor preview`.
  - New `MailWorkspace`: folders, list and the open mail on hairlines, one pane at a time on phones with the way back.

### Patch Changes

- [#79](https://github.com/twentyfirstmedia/ui/pull/79) [`0b851d6`](https://github.com/twentyfirstmedia/ui/commit/0b851d6c219645d0edb92dc08215a43f90cd2a71) Thanks [@robintrepte](https://github.com/robintrepte)! - `StatusScreen`, `AuthCard`, `QrCode`, the text inputs and the foundation components (`Button`, `Avatar` …) read the provider's context, so their modules now start with `"use client"`: a React Server Component (Next.js app router) that renders them no longer crashes. A unit test fails when a module that calls a hook or creates a context lacks the directive, and checks that the build keeps it at the top of each file.
- Updated dependencies [[`daded66`](https://github.com/twentyfirstmedia/ui/commit/daded665066667e48a2a982246c971098df3912f), [`0b851d6`](https://github.com/twentyfirstmedia/ui/commit/0b851d6c219645d0edb92dc08215a43f90cd2a71)]:
  - @twentyfirstmedia/ui-core@0.17.0

## 0.16.0

### Minor Changes

- [#77](https://github.com/twentyfirstmedia/ui/pull/77) [`f2c92b1`](https://github.com/twentyfirstmedia/ui/commit/f2c92b1c8f027bfd4452e20ca103674158801a0e) Thanks [@robintrepte](https://github.com/robintrepte)! - Options and slots for apps with many agents, mail, calendars and files. Everything is optional; apps on 0.15 keep working unchanged.
  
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

### Patch Changes

- Updated dependencies [[`f2c92b1`](https://github.com/twentyfirstmedia/ui/commit/f2c92b1c8f027bfd4452e20ca103674158801a0e)]:
  - @twentyfirstmedia/ui-core@0.16.0

## 0.15.0

### Minor Changes

- [#74](https://github.com/twentyfirstmedia/ui/pull/74) [`6f5d7bf`](https://github.com/twentyfirstmedia/ui/commit/6f5d7bfbfcf0adc6164a23d57934a4eb5eedc7df) Thanks [@robintrepte](https://github.com/robintrepte)! - Approvals: previews of exactly what runs, passkey step-up, inbox filters; infrastructure pieces.
  
  - New previews to put inside `ApprovalCard`: `ChangePreview` (before/after per field, changed rows marked, stacks on phones, optional folded line diff), `CommandPreview` (command, argv, server, risk, timeout, state read before, "Runs once after A"), `MessagePreview` (channel, masked recipient, reply window open/closing/closed, last messages, text or template, image or video of a post), `CampaignPreview` (contacts with source, first sentence, script, calling hours, budget in minutes and money, booking calendar), `DocumentPreview` (text diff or spreadsheet cells), `EventPreview` (time, place, guests with their answer, conflicts) and `MoneyPreview` (amount with cents, masked recipient, bookings with their sum or a refund, "Needs a fresh passkey"). Helpers `LineDiff`, `diffLines`, `foldDiff` and `maskRecipient`.
  - New `CommandWhitelist` (allowed commands per server with parameters, risk and approval, blocked patterns) and `DomainHeader` (expiry with days left, SSL, the MX/SPF/DKIM/DMARC lights); `expiryStatus` is exported.
  - Extended `ApprovalCard`: `stepUp` (A and B need a passkey: "Needs your passkey", then "Confirm with passkey" while pending), `onDecide` may return a Promise (busy answer, every answer waits, a rejection shows an error and keeps the card open, a resolve collapses a card without `decision`), controlled `busy` and `error`, `screen` (A–D sticky at the bottom in thumb reach on phones), a tighter `compact` with the payload behind "Show what runs", `href` / `linkAs` on the title, 48px answers on touch screens, glass on its own over maps and photos.
  - Extended `ApprovalInbox`: filters by project, family and agent (`filters`, controlled or not), an escalation warning above the list, A–D on the selected row (`onDecide(id, key)`), a "Done" view for decided items (`decision` on the item), `href` rows with `linkAs`, roving focus with J/K.
  - Extended `OverrideDiff`: `context` folds long unchanged runs into "… n unchanged lines" (it now uses a longest-common-subsequence diff). Extended `DomainList`: `href` per row and `linkAs`.
  - New pattern `ApprovalsScreen`; the "Status and approvals" guide shows which preview goes with which action and how step-up works.

- [#76](https://github.com/twentyfirstmedia/ui/pull/76) [`11c0f93`](https://github.com/twentyfirstmedia/ui/commit/11c0f930303a25088d9306f7dcceadccdc0fb98a) Thanks [@robintrepte](https://github.com/robintrepte)! - Calendar and webmail components.
  
  New:
  
  - `CalendarView`: day, week, month and agenda for several calendars (tints, visibility toggles, read-only calendars such as public holidays), an all-day row and a now line, create by clicking or dragging an empty slot or with Enter on a focused slot (arrow keys move between slots and days), event details as a popover (desktop) or a bottom sheet (phones) with guests and their replies, "Going?" (`onRsvp`) and your own actions; a week or month shows as a list on phones. Controlled `view`, `date`, `selected` and `hidden`; `onRangeChange` reports the visible range. `calendarRange` is exported.
  - `EventInvite`: an invitation inside a mail with time, place, organizer, guests and what else is in the calendar then; Accept, Maybe, Decline and "Add to calendar"; updated and cancelled states.
  - `MailHtml`: an HTML mail in a sandboxed frame (no scripts, no forms, its own CSP), remote images only after "Load images", links in a new tab without referrer, auto height, paper or theme colours. `mailDocument` and `countRemoteImages` are exported.
  - `RecipientInput`: address chips with suggestions (static or asked while typing), validation and paste of several addresses (`parseRecipients`, `isEmailAddress`).
  - `MailComposer`: from-address select, To/Cc/Bcc, subject, rich text body, signature switch, attachments from the device or app sources with upload progress, draft state, "Send later" and Undo in a toast; ⌘/Ctrl+Enter sends.
  - `MailFolders`: the folder tree with standard and own folders, unread counts and a context menu (new folder inside, rename, delete, empty trash and junk) from a button, a right click or Shift+F10.
  - `MailFilterBar`: account, domain, unread, starred, with attachments and agent.
  - `MailRulesEditor`: conditions → actions (move, archive, mark read, star, forward, hand to an agent, delete).
  - `AutoReplyEditor`: the out-of-office reply with a period, subject, message and "only contacts".
  - `MailRouteList`: aliases and forwards of a domain with add and delete.
  - Patterns: `MailScreen` (a full webmail) and `CalendarScreen` now built on `CalendarView` and `EventInvite`.
  
  Extended:
  
  - `InboxList`: `selectable` with checked ids (controlled or not), `bulkActions` in a `BulkActionBar` above the list, `onStar`, an attachment mark and rows as links (`href`, `linkAs`). Without these the markup stays as before.
  - `MailThread`: `unsubscribe` (one-click unsubscribe for newsletters, done and busy states) and `actions` next to the subject.
  - `RichTextEditor`: `hideLabel`.

- [#76](https://github.com/twentyfirstmedia/ui/pull/76) [`11c0f93`](https://github.com/twentyfirstmedia/ui/commit/11c0f930303a25088d9306f7dcceadccdc0fb98a) Thanks [@robintrepte](https://github.com/robintrepte)! - Chat that works as well on a phone as on a desktop.
  
  New:
  
  - `ChatThread`: the scrolling log of a conversation; follows the newest message while it streams, offers "jump to the latest" when scrolled up, and `jumpTo` scrolls to a message (a search hit) and marks it.
  - `MessageEditor` (edit a sent message in place: Enter sends, Shift+Enter is a new line, Esc cancels) and `VersionSwitch` ("‹ 1/2 ›", controlled, with a busy state).
  - Thread lines: `HandoffLine` (agent A → agent B with the reason), `SystemLine`, `VoiceNote` (player, length, transcript), `VoiceLog` (a finished voice conversation folded into one record), `TypingIndicator`, `ReadOnlyBar` ("You are reading along" with "Step in"), `MentionText`.
  - `parseChatQuery` (chat search tokens `from:`, `in:`, `before:`, `after:`), `safeHref`, `shiftMentions`-backed mentions in `Composer`.
  - Kit icons `mic`, `micOff` and `camera` (still exported from the icon library for existing imports).
  
  Extended:
  
  - `RichText`: the full Markdown subset: tables with alignment (scrolling on their own), nested and task lists, quotes, rules, italic and strike, bare URLs, safe links only (no `javascript:` or `data:`), long words and URLs wrap; `highlight` marks search words, `linkAs` for relative links.
  - `ChatMessage`: copy on every message, edit in place on one's own (`onEdit`), regenerate, versions (`versionCount`, `versionIndex`, `onVersionChange`, `versionBusy`), thumbs with a comment on thumbs down (`onFeedbackComment`, via `FeedbackRating`), actions on hover and focus (always on touch and on the last answer, `actionsVisible`), `mentions`, `highlight`, `voice`, `dictated` and `inVoice` markers, image thumbnails and file downloads, `id` for jumping.
  - `ToolCall`: a "Trace" link (`traceHref`, `onTrace`, `traceLabel`, `linkAs`).
  - `Composer`: `@` mentions (grouped suggestions by keyboard and mouse, tinted chips in the field through a mirror layer, removed whole by Backspace, sent as `{id, label, start, end}`), attachments by paste and drop with thumbnails, progress and errors, a camera button on touch screens, dictation run by the app (`dictation`, `onDictate`, ⌥ Space; the kit sends nothing anywhere), voice messages (hold to record, slide away to cancel, let go to send: `onVoiceMessage`), `typing` / `onTyping`, `readOnly` / `onStepIn`; `onSend` now also gets `{ mentions, dictated }`.
  - `FeedbackRating`: `inline` for action rows, `upLabel` / `downLabel`; it moved to the chat components (same import).
  - `ChatList`: search tokens shown as removable chips, controlled `query`, `onSearch(q, parsed)`, `filter={false}` for server search, rows as links (`href`, `linkAs`), `date` shown relative, unread counts with an accessible name, avatars for people.
  - `ChatWorkspace`: one pane at a time on phones (list → thread with a back button: `view`, `onViewChange`), a resizable details pane on desktop (`detailsWidth`), layout by its own width (container queries).
  - `SearchHits`: marks every word of the query; hits carry `messageId` for `ChatThread jumpTo`.
  - `VoiceMode`: live `turns`, the barge-in state ("interrupted"), "connecting", `onInterrupt`, full screen on phones (`fullscreen`).

- [#76](https://github.com/twentyfirstmedia/ui/pull/76) [`11c0f93`](https://github.com/twentyfirstmedia/ui/commit/11c0f930303a25088d9306f7dcceadccdc0fb98a) Thanks [@robintrepte](https://github.com/robintrepte)! - Coordination views for multi-agent systems and shared pieces:
  
  - `AgentNetwork`: the hierarchy of an orchestrator, its leads and the agents that do the work as a live graph (zoom, pan, fit). Each node shows status and an approval beacon; every new handoff from your event stream (`{ id, from, to, label }`) sends a packet along the edges and is announced to screen readers. With reduced motion the receiver is marked instead. A details card with a link opens on click; narrower than 560px it is a list.
  - `CoordinationTicker`: the latest handoffs, runs and approvals as a live list with a link per line.
  - `MissionControlScreen` pattern: the main agent's chat in the middle with prompt starters, open approvals, today's costs, the agent network and the ticker around it; tabs on phones; glass over `Ambient`.
  - `UIProvider linkAs` and `useLinkAs`: one router link for every navigating component.
  - `BulkActionBar` (DataTable now uses it), `DaySeparator` and `Highlight`.

- [#74](https://github.com/twentyfirstmedia/ui/pull/74) [`6f5d7bf`](https://github.com/twentyfirstmedia/ui/commit/6f5d7bfbfcf0adc6164a23d57934a4eb5eedc7df) Thanks [@robintrepte](https://github.com/robintrepte)! - The app frame: routes, the bell, the look menu with a brand colour, a tab bar for phones, a stepper and input groups.
  
  New:
  
  - `NotificationCenter`: the bell for the top bar with the unread count (its accessible name says how many), behind it the notification list in a popover (a bottom sheet on phones), grouped by day, with a deep link per item and "Mark all read"; controlled `open`.
  - `Stepper`: wizard steps in a row on wide screens (done, current, upcoming, error; `onStepClick` goes back to done steps), "Step 2 of 5" with a progress bar on phones or with `variant="compact"`.
  - `InputGroup`: a text field with `start` and `end` affixes in one outline (text read with the field, an icon, a unit select or a button).
  - `matchPath(pathname, entries)`: the entry whose `href` matches the path, the longest match winning.
  
  Extended:
  
  - `AppShell`: `pathname` marks the page whose `href` matches (top nav and sidebar), `linkAs` renders every nav link (sidebar, top nav, tab bar, rail, dock) through your router, `notifications` puts a `NotificationCenter` and `appearance` the `AppearanceMenu` at the end of the top bar, `tabBar` shows a `MobileTabBar` with "More" on phones, a "Skip to content" link jumps to `<main>` (`skipLink`, `mainId`), and with `fill` the frame keeps clear of the notch and the home indicator (safe areas).
  - `AppearanceMenu` and `AppearanceProvider`: a brand colour row (the kit's own, the six `THEME_PRESETS`, a custom colour through `brandTheme`; `brand` in `Appearance` and in `appearanceScript`), a preview while a choice is hovered (`onPreview`), a bottom sheet on phones (`sheet`), and `Ambient` behind the app while glass is on (`ambient`). `appearanceBrandTheme(brand)` gives the theme of a brand value.
  - `MobileTabBar`: tabs with `href` (and `linkAs`), `countTone: "signal"`, and `more` for the pages that do not fit, in a sheet grouped by `group`.
  - `NotificationList`: day groups from `date`, `href` per item (with `linkAs`), `hideFilter`.
  - Nav items (`NavItem`, `SidebarItem`) take `countTone: "signal"`; top nav items take `id` and `href`; `SideRail` and `Dock` items take `href` (with `linkAs`).
  - `Segmented` takes `onPreview` (called while an option is hovered).

- [#76](https://github.com/twentyfirstmedia/ui/pull/76) [`11c0f93`](https://github.com/twentyfirstmedia/ui/commit/11c0f930303a25088d9306f7dcceadccdc0fb98a) Thanks [@robintrepte](https://github.com/robintrepte)! - Files, finance and brand studio components.
  
  New:
  
  - `FileBrowser`: a folder as a grid or a list with breadcrumbs, search, an image or PDF preview drawer, upload by drop and picker with progress per file (also in parts), new folder, rename in place (F2), move through a folder picker, trash after a confirmation, the bulk action bar for a selection and keyboard paths. View, selection, search and preview work controlled or uncontrolled. `fileKindOf(item)` works out a file's kind.
  - `InvoiceEditor`: customer picker, line items with quantity, unit, unit price, VAT rate (data, default 19 %, 7 %, 0 %) and discount, a discount on the whole invoice, totals per rate, beside a live `InvoicePreview` (under the form below 1100px, tabs on phones). Numbers are typed in the provider's locale.
  - `invoiceTotals(lines, { discount })` and `roundMoney`: invoice sums rounded per line and once per VAT rate, for the editor, the preview and your server.
  - `ImportSuggestions`: bank statement lines with a suggested category and booking, select all, an optional category picker, and the selection booked in one step (`onConfirm(ids)` with a pending state).
  - `PeriodLock`: a month open or locked, with lock and unlock after a confirmation ("Confirm with passkey" with `stepUp`) and a pending state while your callback's Promise runs.
  - `PaletteSwatches`: a palette as data with HEX and OKLCH (click to copy) and the WCAG contrast on light and dark. The maths is exported: `contrastRatio`, `wcagLevel`, `hexToOklch`, `formatOklch`, `relativeLuminance`, `parseHex`.
  - `AssetCard`: a generated image or asset with its state (queued, generating, ready, failed), a watermark badge, a version stepper, make current, regenerate with a prompt and download.
  
  Extended:
  
  - `ExportDialog` gains the accounting export (e.g. DATEV): `check` (bookings, sum, drafts left out, own lines), `missing` settings with a link to fix them (Export stays off while any is listed, `linkAs` for router links) and `lockPeriod` ("Lock the month with the export", passed to `onExport` as `lock`).
  - `InvoicePreview` takes a `discount` per line and on the whole invoice and now rounds VAT once per rate with `invoiceTotals`.
  - The FilesScreen and InvoiceScreen patterns use `FileBrowser` and `InvoiceEditor`.

### Patch Changes

- Updated dependencies [[`6f5d7bf`](https://github.com/twentyfirstmedia/ui/commit/6f5d7bfbfcf0adc6164a23d57934a4eb5eedc7df), [`11c0f93`](https://github.com/twentyfirstmedia/ui/commit/11c0f930303a25088d9306f7dcceadccdc0fb98a), [`11c0f93`](https://github.com/twentyfirstmedia/ui/commit/11c0f930303a25088d9306f7dcceadccdc0fb98a), [`11c0f93`](https://github.com/twentyfirstmedia/ui/commit/11c0f930303a25088d9306f7dcceadccdc0fb98a), [`6f5d7bf`](https://github.com/twentyfirstmedia/ui/commit/6f5d7bfbfcf0adc6164a23d57934a4eb5eedc7df), [`11c0f93`](https://github.com/twentyfirstmedia/ui/commit/11c0f930303a25088d9306f7dcceadccdc0fb98a)]:
  - @twentyfirstmedia/ui-core@0.15.0

## 0.14.0

### Minor Changes

- [#72](https://github.com/twentyfirstmedia/ui/pull/72) [`29657bc`](https://github.com/twentyfirstmedia/ui/commit/29657bc08bcc4fde96cad047a17908865cb7ba6c) Thanks [@robintrepte](https://github.com/robintrepte)! - The standard app frame: sidebar and top bar with search and a look menu.
  
  - `AppearanceMenu`: the sun/moon button for the top bar that opens a popover with style (Halo/Pro, when an app ships both kits), theme (Auto/Light/Dark), density (Auto/Roomy/Compact), motion (Normal/Lively/Off) and "Glass surfaces". `rows` picks the rows, `hint` replaces "Saved on this device", `value`/`onChange` make it controlled.
  - `AppearanceProvider`: a `UIProvider` that holds the choice, saves it in `localStorage` (`storageKey`, `false` to keep it in memory) and switches with a view transition. `kits={["halo", "pro"]}` turns on the style row; `initial` and `onChange` load and save the choice per account instead. `useAppearance()` is the same state as a hook, `appearanceScript()` an inline `<head>` script that sets the saved look before the first paint.
  - `SearchTrigger`: the search field look for the top bar as a button that opens a `CommandPalette`; `shortcut="⌘K"` shows the key and `bindShortcut` binds it.
  - `Popover` takes `label`, the accessible name of its panel.
  - The AppShell, Dashboard and SidebarShellScreen demos show the standard frame; new pages for AppearanceMenu and SearchTrigger; the installation guide starts apps from it, `twentyfirst-ui init` writes `<AppearanceProvider>` and the MCP server's `build_screen` starts whole apps from it. Apps stay free to build their own frame.

### Patch Changes

- Updated dependencies [[`29657bc`](https://github.com/twentyfirstmedia/ui/commit/29657bc08bcc4fde96cad047a17908865cb7ba6c)]:
  - @twentyfirstmedia/ui-core@0.14.0

## 0.13.0

### Minor Changes

- [#69](https://github.com/twentyfirstmedia/ui/pull/69) [`d2c8680`](https://github.com/twentyfirstmedia/ui/commit/d2c8680f508929316295999a480bafcbb52d56a2) Thanks [@robintrepte](https://github.com/robintrepte)! - Four improvements from the FollowerPilot admin:
  
  - DataTable: Shift+click range selection. A row checkbox toggles its row and becomes the anchor; Shift+click (or Shift+Space) selects every row between the anchor and the clicked one in the order shown on the page, or clears them when the anchor is cleared. Works with controlled `selected` and in `stack`.
  - shadcn bridge, Card: v3's padded parts (p-6, pt-0) and v4's gap look the same; the parts keep only their side padding and the card spaces them with the kit's gap.
  - shadcn bridge, Alert: the kit's status colours by tone. `data-variant="destructive"`, `data-tone="danger"` or shadcn's `text-destructive` class draw danger, `data-tone="warning"` warn and `data-tone="success"` ok, the rest info. The icon takes the alert's colour; on glass an alert is a translucent tint of its tone with a thin edge.
  - `<UIProvider floating="solid">` (or `data-floating="solid"`): on glass, menus, popovers, select lists, hover cards, the navigation menu, the bulk action bar and the bridged dropdown, select, popover and context menu contents stay solid (the popover colour, no blur). Dialogs, drawers and the command palette keep their glass.

### Patch Changes

- Updated dependencies [[`d2c8680`](https://github.com/twentyfirstmedia/ui/commit/d2c8680f508929316295999a480bafcbb52d56a2)]:
  - @twentyfirstmedia/ui-core@0.13.0

## 0.12.1

### Patch Changes

- [#67](https://github.com/twentyfirstmedia/ui/pull/67) [`c6afed8`](https://github.com/twentyfirstmedia/ui/commit/c6afed8e490806450df676f59991f4c0335e8f94) Thanks [@robintrepte](https://github.com/robintrepte)! - - shadcn bridge: the switch knob's resting place is set in a rule of its own. Lightning CSS (Next.js) folded `transform: none` and `translate` of one rule into `transform: translate(3px)`, which then added to the checked `translate`, so the knob ended flush right (and 3px too far in on Pro). The bridge is now tested as Lightning CSS minifies it.
  - Glass AppShell on phones: the shell's sidebar drawer blurs the page under it (`--glass-filter`), in both kits, so content no longer shows sharply through the menu.
- Updated dependencies [[`c6afed8`](https://github.com/twentyfirstmedia/ui/commit/c6afed8e490806450df676f59991f4c0335e8f94)]:
  - @twentyfirstmedia/ui-core@0.12.1

## 0.12.0

### Minor Changes

- [#65](https://github.com/twentyfirstmedia/ui/pull/65) [`d822653`](https://github.com/twentyfirstmedia/ui/commit/d82265377e0a2b0b74158a952bdf3a6ff4f888bb) Thanks [@robintrepte](https://github.com/robintrepte)! - Sidebar: parents that are pages themselves. A `SidebarItem` with `items` and an `href` now splits: its label (icon, label, count, badge) is a link to `href` (with `linkAs`, calling `onPick`), and the chevron is its own button that shows and hides the pages below it (`aria-expanded`, `aria-controls`, named "Show Orders pages" / "Hide Orders pages" from the new strings `showPages` and `hidePages`). Tab reaches both. The parent is current on its own page and shows "contains the current page" when a child is. Opening a parent page or one of its children opens the parent, also when `current` changes later, without shutting parents the reader opened. Collapsed, a click on the parent's icon opens its page and hover or → shows the flyout with the parent page first, then its children. In the phone drawer the label navigates and closes the drawer, the chevron only toggles. Parents without `href` keep one button for the whole row.

### Patch Changes

- [#65](https://github.com/twentyfirstmedia/ui/pull/65) [`d822653`](https://github.com/twentyfirstmedia/ui/commit/d82265377e0a2b0b74158a952bdf3a6ff4f888bb) Thanks [@robintrepte](https://github.com/robintrepte)! - shadcn bridge: switches take the kit's geometry, not only its colours. The bridged `[data-slot="switch"]` is the kit's own switch in both kits (Halo: 40×24 track, 3px inset, an 18px round knob that moves 16px; Pro: the 28×16 hairline switch with a 10px knob that moves 12px), for shadcn's v3 and v4 sizes. The knob is placed with `translate`, which wins over Tailwind's translate utilities, has no shadow, takes the primary foreground when on and stays solid on glass. The "Moving from shadcn/ui" guide shows a shadcn Switch next to the kit Switch.
- Updated dependencies [[`d822653`](https://github.com/twentyfirstmedia/ui/commit/d82265377e0a2b0b74158a952bdf3a6ff4f888bb), [`d822653`](https://github.com/twentyfirstmedia/ui/commit/d82265377e0a2b0b74158a952bdf3a6ff4f888bb)]:
  - @twentyfirstmedia/ui-core@0.12.0

## 0.11.1

### Patch Changes

- [#63](https://github.com/twentyfirstmedia/ui/pull/63) [`281d99e`](https://github.com/twentyfirstmedia/ui/commit/281d99e650d569424e21807d57449a4da5304603) Thanks [@robintrepte](https://github.com/robintrepte)! - AppShell and Sidebar fixes from the FollowerPilot admin:
  
  - Glass top bar: with `fill` on glass the bar was an almost opaque band next to the sidebar. The shell's backdrop-filter made it the backdrop root of the bar, so the bar's own glass painted the shell's tint a second time. The pane of a filling shell with a top bar is now drawn on a layer behind the shell's content; the bar adds no tint and only blurs what scrolls under it (new token `--glass-blur`). Bar and sidebar look the same at the top and with content under the bar, in both kits, light and dark; glass cards inside the shell look as before. The L also drops the top-edge sheen, which lit the bar but not the sidebar.
  - Sidebar `storageKey` no longer overwrites the stored state on mount: with a controlled `collapsed`, or under StrictMode, the sidebar came back expanded after a reload.
  - `brandDot={false}` on AppShell (and TopBar) drops the status dot after the brand.
  - Docs: with `fill`, use `overflow-x: clip` instead of `hidden` on `html`/`body`, or the sticky bar and sidebar scroll away.
- Updated dependencies [[`281d99e`](https://github.com/twentyfirstmedia/ui/commit/281d99e650d569424e21807d57449a4da5304603)]:
  - @twentyfirstmedia/ui-core@0.11.1

## 0.11.0

### Minor Changes

- [#61](https://github.com/twentyfirstmedia/ui/pull/61) [`36ad547`](https://github.com/twentyfirstmedia/ui/commit/36ad547acb12e4f8af96232f165805f21464ee5c) Thanks [@robintrepte](https://github.com/robintrepte)! - AppShell: a top bar on the frame in sidebar mode. `topbar` adds a bar across the top; the brand (or `workspaces`) moves into its start and is exactly as wide as the sidebar below it, expanded or collapsed, `topStart` follows it (a search field or palette trigger), `topEnd` sits at the end and `topExtra` joins it. Frame, bar and sidebar form one L around the sheet (Halo: the dark frame, the sheet rounded where it meets them; Pro: bg-100 with a hairline to the sheet). With `fill` bar and sidebar stay in view while the sheet scrolls. On phones the bar is the sidebar's bar with `topEnd` on the right and `topStart` behind an icon button that opens it over the bar (`topStartIcon`, `topStartLabel`, or your own `topStartCompact`). On glass the bar sits on the glass frame. Without `topbar` nothing changes.

### Patch Changes

- Updated dependencies [[`36ad547`](https://github.com/twentyfirstmedia/ui/commit/36ad547acb12e4f8af96232f165805f21464ee5c)]:
  - @twentyfirstmedia/ui-core@0.11.0

## 0.10.1

### Patch Changes

- [#59](https://github.com/twentyfirstmedia/ui/pull/59) [`89da74a`](https://github.com/twentyfirstmedia/ui/commit/89da74abaa37848802e47852c854c353ec54ce81) Thanks [@robintrepte](https://github.com/robintrepte)! - shadcn bridge: fields keep their own horizontal padding. A search field with `pl-9` (or `ps-*`, `p-*`, `pr-*`, `pe-*`, also with variants) keeps it, so a leading icon no longer sits on the placeholder; the other side still gets the kit's padding. Fields without Tailwind classes can ask for icon room with `data-icon="leading"` or `"trailing"`.
- Updated dependencies [[`89da74a`](https://github.com/twentyfirstmedia/ui/commit/89da74abaa37848802e47852c854c353ec54ce81)]:
  - @twentyfirstmedia/ui-core@0.10.1

## 0.10.0

### Minor Changes

- [#57](https://github.com/twentyfirstmedia/ui/pull/57) [`855cb94`](https://github.com/twentyfirstmedia/ui/commit/855cb94018015de0921416ca59c4f22de2b29cde) Thanks [@robintrepte](https://github.com/robintrepte)! - DataTable for admin lists, and a bridge for apps moving from shadcn/ui:
  
  - **Rows as links**: `rowHref(row)` and `linkAs` make the first cell the row's link and the whole row clickable (except checkboxes, links, buttons and inputs inside); ⌘/Ctrl-click and middle-click open a new tab, Tab and Enter work. `onRowClick(row, event)` for rows that open something else; without `rowHref` the row is focusable and opens with Enter. Hover and focus styles in both kits.
  - **Controlled sort**: `sort` and `onSortChange`; when controlled the table draws the sort but leaves the order to the caller (all pages, server). `defaultSort` keeps working.
  - **Controlled selection**: `selected` (row keys, also of rows on other pages) and `onSelectedChange`; `bulkActions` still receive the rows.
  - **`stack`**: up to 600px of its own width every row becomes a card with its column labels; checkbox and row link keep working. Cells without a label (checkbox, expand, actions) no longer get an empty label in `Table`'s and `DataTable`'s stacked cards.
  - **Paging**: `pageSize` with `Pagination` and the row range under the table, `pageSizes` for a page-size menu, `page`/`defaultPage`/`onPageChange`, and `rowCount` for server-side paging.
  - **`@twentyfirstmedia/ui-core/shadcn.css`**: dresses shadcn/ui primitives in the active kit by their `data-slot` attributes (buttons with `data-variant`/`data-size`, inputs, textareas, selects, cards, badges, tables, tabs, dialogs, alert dialogs, sheets, dropdown menus, popovers, tooltips, checkboxes, switches, labels, separators, progress, alerts, skeletons), only inside `[data-kit]`, unlayered so it wins over Tailwind's utilities, glass included. `data-kit-colors="status"` maps Tailwind's colour scale to the kit's status colours. New guide "Moving from shadcn/ui".

- [#57](https://github.com/twentyfirstmedia/ui/pull/57) [`855cb94`](https://github.com/twentyfirstmedia/ui/commit/855cb94018015de0921416ca59c4f22de2b29cde) Thanks [@robintrepte](https://github.com/robintrepte)! - Fixes and additions from moving an admin app onto the kits:
  
  - **Focus trap of overlays opened through `open`**: `CommandPalette`, `Drawer`, `Modal`, `ConfirmDialog` and `ExportDialog` mounted closed and opened later now move focus inside on open (an element with `data-autofocus` first, then the first text field), keep Tab inside, close on Escape and return focus to the trigger on close. `useTrap(ref, onClose, active)` takes the new `active` flag. `Modal` traps focus while open (it did not before) and gets `inline` for in-page demos.
  - **`hideLabel`** on every field control (`Input`, `Select`, `Textarea`, `TextField`, `SelectMenu`, `NumberInput`, `Combobox`, `DatePicker`, `TagInput`, `MoneyInput`, `ColorField`, `LocaleField`, `Slider`, `RangeSlider`, `RadioGroup`, `VariantPicker`, `FormField`; accepted by `SearchField` and `StatusSelect`): the label stays the accessible name but is visually hidden, so filter bars stay one row. New utility class `tf-sr-only`.
  - **`IconButton` as a link**: `href` and `linkAs` (for router links); `label` stays the accessible name and tooltip. `asChild` is now documented.
  - **`AppShell fill`**: the shell is the whole page (at least `100dvh`, no outer radius); the sidebar stays in view on desktop, and on phones the sheet starts right under the sidebar bar.
  - **Icons**: `volume`, `volumeOff`, `trophy` and `receipt` are in the kit's own set (97 icons). The library still exports `volume`, `trophy` and `receipt` (deprecated aliases), so existing imports keep working.

### Patch Changes

- Updated dependencies [[`855cb94`](https://github.com/twentyfirstmedia/ui/commit/855cb94018015de0921416ca59c4f22de2b29cde), [`855cb94`](https://github.com/twentyfirstmedia/ui/commit/855cb94018015de0921416ca59c4f22de2b29cde)]:
  - @twentyfirstmedia/ui-core@0.10.0

## 0.9.0

### Minor Changes

- [#53](https://github.com/twentyfirstmedia/ui/pull/53) [`627303e`](https://github.com/twentyfirstmedia/ui/commit/627303ee4ae8b95015e6d981d2560804c9811b59) Thanks [@robintrepte](https://github.com/robintrepte)! - CRM core: `RecordHeader`, `PropertyList` (fields edited in place), `RecordTimeline` (grouped by day, pinned, filters, composer), `DealCard` and `Pipeline` (weighted value, stale deals, drag and drop or menu), `TaskList`, `LeadScore`, `MergeRecords` and `ImportMapper`, with patterns for a contact, a company, deals (the pipeline page) and tasks. List rows and the org chart now adapt to narrow boxes.

- [#56](https://github.com/twentyfirstmedia/ui/pull/56) [`6576dd2`](https://github.com/twentyfirstmedia/ui/commit/6576dd2e91064a85d8d7c0f2cb041697aa417b7d) Thanks [@robintrepte](https://github.com/robintrepte)! - Industry CRM: `MatchList` (buyers or tenants for a property with match score and criteria), `ViewingList` (viewings with state and feedback) and `ConflictCheck` (conflict-of-interest check for law firms), with patterns for a broker's listing and a law-firm matter. `PropertyList` now keeps up to two decimals in percentages.

- [#55](https://github.com/twentyfirstmedia/ui/pull/55) [`5b05bdc`](https://github.com/twentyfirstmedia/ui/commit/5b05bdc8e1d470f9e9e888f33ba4012e81391d32) Thanks [@robintrepte](https://github.com/robintrepte)! - Sales and agency: `QuoteBuilder` (line items, optional extras, discounts, VAT), `SignatureStatus` (e-signature progress and reminders), `SequenceSteps` (outreach cadence with open and reply rates), `Forecast` (won, commit and best case against quota), `CallPanel` (dialer with timer, mute, hold, record, notes and outcome), `BookingSlots` (pick a day and time), `TimeTracker`, `Timesheet` and `Gantt`, with patterns for a quote, the sales forecast, outreach and an agency project.

### Patch Changes

- Updated dependencies [[`627303e`](https://github.com/twentyfirstmedia/ui/commit/627303ee4ae8b95015e6d981d2560804c9811b59), [`6576dd2`](https://github.com/twentyfirstmedia/ui/commit/6576dd2e91064a85d8d7c0f2cb041697aa417b7d), [`5b05bdc`](https://github.com/twentyfirstmedia/ui/commit/5b05bdc8e1d470f9e9e888f33ba4012e81391d32)]:
  - @twentyfirstmedia/ui-core@0.9.0

## 0.8.0

### Minor Changes

- [#50](https://github.com/twentyfirstmedia/ui/pull/50) [`9ef8510`](https://github.com/twentyfirstmedia/ui/commit/9ef8510af5849a9ecd4977797a67df379af916b1) Thanks [@robintrepte](https://github.com/robintrepte)! - Widgets for the data that connected services bring.
  
  - `DeviceTile`: a smart-home device (switch, light, thermostat, vacuum, purifier, camera, lock, sensor) with its reading, a switch, a thermostat stepper, battery, quick actions and an offline state.
  - `VehicleCard`: an electric car with charge and limit, range, charging power and finish time, lock and climate as toggle buttons, inside temperature and location.
  - `NowPlaying`: cover, title, device, progress and previous / play-pause / next.
  - `WorkoutCard`: duration, distance, calories, heart rate and minutes per heart-rate zone.
  - `CallLog`: calls by day with direction, length, an assistant's summary and call back.
  - `ReservationCard`: stays, flights, trains, rides, deliveries and tickets with dates, place, booking number and status.
  - `Scorecard`: a golf round with the usual score marks, putts, Out, In and total against par; every score in words for screen readers.
  - `HoldingsList`: portfolio positions with value, change and share.
  - All cards turn to glass inside `<UIProvider surface="glass">`. Patterns Home (in glass), Trips & orders, Golf and Investments.

- [#49](https://github.com/twentyfirstmedia/ui/pull/49) [`d141a0c`](https://github.com/twentyfirstmedia/ui/commit/d141a0cf463439e074b77daa57463e61a3794cae) Thanks [@robintrepte](https://github.com/robintrepte)! - Connectors: UI for assistants that read from and act in your services.
  
  - `ServiceMark`: a service's brand logo, your own logo or a monogram (for brands without an open logo), with a state dot that screen readers hear in words.
  - `ConnectorGallery`: every service by category with search and chips; Connect, Connected, Needs attention (Reconnect) and Coming soon.
  - `ConnectionList`: connected services with account, state, how fresh the data is, Manage and Reconnect.
  - `SyncStatus`: "Synced 6 minutes ago", the next sync, what it brought and why it failed, with "Sync now".
  - `AgentActivity`: what agents read and changed, grouped by day, with waiting, declined, undone and failed states, "Review" and "Undo".
  - `ConsentList` scopes take `level` (`read`, `act`, `money`) and `asksFirst`; the header uses `ServiceMark`.
  - `formatRelative` and `useFormat().formatRelative`: "6 minutes ago", "in 1 hour", "yesterday" with `Intl.RelativeTimeFormat`.
  - 72 more brand logos (Gmail, Google Calendar, Docs, Sheets, Photos, Maps, Home, Tesla, Commerzbank, N26, tado°, SmartThings, Booking.com, Netflix, Strava, Garmin, Philips Hue, Deutsche Bahn …) and 18 line icons for home, devices and travel.
  - Patterns Connections, Connect a service and Agent activity in a new docs group "Connectors".

- [#52](https://github.com/twentyfirstmedia/ui/pull/52) [`d93b13f`](https://github.com/twentyfirstmedia/ui/commit/d93b13f41cb047af965555ec8c86808149ac363b) Thanks [@robintrepte](https://github.com/robintrepte)! - Real provider logos for every connector.
  
  - 23 more brand logos: Apple Health, Apple Fitness, Apple Home, Google Fit, Microsoft Outlook, Microsoft Teams, Scalable Capital, Trade Republic, Getsafe, ottonova, HanseMerkur, Dyson, eufy, Dreame, Wolt, Careem, Oura, WHOOP, Withings, Doctolib, PCCADDIE, Hole19 and Trackman. Most are drawn from the companies' own artwork (sources in `scripts/brands/index.json`); Google Fit, Outlook and Teams come from Material Design Icons (Apache 2.0).
  - Brand logos are trademarks and artwork of their owners and are not covered by the MIT License; `ICONS-LICENSE` says so and now also ships with `@twentyfirstmedia/elements`, which bundles the icons.
  - Wordmark logos carry `wide: true`; `ServiceMark` draws them across most of its tile so the letters stay readable.

### Patch Changes

- Updated dependencies [[`9ef8510`](https://github.com/twentyfirstmedia/ui/commit/9ef8510af5849a9ecd4977797a67df379af916b1), [`d141a0c`](https://github.com/twentyfirstmedia/ui/commit/d141a0cf463439e074b77daa57463e61a3794cae), [`d93b13f`](https://github.com/twentyfirstmedia/ui/commit/d93b13f41cb047af965555ec8c86808149ac363b)]:
  - @twentyfirstmedia/ui-core@0.8.0

## 0.7.0

### Minor Changes

- [#47](https://github.com/twentyfirstmedia/ui/pull/47) [`23598f6`](https://github.com/twentyfirstmedia/ui/commit/23598f6121300b627e1f5ee1509897fed4440bd9) Thanks [@robintrepte](https://github.com/robintrepte)! - Glass for the Life components, and fluid action rows.
  
  - `VitalTile`, `JournalEntry`, `GoalCard`, `InsightCard`, `ConsentList`, `NetWorthCard` and `PolicyCard` take `surface` and turn to glass inside `<UIProvider surface="glass">`, like panels and cards. Nested in a panel they stay clear (no glass on glass).
  - On glass an `InsightCard` takes a faint wash of its tone (info, success, warning, highlight).
  - A sidebar on the AppShell frame is no longer a second pane of glass on the glass shell.
  - The Health, Habits & journal and Life overview patterns are glass over `Ambient`.
  - Action rows (dialog, card and approval footers, review, cookie, push, insight and journal actions, and a `.tf-row` of buttons placed directly in a panel, card, dialog, popover or form) measure themselves: when narrow, their buttons wrap and share the full width; when very narrow, each button takes a line.

- [#45](https://github.com/twentyfirstmedia/ui/pull/45) [`6afd7a8`](https://github.com/twentyfirstmedia/ui/commit/6afd7a81ebd4a235351bd348da4bb0ef3085f04c) Thanks [@robintrepte](https://github.com/robintrepte)! - Life components for money, insurance, deadlines and documents.
  
  - `BudgetList`: spending per category against its limit, what is left or over in words.
  - `SubscriptionList`: recurring payments with the next charge, trials and cancelled ones, totals per month and year.
  - `NetWorthCard`: assets minus liabilities with the change over a period.
  - `DeadlineList`: dates sorted and counted from `today` (overdue, today, soon, later), "mark done".
  - `PolicyCard`: an insurance policy with insurer, sum insured, premium, deductible, renewal, a maskable policy number and its status.
  - `CoverageMatrix`: which risks are covered, partly or not, as a captioned table.
  - `ClaimTimeline`: a claim's steps with the current one marked.
  - `DocumentList`: documents with their expiry (expired, expiring, valid).
  - Patterns Money, Insurance and Life overview in the docs group "Life".

- [#44](https://github.com/twentyfirstmedia/ui/pull/44) [`2d58fd0`](https://github.com/twentyfirstmedia/ui/commit/2d58fd064f90321a43823885523e585aec80937a) Thanks [@robintrepte](https://github.com/robintrepte)! - Life components for wellbeing and health, and for AI-first apps.
  
  - `HabitTracker`: habits with their last days (done, missed, no entry), streaks, today as a toggle.
  - `MoodPicker`: a five-step scale with faces and words (radio group), `compact`.
  - `VitalTile`: a health value with its healthy range as a band, the status in words, a trend.
  - `ActivityRings`: concentric goal rings with a legend.
  - `SleepChart`: a night as stages over time with totals per stage.
  - `MedicationList`: today's doses with status and "mark as taken".
  - `JournalEntry` and `GoalCard` (number, money or percent; due date, milestones).
  - `InsightCard`: what the assistant noticed, its sources, "Why am I seeing this?", accept/snooze/dismiss.
  - `ConsentList`: per connected source what the assistant may read and do, switchable, revocable.
  - New docs group "Life" with the patterns Health, Habits & journal and Data access.

### Patch Changes

- Updated dependencies [[`23598f6`](https://github.com/twentyfirstmedia/ui/commit/23598f6121300b627e1f5ee1509897fed4440bd9), [`6afd7a8`](https://github.com/twentyfirstmedia/ui/commit/6afd7a81ebd4a235351bd348da4bb0ef3085f04c), [`2d58fd0`](https://github.com/twentyfirstmedia/ui/commit/2d58fd064f90321a43823885523e585aec80937a)]:
  - @twentyfirstmedia/ui-core@0.7.0

## 0.6.0

### Minor Changes

- [#42](https://github.com/twentyfirstmedia/ui/pull/42) [`caae958`](https://github.com/twentyfirstmedia/ui/commit/caae958f805737b53dfd465140be42877e3349db) Thanks [@robintrepte](https://github.com/robintrepte)! - Forms, media, maps and fonts.
  
  - `TextField`: `type="password"` gets a show/hide button (`reveal={false}` turns it off), an interactive `action` slot that stays next to error marks, `onKeyDown`.
  - `Checkbox`: a 24px hit area around the same box (WCAG 2.2 target size).
  - `SearchField`: forwards `id`, `name`, `defaultValue`, `onKeyDown`, `onFocus`, `onBlur`, `autoFocus` and `inputProps` (combobox ARIA); `bindShortcut` focuses it with ⌘/Ctrl + the hint's key; the hint is hidden on touch screens.
  - `FileDrop`: `disabled`, `name` (the listed files take part in a form), `onFiles` can return `false` or the files to list.
  - `OtpInput`: empties its cells when `error` turns on (`clearOnError`), `ref.current.reset()`.
  - New `QrCode` (encoded on the device, no service); `TwoFactorSetup` draws it from `qrValue` and offers `trustDevice`.
  - `TilePicker layout="list"`.
  - `CookieConsent`: `equalChoice`, `id`, `aria-describedby` on its text, category texts may hold links.
  - `Gallery`: controlled `index`/`onIndexChange`, `label`, arrow keys on the stage and the thumbnails, focus moves into the lightbox and back.
  - `BeforeAfter`: the page scrolls vertically over it on touch screens, drags end on pointer cancel.
  - `CountUp`: renders its final value on the server and counts up on the client; `animate={false}`.
  - `PlanCard`: `price` takes any node, `pricePrefix`, `priceNote`, `href`/`linkAs` for the action, a "Current plan" badge.
  - `FloatingLayout`: `controls` and `attribution` in the free corner, `startWidth`/`endWidth`, `--floating-safe-*` variables with the space its slots take, the `end` slot as a bottom sheet below 720px (`endSheet`).
  - Tokens `ramp-1`…`ramp-5` in both kits: a calm sequential ramp for maps and heatmaps.
  - Static WOFF fonts under `fonts/og/` for share images (`next/og`) and PDF tools.

- [#42](https://github.com/twentyfirstmedia/ui/pull/42) [`caae958`](https://github.com/twentyfirstmedia/ui/commit/caae958f805737b53dfd465140be42877e3349db) Thanks [@robintrepte](https://github.com/robintrepte)! - Fluid layouts and root props.
  
  - Every component now puts `className` and `style` on its root element (about 160 ignored one or both); a test renders every reference preview and checks it.
  - Nothing pushes past its container: segmented controls, tabs and toggle groups shrink with ellipsis labels (`ToggleGroup block` is new); `MobileTabBar` shares its width evenly; the `TopBar` nav switches to icons as soon as its labels no longer fit, the account button cuts name and address with an ellipsis (the full text in `title`) and the search field shrinks; `CheckoutSteps` stay on one row and show numbers only when narrow (`compact` forces it); an `Alert`'s actions move under the text when narrow; chat source chips grow to two lines and take a `detail` tooltip; `RangeSlider` fields fit narrow columns.
  - `TopBar` and `AppShell` take a node as `brand` (a logo mark with the name).
  - `SideRail`: `expanded`/`defaultExpanded`/`onExpandedChange` show names next to the icons, `toggle` adds the button, every button has a real tooltip while collapsed.
  - `Breadcrumb` (and `PageHeader crumbs`): items with `href` (with `linkAs`) or `onClick`, `onNavigate`, `label`; plain labels are no longer fake `#` links; 24px targets.
  - `Pagination`: link mode (`href` per page, `linkAs`), `label`, previous/next disabled at the ends.
  - `ListRow`: `href`/`linkAs`, `actions` outside the clickable area (no nested buttons), a non-interactive row without `onClick`/`href`, `titleLines`/`subtitleLines`.
  - `SelectMenu size="sm"`; `Table stack` shows rows as labelled cards when the table is narrow.

- [#41](https://github.com/twentyfirstmedia/ui/pull/41) [`ce11edd`](https://github.com/twentyfirstmedia/ui/commit/ce11eddd4524ce9998b1f03453a58f6b7a684131) Thanks [@robintrepte](https://github.com/robintrepte)! - Sidebar overhaul and an app shell with a sidebar.
  
  - `Sidebar`: `variant` (`floating`, `attached`, `shell`); links with `href`, `linkAs` and `external`; `badge` (`"dot"` or a word), `disabled`, item `actions` ("…" menu); collapsible groups with an `action`; tooltips and flyouts when collapsed; `storageKey` and `shortcut` (⌘B / Ctrl+B); an off-canvas drawer on phones (`mobileOpen`, `onMobileOpenChange`); `header`/`footer` as a function of `{ collapsed }`.
  - Fixed: more room between a group heading and a selected first item; counts no longer jump to the corner in narrow shells.
  - Filters: `as="aside"` makes the sidebar a complementary region; items with `checked` are checkbox options (radios in a group with `select: "single"`), a group's `content` holds any control, `collapsible` turns the icons-only mode off.
  - New `UserMenu`; `WorkspaceSwitcher` takes `compact`.
  - `AppShell navigation="sidebar"` with `sidebarGroups`, `workspaces`, `userMenu` and `sidebar`.

### Patch Changes

- Updated dependencies [[`caae958`](https://github.com/twentyfirstmedia/ui/commit/caae958f805737b53dfd465140be42877e3349db), [`caae958`](https://github.com/twentyfirstmedia/ui/commit/caae958f805737b53dfd465140be42877e3349db), [`ce11edd`](https://github.com/twentyfirstmedia/ui/commit/ce11eddd4524ce9998b1f03453a58f6b7a684131)]:
  - @twentyfirstmedia/ui-core@0.6.0

## 0.5.0

### Minor Changes

- [#39](https://github.com/twentyfirstmedia/ui/pull/39) [`90fd777`](https://github.com/twentyfirstmedia/ui/commit/90fd7770132dfb102b7bd4e7f7d3cb7f884e573c) Thanks [@robintrepte](https://github.com/robintrepte)! - The icon library grows to 690 icons.
  
  - Everything product apps on the kit use, among them `panelLeftClose`, `circleCheckBig`, `messageSquarePlus`, `replyAll`, `forward`, `lifeBuoy`, `gavel`, `octagonX`, `arrowDownUp` and `grid3x3`.
  - New categories Games (`swords`, `castle`, `pickaxe`, `dices`, `skull`, chess pieces …) and Maps and 3D (`draftingCompass`, `satellite`, `rotate3d`, `axis3d`, `lasso`, `spline` …); more AI icons (`brainCog`, `circuitBoard`, `scanText`, `textSearch`, `orbit`, `infinity` …).
  - More brand logos: AI (`brandOpenai`, `brandGooglegemini`, `brandMistralai`, `brandPerplexity`, `brandDeepseek`, `brandOllama`, `brandCursor`, `brandGithubcopilot`, `brandModelcontextprotocol` …), business and marketing (`brandLinkedin`, `brandMicrosoft`, `brandSlack`, `brandMeta`, `brandGoogleads`, `brandGoogleanalytics`, `brandTrustpilot`), shops, infrastructure and automation (`brandWoocommerce`, `brandShopify`, `brandWordpress`, `brandCloudflare`, `brandHetzner`, `brandSupabase`, `brandN8n`, `brandZapier` …) and payments and crypto (`brandRevolut`, `brandCoinbase`, `brandBinance`, `brandBitcoin`, `brandEthereum`).
  - LinkedIn, Microsoft, Windows, Slack, Skype, Amazon and OpenAI come from Font Awesome Free (CC BY 4.0); the attribution is in `ICONS-LICENSE`.

### Patch Changes

- Updated dependencies [[`90fd777`](https://github.com/twentyfirstmedia/ui/commit/90fd7770132dfb102b7bd4e7f7d3cb7f884e573c)]:
  - @twentyfirstmedia/ui-core@0.5.0

## 0.4.0

### Minor Changes

- [#37](https://github.com/twentyfirstmedia/ui/pull/37) [`c40834a`](https://github.com/twentyfirstmedia/ui/commit/c40834aa1da2300846808e8ce2f42d3a9e12bda6) Thanks [@robintrepte](https://github.com/robintrepte)! - An icon library: 567 more icons in the kit's style, from passkeys and security to social and brand logos, files, media, commerce, places, home and health.
  
  - `@twentyfirstmedia/halo/icons` (and `/pro/icons`, `@twentyfirstmedia/ui-core/icons`) exports each icon by name: `fingerprint`, `scanFace`, `keyRound`, `shieldCheck`, `brandX`, `brandInstagram`, `brandGithub` … Register what you use once with `registerIcons({ fingerprint, brandGithub })` (or `registerIcons(ICON_LIBRARY)`), then use the names in `Icon` and every `icon` prop. Only registered icons are bundled.
  - Line icons are drawn on the kit's 24px grid with 2px round strokes (from Lucide, ISC); brand logos are filled (from Simple Icons, CC0). Licence notices ship in `ICONS-LICENSE`.
  - Your own icons: `registerIcons({ acme: "M…" })`, typed through the `CustomIcons` interface. The 93 built-in icons work as before and cannot be replaced.
  - An unknown icon name now logs a warning once instead of silently drawing a placeholder.
  - `@twentyfirstmedia/elements` registers the whole library, so `<tf-button icon="fingerprint">` works in plain HTML; it also exports `registerIcons`.
  - New docs page "Icons": every icon with search, categories and copy on click. The MCP server's `list_icons`, `search_docs` and `check_usage` know the library.

### Patch Changes

- Updated dependencies [[`c40834a`](https://github.com/twentyfirstmedia/ui/commit/c40834aa1da2300846808e8ce2f42d3a9e12bda6)]:
  - @twentyfirstmedia/ui-core@0.4.0

## 0.3.1

### Patch Changes

- [#35](https://github.com/twentyfirstmedia/ui/pull/35) [`3a25cd6`](https://github.com/twentyfirstmedia/ui/commit/3a25cd6e9162a69465a5e7794b2f38c970f4ff08) Thanks [@robintrepte](https://github.com/robintrepte)! - `FloatingLayout` on a phone keeps the height it is given: the stacked slot grid counts its padding into the inherited height (`box-sizing: border-box`). Before, the layout grew by twice the padding, and with a fixed height the bottom slot was cut off at the edge. Apps that worked around it with `.tf-floating-ui { box-sizing: border-box; }` can drop that rule.
- Updated dependencies [[`3a25cd6`](https://github.com/twentyfirstmedia/ui/commit/3a25cd6e9162a69465a5e7794b2f38c970f4ff08)]:
  - @twentyfirstmedia/ui-core@0.3.1

## 0.3.0

### Patch Changes

- Updated dependencies [[`bef588d`](https://github.com/twentyfirstmedia/ui/commit/bef588d0fb521a5b458113095a7952222efe3c63), [`ef1090f`](https://github.com/twentyfirstmedia/ui/commit/ef1090f32204a227ed0ad717e74ea057f6d4da90), [`ece54b1`](https://github.com/twentyfirstmedia/ui/commit/ece54b18c3594f595386608e12c93190aa41d5bb), [`4cf034a`](https://github.com/twentyfirstmedia/ui/commit/4cf034af9d2a7eafae5281252e6f7857a74f8540), [`d408a82`](https://github.com/twentyfirstmedia/ui/commit/d408a82cc5ab0acf5401c56118acf36e62516a81), [`3b0992d`](https://github.com/twentyfirstmedia/ui/commit/3b0992dd44ef4f864e96c9735d55a9dbb18b8747)]:
  - @twentyfirstmedia/ui-core@0.3.0

## 0.2.1

### Patch Changes

- [#26](https://github.com/twentyfirstmedia/ui/pull/26) [`863179b`](https://github.com/twentyfirstmedia/ui/commit/863179b194fcd8e43bac596039ef555cc294d03e) Thanks [@robintrepte](https://github.com/robintrepte)! - Published through npm Trusted Publishing: the release workflow no longer uses an npm token, and every package carries a provenance statement linking it to the GitHub Actions run that built it. No code changes.
- Updated dependencies [[`863179b`](https://github.com/twentyfirstmedia/ui/commit/863179b194fcd8e43bac596039ef555cc294d03e)]:
  - @twentyfirstmedia/ui-core@0.2.1

## 0.2.0

### Minor Changes

- [#24](https://github.com/twentyfirstmedia/ui/pull/24) [`4529ab5`](https://github.com/twentyfirstmedia/ui/commit/4529ab565c0de3dadb52b248585f1d4bb0ae0b3c) Thanks [@robintrepte](https://github.com/robintrepte)! - Whole dashboards in glass, in both kits.
  
  - New `Ambient`: a calm, living background of soft colour fields from the kit (pastels in Halo, a faint aurora in Pro) that drift slowly, or a photo or video under a scrim, or your own layer. Still with motion off, paused off screen. New tokens `--ambient-base`, `--ambient-1…4`, `--ambient-scrim`.
  - In a glass region, `AppShell` turns into glass (top bar, rail, sidebar; the sheet clears), and `StatTile` and tinted cards lay their tint over the glass (`--glass-tint`).
  - On glass, the faintest text steps up one shade so secondary text stays readable.
  - `AppShell` applies `className`.
  - New pattern: a wellbeing dashboard in glass.

- [#22](https://github.com/twentyfirstmedia/ui/pull/22) [`beb3043`](https://github.com/twentyfirstmedia/ui/commit/beb30433be7abc8ed1adabf0bae2fc4de526e8f7) Thanks [@robintrepte](https://github.com/robintrepte)! - Glass surfaces for UI that floats over maps, 3D scenes, video or photos, in both kits: translucent, blurred and colour-lifted, soft and milky in Halo, dark with a hairline edge in Pro.
  
  - `surface="glass"` on `Panel`, `Card`, `Dock` and `MapView` (legend, controls, popup), and `<UIProvider surface="glass">` for everything floating in a subtree: top-level surfaces, loose controls, menus, popovers, dialogs and drawers. What sits on glass (inputs, tab tracks, badges, highlights) turns translucent too; `surface="solid"` opts one out. Without React: `class="tf-glass"` or `data-surface="glass"`.
  - New `FloatingLayout`: four slots (`top`, `start`, `end`, `bottom`) over a full-bleed `background`, glass by default; on phones the slots stack and the layout grows with them.
  - New glass tokens in both kits (`--glass`, `--glass-strong`, `--glass-control`, `--glass-well`, `--glass-hover`, `--glass-border`, `--glass-highlight`, `--glass-sheen`, `--shadow-glass`, `--glass-filter`), derived from the theme. Body text on glass keeps 4.5:1 over any backdrop; reduced transparency and forced colours switch to solid surfaces, more contrast to the stronger fill.
  - `MapView` takes `height="100%"` (any CSS length).
  - `Dock` now applies `className` and `style`.
  - A `UIProvider` subtree with its own `tokens` keeps the outer theme, so derived colours follow the tokens even without a `theme` prop.
  - New pattern: a city map with glass controls.

- [#22](https://github.com/twentyfirstmedia/ui/pull/22) [`beb3043`](https://github.com/twentyfirstmedia/ui/commit/beb30433be7abc8ed1adabf0bae2fc4de526e8f7) Thanks [@robintrepte](https://github.com/robintrepte)! - Motion with one switch, in both kits.
  
  - `<UIProvider motion="off" | "standard" | "expressive">` (or `data-motion`): `expressive` gives orchestrated page entrances (Halo: longer, more travel, a short focus-in blur; Pro: crisp and staggered), `off` stops everything, e.g. for a setting in your app. The reader's reduced-motion setting always turns motion off.
  - Choreography: charts, progress bars and `CountUp` wait for the card they sit in; a `Stagger` below the fold waits until it scrolls into view (`reveal={false}` plays at once).
  - Layers animate out as well as in: popovers, tooltips, hover cards, comboboxes, dialogs, drawers, the command palette and toasts. `Modal`, `Drawer` and `CommandPalette` take an optional `open` for that.
  - `startViewTransition(update)` for page transitions (the kits style `::view-transition`), `useMotion()` for the level in effect, `usePresence(open)` and `leaving()` for your own layers.
  - New motion tokens: `--dur-exit`, `--motion-time`, `--motion-travel`, `--motion-blur`.
  - Fixed: with `themes.css` or `scoped.css`, keyframes defined in another file of the kit never ran (spinners, skeleton shimmer, pulses, pop-ins).

### Patch Changes

- [#25](https://github.com/twentyfirstmedia/ui/pull/25) [`688f141`](https://github.com/twentyfirstmedia/ui/commit/688f141210ed82c5c10b375b38c9d06bbc7a7bf2) Thanks [@robintrepte](https://github.com/robintrepte)! - Glass app shell: it keeps the layout of the solid shell and turns its frame into glass, with the top bar and rail sitting on it as they sit on the solid frame (they no longer float as separate pieces). A `ToggleGroup` is only as wide as its items.
- Updated dependencies [[`4529ab5`](https://github.com/twentyfirstmedia/ui/commit/4529ab565c0de3dadb52b248585f1d4bb0ae0b3c), [`688f141`](https://github.com/twentyfirstmedia/ui/commit/688f141210ed82c5c10b375b38c9d06bbc7a7bf2), [`beb3043`](https://github.com/twentyfirstmedia/ui/commit/beb30433be7abc8ed1adabf0bae2fc4de526e8f7), [`beb3043`](https://github.com/twentyfirstmedia/ui/commit/beb30433be7abc8ed1adabf0bae2fc4de526e8f7)]:
  - @twentyfirstmedia/ui-core@0.2.0

## 0.1.1

### Patch Changes

- Updated dependencies []:
  - @twentyfirstmedia/ui-core@0.1.1

## 0.1.0

### Minor Changes

- [#12](https://github.com/twentyfirstmedia/ui/pull/12) [`2cf6196`](https://github.com/twentyfirstmedia/ui/commit/2cf6196cc8e81afa0668ce36e35dfe01501e44ea) Thanks [@robintrepte](https://github.com/robintrepte)! - Consistency pass over every component in both kits and themes. The app shell responds to its own width (container queries); kit boxes no longer depend on the host's box-sizing; controls and code use the kit fonts; bold stays on the type scale; status shapes, list icons, stat values, pagination and invoice numbers line up; segmented controls and tabs no longer stretch or break mid-word. Gauge, Funnel and ProgressRing now fill when reduced motion is on. Pro follows its reference more closely: decorative tints and chart series are monochrome, bars are flat, in-flow cards use hairlines, badges sit on the corner. New: `formatPercent`.

- [#8](https://github.com/twentyfirstmedia/ui/pull/8) [`2db7b83`](https://github.com/twentyfirstmedia/ui/commit/2db7b83266449602d1209c346b44ad62a66c416d) Thanks [@robintrepte](https://github.com/robintrepte)! - First release: every component of the Halo reference in `ui-core`, the Halo and Pro kits with the same components, props and markup (switchable at runtime via `data-kit`), tokens and a Tailwind v4 preset per kit, self-hosted fonts and the CLI (`init`, `add`, `list`, `diff`).

- [#10](https://github.com/twentyfirstmedia/ui/pull/10) [`532f835`](https://github.com/twentyfirstmedia/ui/commit/532f83532d4ce4098733020d34277299c025fa08) Thanks [@robintrepte](https://github.com/robintrepte)! - Mobile first: every component works from 320px up in both kits (desktop from 1181px unchanged). The shell, rail and page nav reflow on phones, tables scroll in their own box, dialogs open as bottom sheets, popovers and tooltips stay on screen, text fields use 16px on touch screens and Pro switches to comfortable hit targets on touch unless `data-density` is set. New: `tf-grid` columns via `--cols` / `--cols-md` / `--cols-sm`, `tf-sheet-nav` / `tf-sheet-aside`, `tf-table-scroll`, `useKeepInView`, `useScrollFocus`, `Tooltip` `defaultOpen`.

- [#16](https://github.com/twentyfirstmedia/ui/pull/16) [`350ca53`](https://github.com/twentyfirstmedia/ui/commit/350ca53ea6b1a4dd77759449ac4b56bb8ed2a62a) Thanks [@robintrepte](https://github.com/robintrepte)! - Open source under the MIT license and published on npmjs.com: install with `npm i @twentyfirstmedia/halo` (or `pro`), no registry setup or token. `twentyfirst-ui init` no longer writes an `.npmrc`.

- [#13](https://github.com/twentyfirstmedia/ui/pull/13) [`559cb2d`](https://github.com/twentyfirstmedia/ui/commit/559cb2df5ac851e71ad0f3808b1442f7f79a6401) Thanks [@robintrepte](https://github.com/robintrepte)! - English only: built-in text is plain English and overridable through props; numbers, money, percentages and dates format with Intl in en-US (`formatNumber`, `formatMoney`, `formatPercent`, `formatDate`).
  
  New components in both kits: Accordion, Separator, AspectRatio, Label, Toggle, ToggleGroup, ButtonGroup, ScrollArea, HoverCard, Carousel, Menubar, NavigationMenu, Sidebar, SelectMenu, Form and ResizablePanels. Menu gains keyboard navigation, typeahead, submenus, checkbox/radio and disabled items; Tabs render panels; Drawer takes `side`; Popover flips when there is no room; CommandPalette takes `loading`, `empty` and `onQueryChange`; Button and IconButton take `asChild`; inputs take `id`, `name` and `required`.

- [#18](https://github.com/twentyfirstmedia/ui/pull/18) [`0f19447`](https://github.com/twentyfirstmedia/ui/commit/0f19447291603a148759d10b7a2bf13ea7e95cb6) Thanks [@robintrepte](https://github.com/robintrepte)! - shadcn-style theming in both kits. The kits use shadcn/ui's theme variables (`background`, `foreground`, `card`, `popover`, `primary`, `secondary`, `muted`, `accent`, `destructive`, `border`, `input`, `ring`, `radius`, `chart-1` … `chart-5`, `sidebar-*`) and every component reads them, so a pasted shadcn theme restyles everything, light and dark. The old `--accent`/`--on-accent`/`--accent-hover` are now `--primary`/`--primary-foreground`/`--primary-hover`; `--accent` is the highlight under the pointer, as in shadcn. Token blocks have zero specificity and dark mode also follows the `.dark` class. New: `themeCss`, `parseThemeCss`, `brandTheme`, `THEME_PRESETS` and preset CSS files (`themes/blue.css` …), `UIProvider tokens`, `twentyfirst-ui theme`, Tailwind utilities with shadcn's names.

### Patch Changes

- Updated dependencies [[`2c5ddb6`](https://github.com/twentyfirstmedia/ui/commit/2c5ddb6715c7c296a3379ea241158218185e9262), [`acec782`](https://github.com/twentyfirstmedia/ui/commit/acec782abd5f1d188f9ee5e7c8eb563e6c450031), [`2cf6196`](https://github.com/twentyfirstmedia/ui/commit/2cf6196cc8e81afa0668ce36e35dfe01501e44ea), [`2db7b83`](https://github.com/twentyfirstmedia/ui/commit/2db7b83266449602d1209c346b44ad62a66c416d), [`532f835`](https://github.com/twentyfirstmedia/ui/commit/532f83532d4ce4098733020d34277299c025fa08), [`350ca53`](https://github.com/twentyfirstmedia/ui/commit/350ca53ea6b1a4dd77759449ac4b56bb8ed2a62a), [`559cb2d`](https://github.com/twentyfirstmedia/ui/commit/559cb2df5ac851e71ad0f3808b1442f7f79a6401), [`0f19447`](https://github.com/twentyfirstmedia/ui/commit/0f19447291603a148759d10b7a2bf13ea7e95cb6)]:
  - @twentyfirstmedia/ui-core@0.1.0
