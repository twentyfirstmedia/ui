import * as React from "react";
import { ReferenceBoard, ReferenceTile } from "@twentyfirstmedia/ui-core";
import type { ReferenceItem } from "@twentyfirstmedia/ui-core";
import { MAYA, light, outfit, place, portrait, pose } from "./_people";

const START: ReferenceItem[] = [
  { id: "r1", role: "face", strength: "exact", src: portrait(MAYA, "front") },
  { id: "r2", role: "face", strength: "normal", src: portrait(MAYA, "three-quarter") },
  { id: "r3", role: "outfit", strength: "normal", src: outfit("#efe9df", "#1d4e5f", "#c8955a") },
  {
    id: "r4",
    role: "location",
    strength: "loose",
    src: place("#cfe3ea", "#f4d58d", "#7aa37a", "#4f7a55"),
    label: "Harbour",
  },
  {
    id: "r5",
    role: "lighting",
    strength: "loose",
    src: light("#f4d58d", "#c8955a"),
    enabled: false,
  },
];

export default function Preview() {
  const [items, setItems] = React.useState(START);
  const [grouped, setGrouped] = React.useState<ReferenceItem[]>([
    ...START.slice(0, 3),
    { id: "r6", role: "pose", strength: "normal", src: pose("#efe9df", "#2b2f3a") },
    { id: "r7", role: "outfit", state: "uploading", progress: 40 },
  ]);
  const [tile, setTile] = React.useState<ReferenceItem>(START[2]!);
  return (
    <div className="tf-col" style={{ gap: 24 }}>
      <ReferenceBoard
        items={items}
        onChange={setItems}
        onUpload={(files) =>
          setItems((list) => [
            ...list,
            ...files.map((f, i) => ({
              id: `${f.name}-${list.length + i}`,
              role: "face",
              src: URL.createObjectURL(f),
            })),
          ])
        }
      />
      <ReferenceBoard
        label="References by role"
        groupByRole
        roles={["face", "outfit", "pose"]}
        items={grouped}
        onChange={setGrouped}
        onUpload={() => {}}
      />
      <ReferenceBoard
        label="References in columns"
        groupByRole
        groupLayout="columns"
        roles={["face", "outfit", "pose"]}
        items={grouped}
        onChange={setGrouped}
        onUpload={() => {}}
      />
      <div style={{ maxWidth: 220 }}>
        <ReferenceTile item={tile} onChange={setTile} />
      </div>
    </div>
  );
}
