import * as React from "react";
import { CharacterSheet } from "@twentyfirstmedia/ui-core";
import type { CharacterVersion, RegenerateMode } from "@twentyfirstmedia/ui-core";
import { MAYA, MAYA_CITY, MAYA_SUMMER, sheetPanels } from "./_people";

const START: CharacterVersion[] = [
  { id: "v1", panels: sheetPanels(MAYA, "v1"), meta: "Apr 2 · keep · €0.16" },
  { id: "v2", panels: sheetPanels(MAYA_SUMMER, "v2"), meta: "Apr 9 · evolve · €0.16" },
  { id: "v3", panels: sheetPanels(MAYA_CITY, "v3"), meta: "Apr 14 · keep · €0.16" },
];

export default function Preview() {
  const [versions, setVersions] = React.useState(START);
  const [version, setVersion] = React.useState(START.length - 1);
  const [current, setCurrent] = React.useState(1);
  const regenerate = (mode: RegenerateMode) => {
    const id = `v${versions.length + 1}`;
    const panels = sheetPanels(MAYA, id).map((x) => ({ ...x, src: undefined }));
    setVersions((v) => [...v, { id, panels, state: "generating", meta: `Now · ${mode}` }]);
    setVersion(versions.length);
  };
  return (
    <div className="tf-col" style={{ gap: 16 }}>
      <CharacterSheet
        name="Maya Lind"
        versions={versions}
        version={version}
        onVersionChange={setVersion}
        current={current}
        onMakeCurrent={setCurrent}
        onRegenerate={regenerate}
      />
      <CharacterSheet
        name="Maya Lind"
        versions={START}
        defaultCompare={[0, 2]}
        current={1}
        ratio={1}
      />
    </div>
  );
}
