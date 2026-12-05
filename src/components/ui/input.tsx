
import clsx from "clsx";

interface InputProps {
  id: string;
  label?: string;
  value: string | number;
  onChange: (value: string) => void;
  min?: number;
  max?: number;
  step?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

export const Input = ({
  id,
  label,
  value,
  onChange,
  min,
  max,
  step,
  prefix,
  suffix,
  className,
}: InputProps) => {
  return (
    <div className="flex flex-col gap-2">
      {label && (
        <label
          htmlFor={id}
          className="text-sm font-medium text-heading"
        >
          {label}
        </label>
      )}

      <div
        className={clsx(
          "flex items-center gap-2 rounded-input border border-border bg-surface px-3 py-2 transition-colors focus-within:border-primary",
          className,
        )}
      >
        {prefix && (
          <span className="text-body">{prefix}</span>
        )}

        <input
          id={id}
          type="number"
          value={value}
          min={min}
          max={max}
          step={step}
          onChange={(event) => onChange(event.target.value)}
          className="w-full min-w-0 bg-transparent text-heading outline-none"
        />

        {suffix && (
          <span className="text-sm text-muted">{suffix}</span>
        )}
      </div>
    </div>
  );
};
