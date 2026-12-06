import EmiResult from "@/components/EmiResult";
import LoanDetails from "@/components/LoanDetails";
import RepaymentSchedule from "../RepaymentSchedule";

const EMiCalculator = () => {
  return (
    <main
      aria-labelledby="emi-heading"
      className="grid gap-6 mx-auto max-w-7xl px-5 py-11 sm:px-7 sm:pt-16 sm:pb-14 "
    >
      <section className="flex flex-col gap-2" aria-labelledby="emi-heading">
        <h4 className="text-xs font-bold tracking-widest text-muted-foreground uppercase">
          Plan Ahead
        </h4>
        <h1
          id="emi-heading"
          className="text-2xl leading-tight font-semibold tracking-tight"
        >
          EMI Calculator
        </h1>
        <p className="text-sm text-muted-foreground font-medium">
          See what your loan could cost, month by month.
        </p>
      </section>

      <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <LoanDetails />
        <EmiResult />
      </section>

      <RepaymentSchedule />
    </main>
  );
};

export default EMiCalculator;
