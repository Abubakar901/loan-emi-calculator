
import { IndianRupee } from "lucide-react";

import { Card } from "@/components/ui/card";

import { useEmi } from "@/context/EmiContext";

const money = (paise: number) =>
  (paise / 100).toLocaleString("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

const RepaymentSchedule = () => {
  const { result } = useEmi();

  return (
    <Card
      className="mt-5 scroll-mt-5 rounded-2xl border border-border bg-card p-5 text-foreground sm:px-7 sm:pt-6 sm:pb-5"
    >
      {/* Header */}
      <div className="mb-5 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="mb-2.5 text-xs font-bold tracking-widest text-muted-foreground">
            THE FULL BREAKDOWN
          </p>

          <h3 className="text-lg font-semibold tracking-tight">
            Repayment schedule
          </h3>

          <p className="mt-1 text-sm text-muted-foreground">
            Follow your balance all the way to zero.
          </p>
        </div>

        <span className="flex items-center gap-2 rounded-full bg-muted px-3 py-2 text-xs font-bold whitespace-nowrap text-primary">
          <IndianRupee size={14} />
          {result
            ? `${result.rows.length} monthly payments`
            : "Enter loan details"}
        </span>
      </div>

      {/* Table */}
      {result ? (
        <>
          <div
            className="max-h-72 overflow-auto rounded-xl border border-border focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-accent"
            tabIndex={0}
            role="region"
            aria-label="Monthly repayment schedule"
          >
            <table className="w-full min-w-2xl border-collapse text-sm tabular-nums">
              <thead>
                <tr>
                  {[
                    "Month",
                    "Payment",
                    "Principal",
                    "Interest",
                    "Remaining balance",
                  ].map((heading, index) => (
                    <th
                      key={heading}
                      scope="col"
                      className={`sticky top-0 border-b border-border bg-muted px-4 py-3 text-xs font-bold whitespace-nowrap text-primary ${
                        index === 0 ? "text-left" : "text-right"
                      }`}
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {result.rows.map((row: any) => (
                  <tr
                    key={row.month}
                    className="last:[&>*]:border-b-0"
                  >
                    <th
                      scope="row"
                      className="border-b border-border px-4 py-3 text-left font-semibold text-muted-foreground"
                    >
                      {String(row.month).padStart(2, "0")}
                    </th>

                    <td className="border-b border-border px-4 py-3 text-right whitespace-nowrap">
                      {money(row.payment)}
                    </td>

                    <td className="border-b border-border px-4 py-3 text-right whitespace-nowrap">
                      {money(row.principal)}
                    </td>

                    <td className="border-b border-border px-4 py-3 text-right whitespace-nowrap">
                      {money(row.interest)}
                    </td>

                    <td className="border-b border-border px-4 py-3 text-right font-bold whitespace-nowrap">
                      {money(row.balance)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
            Estimated on a reducing balance with monthly interest.
            The final payment may differ slightly due to rounding.
          </p>
        </>
      ) : (
        <p className="mt-3 text-sm text-muted-foreground">
          Your repayment schedule will appear when all three values are valid.
        </p>
      )}
    </Card>
  );
};

export default RepaymentSchedule;
