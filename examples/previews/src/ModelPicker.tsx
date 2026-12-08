import * as React from "react";
import { ModelPicker } from "@twentyfirstmedia/ui-core";

const MODELS = [
  { id: "deep", label: "Deep", hint: "Best answers, slower" },
  { id: "balanced", label: "Balanced", hint: "Good for most work" },
  { id: "fast", label: "Fast", hint: "Quick drafts and lookups" },
];

export default function Preview() {
  const [model, setModel] = React.useState("balanced");
  return (
    <div className="tf-panel" style={{ gap: 12, minHeight: 280 }}>
      <p className="tf-card-desc" style={{ margin: 0 }}>
        The model the next answer uses
      </p>
      <div>
        <ModelPicker models={MODELS} value={model} onChange={setModel} />
      </div>
    </div>
  );
}
