
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";

import { useEmi } from "@/context/EmiContext";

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

  const principalValue = Number(principal);
  const interestValue = Number(interest);
  const durationValue = Number(duration);

  const clamp = (value: number, min: number, max: number) =>
    Number.isFinite(value)
      ? Math.min(max, Math.max(min, value))
      : min;

  return (
    <Card className="rounded-2xl border border-border bg-card p-5 text-foreground sm:px-7 sm:py-6 lg:col-span-3">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold tracking-tight">
            Your loan details
          </h3>

          <p className="mt-1 text-sm text-muted-foreground">
            Adjust the values to explore your options.
          </p>
        </div>

        <span className="flex items-center gap-2 rounded-full bg-muted px-3 py-2 text-xs font-bold whitespace-nowrap text-primary">
          <span className="size-1.5 rounded-full bg-brand" />
          LIVE ESTIMATE
        </span>
      </div>

      {/* Principal amount */}
      <div className="mt-7 flex flex-col gap-6">
        <div className="flex flex-col gap-3">
          <Input
            id="loan-principal"
            label="Principal amount"
            value={principal}
            onChange={setPrincipal}
            min={1000}
            max={100000000}
            step={1000}
            prefix="₹"
          />

          <Slider
            id="loan-principal-slider"
            value={clamp(principalValue, 1000, 100000000)}
            onChange={(value) => setPrincipal(String(value))}
            min={1000}
            max={100000000}
            step={1000}
          />
        </div>

        {/* Interest rate */}
        <div className="flex flex-col gap-3">
          <Input
            id="loan-interest"
            label="Interest rate (annual)"
            value={interest}
            onChange={setInterest}
            min={0}
            max={50}
            step={0.1}
            suffix="%"
          />

          <Slider
            id="loan-interest-slider"
            value={clamp(interestValue, 0, 50)}
            onChange={(value) => setInterest(String(value))}
            min={0}
            max={50}
            step={0.1}
          />
        </div>

        {/* Loan duration */}
        <div className="flex flex-col gap-3">
          <Input
            id="loan-duration"
            label="Loan duration (months)"
            value={duration}
            onChange={setDuration}
            min={1}
            max={360}
            step={1}
            suffix="mo"
          />

          <Slider
            id="loan-duration-slider"
            value={clamp(durationValue, 1, 360)}
            onChange={(value) => setDuration(String(value))}
            min={1}
            max={360}
            step={1}
          />
        </div>
      </div>

      {!valid && (
        <p className="mt-5 text-sm text-destructive" role="alert">
          Please enter valid loan details.
        </p>
      )}
    </Card>
  );
};

export default LoanDetails;
