
import clsx from "clsx";

interface SliderProps {
  id: string;
  label?: string;
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step?: number;
  className?: string;
}

export const Slider = ({
  id,
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  className,
}: SliderProps) => {
  return (
    <div className="flex flex-col gap-3">
      {label && (
        <label
          htmlFor={id}
          className="text-sm font-medium text-heading"
        >
          {label}
        </label>
      )}

      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className={clsx(
          "h-2 w-full cursor-pointer appearance-none rounded-full bg-surface-secondary accent-primary",
          className,
        )}
      />

      <div className="flex justify-between text-xs text-muted">
        <span>{min.toLocaleString("en-IN")}</span>
        <span>{max.toLocaleString("en-IN")}</span>
      </div>
    </div>
  );
};
