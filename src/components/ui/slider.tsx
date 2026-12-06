interface SliderProps {
  id: string;
  label: string;
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step: number;
}

const Slider = ({
  id,
  label,
  value,
  onChange,
  min,
  max,
  step,
}: SliderProps) => {
  return (
    <input
      id={id}
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(event) => onChange(Number(event.target.value))}
      aria-label={`${label} slider`}
      className="mt-4 mb-2 block h-1 w-full cursor-pointer accent-primary focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-accent"
    />
  );
};

export default Slider;