
import { CalendarDays } from "lucide-react";

import { Card } from "@/components/ui/card";

import { useEmi } from "@/context/EmiContext";

const money = (paise: number) =>
  (paise / 100).toLocaleString("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

const EmiResult = () => {
  const { principal, result } = useEmi();

  const principalPaise = Math.round(Number(principal) * 100);

  const principalShare = result
    ? Math.round((principalPaise / result.totalPayment) * 100)
    : 0;

  const interestShare = result ? 100 - principalShare : 0;

  return (
    <Card className="rounded-2xl bg-primary p-5 text-card sm:px-7 sm:py-6 lg:col-span-2">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 text-xs font-bold tracking-wider">
        <span className="flex items-center gap-2">
          <CalendarDays size={17} />
          YOUR MONTHLY EMI
        </span>

        <span className="rounded-lg border border-card/30 px-2 py-1">
          INR
        </span>
      </div>

      {/* EMI amount */}
      <div className="mt-8 text-4xl leading-tight font-semibold tracking-tight break-all lg:text-4xl">
        {result ? money(result.emi) : "—"}
      </div>

      <p className="mt-2 mb-7 text-sm text-card/75">
        Estimated monthly payment
      </p>

      {/* Breakdown */}
      <div className="flex flex-col gap-3.5 text-sm">
        <div className="flex items-center justify-between gap-3">
          <span className="text-card/75">Principal amount</span>
          <strong className="text-right">
            {result ? money(principalPaise) : "—"}
          </strong>
        </div>

        <div className="flex items-center justify-between gap-3">
          <span className="text-card/75">Total interest</span>
          <strong className="text-right">
            {result ? money(result.totalInterest) : "—"}
          </strong>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-card/20 pt-4">
          <span className="text-card/75">Total payment</span>
          <strong className="text-right">
            {result ? money(result.totalPayment) : "—"}
          </strong>
        </div>
      </div>

      {/* Principal vs interest */}
      <div className="mt-6 h-2 overflow-hidden rounded-full bg-card/30">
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
    </Card>
  );
};

export default EmiResult;
