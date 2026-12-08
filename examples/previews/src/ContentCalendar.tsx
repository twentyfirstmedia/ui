import * as React from "react";
import { ContentCalendar, Panel } from "@twentyfirstmedia/ui-core";
import type { ContentEntry } from "@twentyfirstmedia/ui-core";
import { PLAN, STUDIO } from "./_posts";

export default function Preview() {
  const [entries, setEntries] = React.useState<ContentEntry[]>(PLAN);
  const [selected, setSelected] = React.useState<string | null>("c6");
  return (
    <Panel title="Content plan" subtitle="Drag a post to another day to reschedule it">
      <ContentCalendar
        entries={entries}
        defaultMonth={new Date(2026, 3, 1)}
        now={new Date(2026, 3, 10, 12)}
        weekStartsOn={1}
        selected={selected}
        onSelect={setSelected}
        onMove={(id, date) =>
          setEntries((list) => list.map((e) => (e.id === id ? { ...e, date } : e)))
        }
        onCreate={(date) => {
          const id = `n${entries.length + 1}`;
          setEntries((list) => [
            ...list,
            {
              id,
              date: new Date(date.setHours(10)),
              media: STUDIO,
              title: "New post",
              status: "draft",
            },
          ]);
          setSelected(id);
        }}
      />
    </Panel>
  );
}
