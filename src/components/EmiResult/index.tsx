import { CalendarDays } from "lucide-react";
import { Card } from "@/components/ui/card";
import { useEmi } from "@/context/EmiContext";

const money = (paise: number) =>
  (paise / 100).toLocaleString("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
  });

const EmiResult = () => {
  const { principal, result } = useEmi();

  const p = Number(principal);

  const principalShare = result
    ? (Math.round(p * 100) / result.totalPayment) * 100
    : 0;

  return (
   <Card className="flex h-full flex-col rounded-2xl bg-primary p-5 text-card sm:px-7 sm:py-6 md:col-span-1">
      <div className="flex items-center justify-between gap-3 text-xs font-bold tracking-wider">
        <span className="flex items-center gap-2 text-card">
          <CalendarDays size={17} />
          YOUR MONTHLY EMI
        </span>

        <span className="rounded-lg border border-card/30 px-2 py-1 text-card">
          INR
        </span>
      </div>

      <div
        className="mt-8 break-all text-4xl leading-tight font-semibold tracking-tight text-card"
        data-testid="monthly-emi"
      >
        {result ? money(result.emi) : "—"}
      </div>

      <p className="mb-8 mt-2 text-sm text-card/75">
        Estimated monthly payment
      </p>

      <div className="flex flex-col gap-3.5 text-sm">
        <div className="flex items-center justify-between gap-3">
          <span className="text-card/75">Principal amount</span>
          <strong className="text-right text-card">
            {result ? money(Math.round(p * 100)) : "—"}
          </strong>
        </div>

        <div className="flex items-center justify-between gap-3">
          <span className="text-card/75">Total interest</span>
          <strong className="text-right text-card">
            {result ? money(result.totalInterest) : "—"}
          </strong>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-card/20 pt-4">
          <span className="text-card/75">Total payment</span>
          <strong className="text-right text-card">
            {result ? money(result.totalPayment) : "—"}
          </strong>
        </div>
      </div>

      <div className="mt-auto pt-6">
        <div
          className="h-2 overflow-hidden rounded-full bg-card/30"
          aria-label={
            result
              ? `Principal makes up ${principalShare.toFixed(1)}% of total payment`
              : undefined
          }
        >
          <span
            className="block h-full rounded-full bg-accent"
            style={{ width: `${principalShare}%` }}
          />
        </div>

        <div className="mt-2.5 flex gap-5 text-xs text-card/75">
          <span className="flex items-center gap-1.5">
            <i className="size-2 rounded-full bg-accent" />

            Principal
          </span>

          <span className="flex items-center gap-1.5">
            <i className="size-2 rounded-full bg-card/40" />
            Interest
          </span>
        </div>
      </div>
    </Card>
  );
};

export default EmiResult;