import type { InputHTMLAttributes } from "react";

interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "onChange"> {
  onChange: (value: string) => void;
}

const Input = ({ onChange, ...props }: InputProps) => {
  return (
    <input
      {...props}
      onChange={(event) => onChange(event.target.value)}
      className="min-w-0 w-full border-0 bg-transparent text-right font-semibold text-foreground outline-none"
    />
  );
};

export default Input;