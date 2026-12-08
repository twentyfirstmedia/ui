import * as React from "react";
import { MaskEditor, Panel } from "@twentyfirstmedia/ui-core";
import type { MaskStroke } from "@twentyfirstmedia/ui-core";
import { BEACH, PORTRAIT } from "./_edit-art";

// a brush stroke over the scarf, so the example opens with a mask
const SCARF: MaskStroke[] = [
  {
    tool: "brush",
    size: 64,
    points: [
      { x: 230, y: 585 },
      { x: 280, y: 612 },
      { x: 360, y: 612 },
      { x: 420, y: 585 },
    ],
  },
];

export default function Preview() {
  const [sent, setSent] = React.useState("");
  return (
    <div className="tf-grid" style={{ "--cols": "1fr 1fr", gap: 16 } as React.CSSProperties}>
      <Panel title="Change part of the photo" subtitle="Paint the area, describe the change">
        <MaskEditor
          src={PORTRAIT}
          alt="Portrait of a woman with a blue scarf"
          width={640}
          height={800}
          modes={["inpaint"]}
          defaultStrokes={SCARF}
          defaultPrompt="A red wool scarf instead of the blue one"
          onSubmit={(r) => setSent(`Sent: ${r.strokes?.length ?? 0} mask strokes`)}
        />
        {sent && <p className="tf-card-desc">{sent}</p>}
      </Panel>
      <Panel title="Extend the frame" subtitle="Drag a side or pick a format">
        <MaskEditor
          src={BEACH}
          alt="A beach at sunset"
          width={800}
          height={560}
          defaultMode="outpaint"
          defaultPadding={{ top: 120, right: 0, bottom: 120, left: 0 }}
          defaultPrompt="More of the evening sky and the sand"
          onSubmit={() => {}}
          onCancel={() => {}}
        />
      </Panel>
    </div>
  );
}
