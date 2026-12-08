import { MentionText, ThinkingLine, TypingDots } from "@twentyfirstmedia/ui-core";

const TEXT = "@Atlas please check the quote with @Ledger before it goes out.";

export default function Preview() {
  return (
    <div className="tf-panel" style={{ gap: 16 }}>
      <ThinkingLine text="Reading 3 messages and the price list…" />
      <div className="tf-row" style={{ gap: 8, alignItems: "center" }}>
        <TypingDots />
        <span className="tf-card-desc">Lena Hart is typing</span>
      </div>
      <p style={{ margin: 0 }}>
        <MentionText
          text={TEXT}
          mentions={[
            { id: "atlas", label: "Atlas", start: 0, end: 6, tint: "sky" },
            { id: "ledger", label: "Ledger", start: 34, end: 41, tint: "butter" },
          ]}
        />
      </p>
    </div>
  );
}
