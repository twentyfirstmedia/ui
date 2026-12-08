import * as React from "react";
import { PromptField } from "@twentyfirstmedia/ui-core";

export default function Preview() {
  const [prompt, setPrompt] = React.useState(
    "{name} on a harbour wall at golden hour, linen shirt, soft side light, 35mm photo",
  );
  const [avoid, setAvoid] = React.useState(["sunglasses", "text", "extra fingers"]);
  return (
    <div className="tf-col" style={{ gap: 24, maxWidth: 640 }}>
      <PromptField
        value={prompt}
        onChange={setPrompt}
        max={400}
        avoid={avoid}
        onAvoidChange={setAvoid}
        variables={[
          { name: "name", label: "the person's name" },
          { name: "outfit", label: "the outfit of the day" },
          { name: "location", label: "the location" },
        ]}
        library={[
          {
            id: "l1",
            title: "Golden hour",
            text: "warm golden hour light from the side, long soft shadows",
          },
          { id: "l2", title: "Studio portrait", text: "plain studio backdrop, soft box light" },
          { id: "l3", title: "Film look", text: "35mm film grain, muted colours" },
        ]}
      />
      <PromptField
        label="Prompt from a template"
        hint="A template replaces the whole prompt; Ctrl/⌘+Z brings the old one back."
        defaultValue="My own prompt that a template will replace"
        libraryMode="replace"
        library={[
          {
            id: "t1",
            title: "Morning coffee",
            text: "{name} at a café window, morning light, cup in hand, candid",
          },
          {
            id: "t2",
            title: "City walk",
            text: "{name} walking through old town streets, overcast, street photo",
          },
        ]}
      />
      <PromptField
        label="Caption idea"
        placeholder="What should the post say?"
        rows={3}
        max={120}
        defaultValue="A very long caption idea that goes on and on about the morning light, the harbour, the coffee and everything else that happened today on the way to the studio"
        verbatim={false}
      />
    </div>
  );
}
