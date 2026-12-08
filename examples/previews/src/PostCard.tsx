import * as React from "react";
import { Button, IconButton, PostCard, useFormat } from "@twentyfirstmedia/ui-core";
import { POSTS } from "./_posts";

export default function Preview() {
  const [selected, setSelected] = React.useState<string[]>(["p2"]);
  const [opened, setOpened] = React.useState<string | null>(null);
  const { formatNumber } = useFormat();
  return (
    <div className="tf-col" style={{ gap: 24 }}>
      <p className="tf-card-desc" style={{ margin: 0 }}>
        Editor view: counter, checkbox and actions
      </p>
      <div
        className="tf-grid"
        style={{
          gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
          gap: 16,
          alignItems: "start",
        }}
      >
        {POSTS.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            selectable
            selected={selected.includes(post.id)}
            onSelectedChange={(on) =>
              setSelected((s) => (on ? [...s, post.id] : s.filter((x) => x !== post.id)))
            }
            onOpen={() => {}}
            actions={
              post.status === "failed" ? (
                <Button size="sm" variant="secondary" icon="refresh">
                  Retry
                </Button>
              ) : (
                <>
                  <Button size="sm" variant="secondary" icon="edit">
                    Edit
                  </Button>
                  <IconButton icon="more" label="More actions" variant="ghost" size="sm" />
                </>
              )
            }
          />
        ))}
      </div>
      <p className="tf-card-desc" style={{ margin: 0 }} aria-live="polite">
        Overview grid: the whole card opens the post, no counter
        {opened ? ` · opened ${opened}` : ""} · {formatNumber(POSTS.length)} posts
      </p>
      <div
        className="tf-grid"
        style={{
          gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
          gap: 16,
          alignItems: "start",
        }}
      >
        {POSTS.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            showCaptionCount={false}
            onOpen={() => setOpened(post.alt ?? post.id)}
          />
        ))}
      </div>
    </div>
  );
}
