
import { Calculator } from "lucide-react";

import LoanDetails from "@/components/LoanDetails";
import EmiResult from "@/components/EmiResult";
import RepaymentSchedule from "@/components/RepaymentSchedule";

const EmiCalculator = () => {
  return (
    <section
      id="emi-calculator"
      className="scroll-mt-5"
      aria-labelledby="emi-heading"
    >
      {/* Page heading */}
      <div className="mb-5 flex items-center justify-between">
        <div>
          <p className="mb-2.5 text-xs font-bold tracking-widest text-muted-foreground">
            PLAN AHEAD
          </p>

          <h2
            className="text-2xl leading-tight font-semibold tracking-tight"
            id="emi-heading"
          >
            EMI calculator
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            See what your loan could cost, month by month.
          </p>
        </div>

        <span className="flex size-10 items-center justify-center rounded-xl border border-border bg-card text-primary">
          <Calculator size={20} />
        </span>
      </div>

      {/* Left and right components */}
      <div className="grid gap-5 lg:grid-cols-5">
        <LoanDetails />
        <EmiResult />
      </div>

      {/* Repayment table */}
      <RepaymentSchedule />
    </section>
  );
};

export default EmiCalculator;
