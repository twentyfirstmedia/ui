import { Legend, StackedBarChart } from "@twentyfirstmedia/ui-core";

export default function Preview() {
  return (
    <div className="tf-panel" style={{ gap: 16 }}>
      <Legend
        items={[
          { name: "Subscriptions", tint: "sky" },
          { name: "One-off", tint: "mint" },
          { name: "Refunds", tint: "blush" },
        ]}
      />
      <StackedBarChart
        label="Revenue by kind"
        legend={false}
        labels={["Jan", "Feb", "Mar", "Apr"]}
        series={[
          { name: "Subscriptions", tint: "sky", values: [12, 14, 17, 19] },
          { name: "One-off", tint: "mint", values: [5, 4, 6, 7] },
          { name: "Refunds", tint: "blush", values: [1, 2, 1, 2] },
        ]}
      />
    </div>
  );
}
