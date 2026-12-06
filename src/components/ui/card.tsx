export const Card = ({ children, className }: { children: React.ReactNode; className?: string }) => {
    return (
        <div className={`rounded-2xl border border-border bg-card p-5 text-foreground ${className || ''}`}>
            {children}
        </div>
    );
};