import { Button, ReelPlayer } from "@twentyfirstmedia/ui-core";
import { NIGHT_TALL, PIER_REEL, PIER_TALL } from "./_posts";

export default function Preview() {
  return (
    <div
      className="tf-grid"
      style={{
        gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
        gap: 16,
        alignItems: "start",
      }}
    >
      <ReelPlayer
        title="Sunset on the pier"
        src={PIER_REEL}
        poster={PIER_TALL}
        duration={4}
        watermark
        meta="1080 × 1920 · €0.42"
        actions={
          <Button size="sm" variant="secondary" icon="calendar">
            Schedule
          </Button>
        }
      />
      <ReelPlayer
        title="Night walk"
        state="generating"
        poster={NIGHT_TALL}
        meta="Started 40 s ago"
      />
      <ReelPlayer title="Tram 28" state="queued" meta="2 jobs ahead" />
      <ReelPlayer
        title="Surf lesson"
        state="failed"
        error="The video model timed out. Try again."
        actions={
          <Button size="sm" variant="secondary" icon="refresh">
            Retry
          </Button>
        }
      />
    </div>
  );
}
