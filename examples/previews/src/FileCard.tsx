import * as React from "react";
import { FileCard, FileThumb } from "@twentyfirstmedia/ui-core";

export default function Preview() {
  return (
    <div className="tf-panel" style={{ gap: 16 }}>
      <div
        className="tf-grid"
        style={{ "--cols": "repeat(3, minmax(0, 1fr))", gap: 12 } as React.CSSProperties}
      >
        <FileCard name="Q2 board deck.pdf" kind="pdf" size="2.4 MB" meta="Edited today" />
        <FileCard name="Hiring plan" kind="doc" size="48 KB" meta="Edited Mon" shared />
        <FileCard name="Budget 2026" kind="sheet" size="120 KB" meta="Edited Apr 2" />
      </div>
      <div className="tf-row" style={{ gap: 12 }}>
        <FileThumb kind="img" title="Hero photo" />
        <FileThumb
          kind="zip"
          title="Brand assets"
          entries={["logo.svg", "fonts/", "colours.json"]}
        />
        <FileThumb kind="fig" title="Onboarding flow" big />
      </div>
    </div>
  );
}
