# FileBrowser

A folder's folders and files as a grid or a list: breadcrumbs, search, preview, upload with progress,
new folder, rename, move, trash and a selection with the bulk action bar. Your app keeps the files and
does the uploads; the component shows them and asks.

- `items` are the current folder's contents (`kind: "folder"` or a file kind; without it the kind comes
  from `mime` or the extension). `path` is the breadcrumb trail; `onNavigate(id)` opens a folder or a
  crumb (crumbs with `href` are links, with `linkAs` for your router).
- A file with an image or PDF `preview` URL opens in a drawer; `onOpen(item)` gets every file. The kit
  loads only the URLs you give it.
- `onUpload(files)` adds Upload and accepts dropped files. Pass `uploads` with `progress` (and `part` /
  `parts` for large files uploaded in pieces) to show each file's state; `onCancelUpload` adds a stop button.
- `onCreateFolder`, `onRename` (in place, also F2), `onMove` with a `folders` tree (a picker dialog),
  `onTrash` (after a confirmation) and `onDownload`. Each may return a Promise.
- Keyboard: arrow keys move between items, Enter opens, Space selects, F2 renames, Delete trashes,
  ⌘/Ctrl+A selects all, Escape clears the selection.
- `view`, `selected`, `query` and `preview` work controlled or uncontrolled. Below 560px the toolbar
  wraps, the grid gets two columns and the list shows size and date under the name.

- `createActions` adds more ways to create ("New document", "New sheet", from a template): the
  toolbar then shows one "New" menu with "New folder" and them.
- `loadFolders(parentId)` loads the move picker's folders on demand instead of a fixed `folders`
  tree (a shared drive with thousands): the top level with `null`, then each folder opened. The
  picker shows one level as radios; "Open" goes down (and picks that folder), the trail goes back
  up. Folders with `hasChildren: false` have no "Open".

- Rights per item: `canRename`, `canMove` and `canTrash` set to `false` leave that action out of the
  item's menu, its keys (F2, Delete) and the bulk bar while such an item is selected (your storage
  says per file what the account may do).
- An upload's `note` ("Being checked", "Going to the drive") is shown in place of the percent while
  the bar keeps the progress.
- `columns` adds columns to the list view between the name and the date (`{ id, label, value(item),
  width }`, e.g. the owner); they are hidden on narrow screens like the date and size.
- The "New folder" and "Move" dialogs are `Modal`s and lie over the page. The folder picker of
  `loadFolders` also exists on its own as `FilePicker`, for folders and files.

```tsx
<FileBrowser
  items={items.map((f) => ({ ...f, canTrash: f.capabilities.canTrash }))}
  uploads={[{ id: "u1", name: "scan.pdf", progress: 85, note: "Being checked" }]}
  columns={[{ id: "owner", label: "Owner", value: (i) => owners[i.id], width: 140 }]}
  defaultView="list"
/>
```

- `itemMenu(item)` adds your own actions to an item's "…" menu, for files and folders alike: after
  the built-in ones, set apart by a line, and before "Move to trash". An item with `href` (and
  `target`) is a real link, so "Open in Google Drive" opens in a new tab and can be copied.

```tsx
<FileBrowser
  items={items}
  itemMenu={(item) => [
    {
      label: "Open in Google Drive",
      icon: "arrowUpRight",
      href: item.webViewLink,
      target: "_blank",
    },
    { label: "Copy link", icon: "link", onClick: () => copy(item.webViewLink) },
  ]}
/>
```
