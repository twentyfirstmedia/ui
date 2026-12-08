import * as React from "react";
import {
  AppShell,
  Button,
  CharacterSheet,
  JobTray,
  PageHeader,
  Panel,
  PostCard,
  ReferenceBoard,
  SearchTrigger,
  registerIcons,
  useWidth,
} from "@twentyfirstmedia/ui-core";
import type {
  CharacterVersion,
  CreatorJob,
  ReferenceItem,
  RegenerateMode,
  SidebarGroup,
} from "@twentyfirstmedia/ui-core";
import { characterSheet, reel, reference, wardrobe } from "@twentyfirstmedia/ui-core/icons";
import {
  MAYA,
  MAYA_CITY,
  MAYA_SUMMER,
  light,
  outfit,
  place,
  portrait,
  sheetPanels,
} from "./_people";
import { POSTS } from "./_posts";

// icons from the library, registered here (a component's own registration may be tree-shaken)
registerIcons({ characterSheet, reel, reference, wardrobe });

const NAV: SidebarGroup[] = [
  {
    items: [
      { id: "studio", label: "Studio", icon: "sparkle", href: "/" },
      { id: "characters", label: "Characters", icon: "characterSheet", href: "/characters" },
      { id: "posts", label: "Posts", icon: "image", href: "/posts", count: 3 },
      { id: "reels", label: "Reels", icon: "reel", href: "/reels" },
      { id: "calendar", label: "Calendar", icon: "calendar", href: "/calendar" },
    ],
  },
  {
    label: "Library",
    items: [
      { id: "references", label: "References", icon: "reference", href: "/references" },
      { id: "wardrobe", label: "Wardrobe", icon: "wardrobe", href: "/wardrobe" },
      { id: "settings", label: "Settings", icon: "settings", href: "/settings" },
    ],
  },
];

const VERSIONS: CharacterVersion[] = [
  { id: "v1", panels: sheetPanels(MAYA, "v1"), meta: "Apr 2 · keep · €0.16" },
  { id: "v2", panels: sheetPanels(MAYA_SUMMER, "v2"), meta: "Apr 9 · evolve · €0.16" },
  { id: "v3", panels: sheetPanels(MAYA_CITY, "v3"), meta: "Apr 14 · keep · €0.16" },
];

const REFS: ReferenceItem[] = [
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
  { id: "r5", role: "lighting", strength: "loose", src: light("#f4d58d", "#c8955a") },
];

const JOBS: CreatorJob[] = [
  {
    id: "sheet",
    title: "Character sheet · Maya",
    subtitle: "4 views",
    status: "running",
    progress: 0.62,
    step: "Rendering the side view",
    cost: 0.48,
  },
  {
    id: "reel",
    title: "Reel · Night walk",
    status: "running",
    step: "Waiting for the video model",
    cost: 1.2,
  },
  { id: "post", title: "Post · Golden hour", status: "queued", cost: 0.04 },
];

function Studio({ jobs }: { jobs: CreatorJob[] }) {
  const [boxRef, width] = useWidth<HTMLDivElement>(undefined, 1000);
  const wide = width >= 900;
  const [versions, setVersions] = React.useState(VERSIONS);
  const [version, setVersion] = React.useState(VERSIONS.length - 1);
  const [current, setCurrent] = React.useState(1);
  const [refs, setRefs] = React.useState(REFS);
  const regenerate = (mode: RegenerateMode) => {
    const id = `v${versions.length + 1}`;
    const panels = sheetPanels(MAYA, id).map((x) => ({ ...x, src: undefined }));
    setVersions((v) => [...v, { id, panels, state: "generating", meta: `Now · ${mode}` }]);
    setVersion(versions.length);
  };
  return (
    <div ref={boxRef} className="tf-col" style={{ gap: 16 }}>
      <PageHeader
        title="Maya Lind"
        subtitle="Travel and city life · 3 versions · 13 posts planned"
        actions={[
          <Button key="post" icon="plus">
            New post
          </Button>,
        ]}
      />
      <div
        style={{
          display: "grid",
          gridTemplateColumns: wide ? "minmax(0, 1.5fr) minmax(280px, 1fr)" : "minmax(0, 1fr)",
          gap: 16,
          alignItems: "start",
        }}
      >
        <CharacterSheet
          name="Maya Lind"
          versions={versions}
          version={version}
          onVersionChange={setVersion}
          current={current}
          onMakeCurrent={setCurrent}
          onRegenerate={regenerate}
        />
        <div className="tf-col" style={{ gap: 16 }}>
          <Panel title="References" subtitle="What every picture keeps">
            <ReferenceBoard items={refs} onChange={setRefs} />
          </Panel>
          <JobTray jobs={jobs} />
        </div>
      </div>
      <Panel title="Posts" subtitle="Drafts, review and scheduled">
        <div
          className="tf-grid"
          style={
            {
              "--cols": `repeat(${wide ? 4 : 2}, minmax(0, 1fr))`,
              "--cols-sm": "repeat(2, minmax(0, 1fr))",
              gap: 12,
            } as React.CSSProperties
          }
        >
          {POSTS.map((p) => (
            <PostCard key={p.id} post={p} />
          ))}
        </div>
      </Panel>
    </div>
  );
}

/** Creator studio: a character, its references, its posts and the running jobs in one place. */
export default function Preview() {
  const [jobs, setJobs] = React.useState(JOBS);
  return (
    <AppShell
      navigation="sidebar"
      topbar
      brand="Studio"
      pathname="/"
      sidebarGroups={NAV}
      topStart={<SearchTrigger placeholder="Search characters, posts, prompts…" shortcut="⌘K" />}
      topEnd={
        <JobTray
          variant="pill"
          jobs={jobs}
          onCancel={(id) =>
            setJobs((js) => js.map((j) => (j.id === id ? { ...j, status: "cancelled" } : j)))
          }
        />
      }
      appearance
      user={{ name: "Mara Ellis", email: "mara@example.com" }}
      tabBar
      dock={false}
    >
      <Studio jobs={jobs} />
    </AppShell>
  );
}
