import * as React from "react";
import { ModelCompare } from "@twentyfirstmedia/ui-core";
import { MAYA, MAYA_CITY, MAYA_SUMMER, portrait } from "./_people";

export default function Preview() {
  const [winner, setWinner] = React.useState<string | null>("b");
  const [opened, setOpened] = React.useState<string | null>(null);
  return (
    <div className="tf-col" style={{ gap: 12 }}>
      <ModelCompare
        onOpen={setOpened}
        prompt="Maya on a harbour wall at golden hour, linen shirt, soft light"
        winner={winner}
        onWinnerChange={setWinner}
        columns={4}
        results={[
          {
            id: "a",
            model: "Studio XL",
            src: portrait(MAYA_SUMMER, "three-quarter"),
            durationMs: 8400,
            cost: 0.04,
            size: "1024 × 1024",
          },
          {
            id: "b",
            model: "Portrait Pro 2",
            src: portrait(MAYA, "front"),
            before: portrait(MAYA_CITY, "front"),
            durationMs: 12100,
            cost: 0.06,
            size: "1024 × 1024",
          },
          {
            id: "c",
            model: "Fast Draft",
            src: portrait(MAYA_CITY, "three-quarter"),
            durationMs: 2300,
            cost: 0.003,
            size: "768 × 768",
          },
          { id: "d", model: "Cinema 4", state: "generating" },
        ]}
      />
      <p className="tf-card-desc" style={{ margin: 0 }} aria-live="polite">
        {opened ? `Opened ${opened} in the full-screen view` : "Click a picture to view it larger"}
      </p>
    </div>
  );
}
