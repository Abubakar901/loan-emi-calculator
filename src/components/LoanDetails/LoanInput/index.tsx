import Input from "@/components/ui/input";
import Slider from "@/components/ui/slider";

interface LoanInputProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  min: number;
  max: number;
  step: number;
  prefix?: string;
  suffix?: string;
  low: string;
  high: string;
}

const LoanInput = ({
  id,
  label,
  value,
  onChange,
  min,
  max,
  step,
  prefix,
  suffix,
  low,
  high,
}: LoanInputProps) => {
  const numericValue = Number(value);

  const sliderValue =
    value !== "" && Number.isFinite(numericValue)
      ? Math.max(min, Math.min(max, numericValue))
      : min;

  return (
    <div>
      {/* Label and number input */}
      <div className="flex items-center justify-between gap-3">
        <label className="text-sm font-semibold" htmlFor={id}>
          {label}
        </label>

        <div className="flex w-36 max-w-1/2 items-center gap-1 rounded-lg border border-border bg-background px-3 py-2 font-bold text-primary focus-within:outline-2 focus-within:outline-accent">
          {prefix && (
            <span aria-hidden="true">{prefix}</span>
          )}

          <Input
            id={id}
            type="number"
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={onChange}
            aria-describedby={`${id}-range`}
          />

          {suffix && (
            <span aria-hidden="true">{suffix}</span>
          )}
        </div>
      </div>

      {/* Slider */}
      <Slider
        id={`${id}-slider`}
        label={label}
        value={sliderValue}
        onChange={(value) => onChange(String(value))}
        min={min}
        max={max}
        step={step}
      />

      {/* Range labels */}
      <div
        className="flex justify-between text-xs text-muted-foreground"
        id={`${id}-range`}
      >
        <span>{low}</span>
        <span>{high}</span>
      </div>
    </div>
  );
};

export default LoanInput;