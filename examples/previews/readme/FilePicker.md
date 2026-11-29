# FilePicker

A folder or a file picked in a dialog, loaded level by level from your storage: the drive's own
picker for "Save to drive" and "Attach from drive", the same one `FileBrowser` uses to move files.

- `load(parentId, root)` returns the entries of a level: the top level with `null`, then the inside
  of each folder opened. Entries are `{ id, name, kind, mime, hasChildren, meta, disabled }`;
  without `kind` an entry is a folder. Levels are loaded on demand and kept while the dialog is open;
  a level that fails says so.
- `pick="folder"` (default): folders are the choices, "Open" goes one level down and picks that
  folder, the trail goes back up; files are not listed. `pick="file"`: folders only open, files are
  the choices.
- `roots` are places to start from (a shared folder, a project's folder), switched above the list;
  in folder mode the place itself is picked while nothing inside it is.
- `onPick(entry, trail)` gets what was picked and the folders above it from the top level
  (beginning with the place).
- `skip` leaves ids out (the folders being moved), `title`, `text` and `confirmLabel` word it.
- It is a `Modal`: over the page while open (`open`, `onClose`), or `inline` in place.

```tsx
<FilePicker
  open={saving}
  onClose={() => setSaving(false)}
  title="Save to drive"
  confirmLabel="Save here"
  roots={[{ id: "shared", label: "Shared folder" }]}
  load={(parent, root) => api.folders(root, parent)}
  onPick={(folder) => saveAttachment(folder.id)}
/>

<FilePicker pick="file" load={api.list} onPick={(file) => attach(file.id)} onClose={close} />
```
