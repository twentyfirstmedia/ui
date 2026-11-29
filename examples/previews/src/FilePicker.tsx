import * as React from "react";
import { Badge, FilePicker } from "@twentyfirstmedia/ui-core";
import type { FilePickerEntry } from "@twentyfirstmedia/ui-core";

// what your drive returns per level and place (loaded on demand)
const DRIVE: Record<string, FilePickerEntry[]> = {
  "shared:": [
    { id: "contracts", name: "Contracts" },
    { id: "receipts", name: "Receipts" },
    { id: "brand", name: "Brand assets", hasChildren: false },
  ],
  "shared:contracts": [
    { id: "2026", name: "2026", hasChildren: false },
    { id: "templates", name: "Templates", hasChildren: false },
  ],
  "projects:": [
    { id: "northwind", name: "Northwind" },
    { id: "kestrel", name: "Kestrel Bank", hasChildren: false },
  ],
};

export default function Preview() {
  const [picked, setPicked] = React.useState<string | null>(null);
  return (
    <div
      style={{
        height: 520,
        position: "relative",
        borderRadius: "var(--radius-lg)",
        overflow: "hidden",
        background: "var(--canvas)",
      }}
    >
      <FilePicker
        inline
        style={{ position: "absolute", inset: 0 }}
        title="Save to drive"
        text="invoice-2026-0412.pdf goes into the folder you choose."
        confirmLabel="Save here"
        roots={[
          { id: "shared", label: "Shared folder" },
          { id: "projects", label: "Projects" },
        ]}
        load={(parent, root) => DRIVE[`${root}:${parent ?? ""}`] || []}
        onPick={(folder, trail) => setPicked([...trail, folder].map((f) => f.name).join(" / "))}
      />
      {picked && (
        <Badge tone="success" style={{ position: "absolute", left: 16, bottom: 16 }}>
          {picked}
        </Badge>
      )}
    </div>
  );
}
