# MailWorkspace

The mail screen's frame: folders, the list and the open mail side by side on hairlines. Below
760px one pane shows at a time, with the way back: picking a folder shows its list, opening a mail
shows the reader, "Back to the list" and "Folders" go back.

- `folders` (e.g. `AccountSwitcher` and `MailFolders`), `list` (e.g. `MailFilterBar` and
  `InboxList`) and `reader` (e.g. `MailThread`) are your nodes; without `folders` it has two panes,
  without `reader` the reader shows `empty` ("No message open").
- `view` / `defaultView` / `onViewChange` (`"folders"`, `"list"`, `"reader"`) is the pane narrow
  screens show. With routes (`/mail/inbox` and `/mail/inbox/<id>`), pass `view` from the route and
  `backButton={false}` with your own way back.
- `listLabel` and `foldersLabel` word the back buttons; `label` names the workspace as a region.
- It fills its parent: give it a height (a flex child of your page, or a fixed height).

```tsx
<MailWorkspace
  label="Mail"
  view={openId ? "reader" : "list"}
  onViewChange={(v) => v !== "reader" && router.push("/mail/" + folder)}
  folders={<MailFolders folders={folders} selected={folder} onSelect={setFolder} />}
  list={<InboxList items={items} selected={openId} onOpen={(m) => router.push(`/mail/${folder}/${m.id}`)} />}
  reader={openId && <MailThread subject={thread.subject} messages={thread.messages} />}
/>
```
