import * as React from "react";
import { OverlayEditor, Panel } from "@twentyfirstmedia/ui-core";
import type { OverlayTransform } from "@twentyfirstmedia/ui-core";
import { DIAL, WRIST } from "./_edit-art";

export default function Preview() {
  const [value, setValue] = React.useState<OverlayTransform>({
    x: 0.5,
    y: 0.6,
    scale: 0.22,
    rotation: -6,
    opacity: 1,
  });
  return (
    <Panel title="Place the dial" subtitle="Drag it onto the watch, turn it to match">
      <OverlayEditor
        src={WRIST}
        alt="A wrist with a watch"
        overlay={DIAL}
        overlayAlt="Watch dial"
        value={value}
        onChange={setValue}
        confidence={0.64}
        reviewReason="The sleeve covers part of the case."
        onApply={() => {}}
      />
    </Panel>
  );
}
