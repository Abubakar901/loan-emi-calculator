import { useEmi } from "@/context/EmiContext";
import { Card } from "@/components/ui/card";
import LoanInput from "./LoanInput";

const LoanDetails = () => {
  const {
    principal,
    setPrincipal,
    interest,
    setInterest,
    duration,
    setDuration,
    valid,
  } = useEmi();

  return (
    <Card className="flex h-full flex-col gap-4 md:col-span-2">
      {/* Header */}
      <div className="flex flex-col items-start gap-2 sm:flex-row sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold tracking-tight">
            Your loan details
          </h3>

          <p className="mt-1 text-sm text-muted-foreground">
            Adjust the values to explore your options.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-full bg-muted px-3 py-2">
          <span className="size-1.5 rounded-full bg-brand" />

          <p className="text-xs font-bold whitespace-nowrap text-primary">
            LIVE ESTIMATE
          </p>
        </div>
      </div>

      {/* Principal amount */}
      <LoanInput
        id="loan-principal"
        label="Principal amount"
        value={principal}
        onChange={setPrincipal}
        min={1000}
        max={100000000}
        step={1000}
        prefix="₹"
        low="₹1,000"
        high="₹10 Cr"
      />

      {/* Interest rate */}
      <LoanInput
        id="loan-rate"
        label="Interest rate (annual)"
        value={interest}
        onChange={setInterest}
        min={0}
        max={50}
        step={0.1}
        suffix="%"
        low="0%"
        high="50%"
      />

      {/* Loan duration */}
      <LoanInput
        id="loan-duration"
        label="Loan duration (months)"
        value={duration}
        onChange={setDuration}
        min={1}
        max={360}
        step={1}
        suffix="mo"
        low="1 month"
        high="360 months"
      />

      {!valid && (
        <p className="mt-1 text-sm text-destructive" role="alert">
          Enter a principal from ₹1,000 to ₹10 crore, an annual rate from 0
          to 50%, and a whole number of months from 1 to 360.
        </p>
      )}
    </Card>
  );
};

export default LoanDetails;