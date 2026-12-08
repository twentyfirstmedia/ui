import { BudgetStop } from "@twentyfirstmedia/ui-core";

export default function Preview() {
  return (
    <div className="tf-panel">
      <BudgetStop
        spent={248.6}
        budget={250}
        text="Atlas paused its runs: this month's budget is used up."
        onRaise={() => {}}
      />
    </div>
  );
}
