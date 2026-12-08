import * as React from "react";
import { Button, IconButton, PostCard } from "@twentyfirstmedia/ui-core";
import { POSTS } from "./_posts";

export default function Preview() {
  const [selected, setSelected] = React.useState<string[]>(["p2"]);
  return (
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
  );
}
