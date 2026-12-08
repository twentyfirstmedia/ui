import * as React from "react";
import { PermissionMatrix } from "@twentyfirstmedia/ui-core";

type Level = 0 | 1 | 2 | 3;
const AREAS = ["Billing", "Members", "Projects", "Settings"];

export default function Preview() {
  const [roles, setRoles] = React.useState<
    { name: string; people?: number; locked?: boolean; levels: Level[] }[]
  >([
    { name: "Owner", people: 1, locked: true, levels: [3, 3, 3, 3] },
    { name: "Admin", people: 3, levels: [2, 3, 3, 2] },
    { name: "Member", people: 14, levels: [0, 1, 2, 1] },
    { name: "Guest", people: 6, levels: [0, 0, 1, 0] },
  ]);
  return (
    <div className="tf-panel">
      <PermissionMatrix
        roles={roles}
        areas={AREAS}
        onChange={(r, a, next) =>
          setRoles((rs) =>
            rs.map((role, i) =>
              i === r
                ? { ...role, levels: role.levels.map((l, j) => (j === a ? (next as Level) : l)) }
                : role,
            ),
          )
        }
      />
    </div>
  );
}
