import { PostPreview } from "@twentyfirstmedia/ui-core";
import { ACCOUNT, BEACH, CITY, PARK, POSTS, STUDIO } from "./_posts";

const PROFILE = [
  POSTS[1]!,
  { id: "g1", media: BEACH },
  { id: "g2", media: CITY, format: "reel" as const },
  { id: "g3", media: PARK },
  { id: "g4", media: STUDIO },
  { id: "g5", media: BEACH },
  { id: "g6", media: CITY },
  { id: "g7", media: PARK },
];

export default function Preview() {
  return (
    <div
      className="tf-grid"
      style={{
        gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
        gap: 24,
        alignItems: "start",
      }}
    >
      <PostPreview post={POSTS[0]!} account={ACCOUNT} posts={PROFILE} />
      <PostPreview post={POSTS[2]!} account={ACCOUNT} posts={PROFILE} />
      <PostPreview post={POSTS[0]!} account={ACCOUNT} posts={PROFILE} defaultView="grid" />
    </div>
  );
}
