
import clsx from "clsx";

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export const Card = ({ children, className }: CardProps) => {
  return (
    <div
      className={clsx(
        "bg-surface border border-border shadow-card rounded-card p-4 md:p-6 transition duration-700 ease-out starting:-translate-y-8 starting:opacity-0 motion-reduce:transition-none",
        className,
      )}
    >
      {children}
    </div>
  );
};
