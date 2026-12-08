import * as React from "react";
import {
  Badge,
  Button,
  ContentCalendar,
  Drawer,
  KeyValue,
  PageHeader,
  Panel,
  PostPreview,
  Segmented,
  useFormat,
} from "@twentyfirstmedia/ui-core";
import type { ContentEntry, CreatorPost } from "@twentyfirstmedia/ui-core";
import { ACCOUNT, PLAN, POSTS, STUDIO } from "./_posts";

const CAPTIONS: Record<string, string> = {
  c6: "Golden hour on the pier. Lisbon never gets old, and neither does this light. Which city should I visit next?",
  c7: "Night walk through Alfama",
  c9: "Swipe for the sunset",
};

/** The post behind a calendar entry (in an app: from your data). */
function postOf(e: ContentEntry): CreatorPost {
  return {
    id: e.id,
    format: e.format ?? "feed",
    status: e.status,
    media: e.media,
    alt: e.title,
    caption: CAPTIONS[e.id] ?? e.title,
    scheduledAt: e.date,
    channel: { label: "Social", icon: "camera" },
  };
}

/** Content planner: the month with a picture per post, the post as it will look in a drawer. */
export default function Preview() {
  const { formatDate } = useFormat();
  const [entries, setEntries] = React.useState<ContentEntry[]>(PLAN);
  const [open, setOpen] = React.useState<string | null>("c6");
  const [filter, setFilter] = React.useState("all");
  const shown = entries.filter((e) => filter === "all" || e.status === filter);
  const entry = entries.find((e) => e.id === open);
  const post = entry ? postOf(entry) : undefined;
  return (
    <div style={{ position: "relative", minHeight: 960 }}>
      <div className="tf-col" style={{ gap: 16 }}>
        <PageHeader
          title="Content plan"
          subtitle="April · 13 posts, 3 waiting for review"
          actions={[
            <Button key="new" icon="plus">
              New post
            </Button>,
          ]}
        />
        <Segmented
          label="Show"
          value={filter}
          onChange={setFilter}
          options={[
            { value: "all", label: "All" },
            { value: "review", label: "Review" },
            { value: "scheduled", label: "Scheduled" },
            { value: "draft", label: "Drafts" },
          ]}
        />
        <Panel>
          <ContentCalendar
            entries={shown}
            defaultMonth={new Date(2026, 3, 1)}
            now={new Date(2026, 3, 10, 12)}
            weekStartsOn={1}
            selected={open}
            onSelect={setOpen}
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
              setOpen(id);
            }}
          />
        </Panel>
      </div>
      {entry && post && (
        <Drawer
          inline
          width="min(420px, 100%)"
          title={entry.title ?? "Post"}
          subtitle={formatDate(entry.date, {
            weekday: "long",
            day: "numeric",
            month: "long",
            hour: "numeric",
            minute: "2-digit",
          })}
          onClose={() => setOpen(null)}
        >
          <div className="tf-col" style={{ gap: 16, alignItems: "center" }}>
            <PostPreview post={post} account={ACCOUNT} posts={POSTS} />
            <div className="tf-col" style={{ gap: 12, alignSelf: "stretch" }}>
              <KeyValue
                items={[
                  [
                    "Status",
                    <Badge key="s" tone={post.status === "failed" ? "danger" : "neutral"}>
                      {post.status}
                    </Badge>,
                  ],
                  ["Format", post.format ?? "feed"],
                  ["Channel", "Social"],
                ]}
              />
              <div className="tf-row" style={{ gap: 8 }}>
                <Button size="sm">Approve</Button>
                <Button size="sm" variant="secondary">
                  Edit caption
                </Button>
              </div>
            </div>
          </div>
        </Drawer>
      )}
    </div>
  );
}
