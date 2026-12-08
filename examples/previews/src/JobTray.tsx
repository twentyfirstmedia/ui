import * as React from "react";
import { JobTray, Panel } from "@twentyfirstmedia/ui-core";
import type { CreatorJob } from "@twentyfirstmedia/ui-core";
import { PORTRAIT } from "./_edit-art";

const JOBS: CreatorJob[] = [
  {
    id: "sheet",
    title: "Character sheet · Mara",
    subtitle: "4 views",
    status: "running",
    progress: 0.62,
    step: "Rendering the side view",
    cost: 0.48,
  },
  {
    id: "reel",
    title: "Reel · Morning run",
    status: "running",
    step: "Waiting for the video model",
    cost: 1.2,
  },
  { id: "post", title: "Post · Lake house", status: "queued", cost: 0.04 },
  {
    id: "edit",
    title: "Inpaint · Red scarf",
    status: "done",
    thumbnail: PORTRAIT,
    href: "#result",
    cost: 0.06,
  },
  {
    id: "dial",
    title: "Overlay · Watch dial",
    status: "failed",
    error: "The model timed out after 120 s.",
    cost: 0.03,
  },
];

export default function Preview() {
  const [jobs, setJobs] = React.useState(JOBS);
  const update = (id: string, patch: Partial<CreatorJob>) =>
    setJobs((js) => js.map((j) => (j.id === id ? { ...j, ...patch } : j)));
  const handlers = {
    onCancel: (id: string) => update(id, { status: "cancelled" }),
    onRetry: (id: string) => update(id, { status: "queued", error: undefined }),
    onClearFinished: () =>
      setJobs((js) => js.filter((j) => j.status === "queued" || j.status === "running")),
  };
  return (
    <div className="tf-col" style={{ gap: 16 }}>
      <div className="tf-panel" style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
        <span className="tf-card-desc" style={{ flex: 1 }}>
          In the top bar
        </span>
        <JobTray variant="pill" jobs={jobs} {...handlers} />
      </div>
      <Panel title="Panel" subtitle="Collapsible, for a side column or floating over the page">
        <JobTray jobs={jobs} {...handlers} />
      </Panel>
    </div>
  );
}
