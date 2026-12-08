import { AttachmentPreview, Button } from "@twentyfirstmedia/ui-core";

export default function Preview() {
  return (
    <div style={{ position: "relative", height: 560 }}>
      <AttachmentPreview
        inline
        width="100%"
        name="Invoice RE-2026-00041.pdf"
        meta="PDF · 84 KB"
        facts={[
          ["Vendor", "Acme Hosting GmbH"],
          ["Amount", "€119.00"],
          ["Due", "Apr 30"],
        ]}
        found="An e-invoice with machine-readable data"
        actions={
          <>
            <Button size="sm">Book it</Button>
            <Button size="sm" variant="secondary">
              Download
            </Button>
          </>
        }
      />
    </div>
  );
}
