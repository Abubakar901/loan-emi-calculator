import { createContext, useContext, useMemo, useState } from "react";

const EmiContext = createContext<any>(null);

type ScheduleRow = { month: number; payment: number; principal: number; interest: number; balance: number };

const repaymentSchedule = (principal: number, annualRate: number, months: number) => {
  const principalPaise = Math.round(principal * 100);
  const rate = annualRate / 1200;
  const emi = Math.round(rate === 0 ? principalPaise / months : principalPaise * rate / -Math.expm1(-months * Math.log1p(rate)));
  let balance = principalPaise;
  const rows: ScheduleRow[] = [];
  for (let month = 1; month <= months && balance > 0; month++) {
    const interest = Math.round(balance * rate);
    const payment = month === months ? balance + interest : Math.min(emi, balance + interest);
    const principalPaid = payment - interest;
    balance -= principalPaid;
    rows.push({ month, payment, principal: principalPaid, interest, balance });
  }
  const totalInterest = rows.reduce((sum, row) => sum + row.interest, 0);
  return { emi, rows, totalInterest, totalPayment: principalPaise + totalInterest };
}

export const EmiProvider = ({ children }: { children: React.ReactNode }) => {
  const [principal, setPrincipal] = useState<string>("500000");
  const [interest, setInterest] = useState<string>("8.5");
  const [duration, setDuration] = useState<string>("60");

  const p = Number(principal);
  const r = Number(interest);
  const n = Number(duration);

  const valid =
    principal !== "" &&
    interest !== "" &&
    duration !== "" &&
    Number.isFinite(p) &&
    p >= 1000 &&
    p <= 100000000 &&
    Number.isFinite(r) &&
    r >= 0 &&
    r <= 50 &&
    Number.isInteger(n) &&
    n >= 1 &&
    n <= 360;

    const result = valid ? repaymentSchedule(p, r, n) : null;

  const contextValue = useMemo(
    () => ({
      principal,
      setPrincipal,
      interest,
      setInterest,
      duration,
      setDuration,
      valid,  
      result,
    }),
    [principal, interest, duration],
  );

  return (
    <EmiContext.Provider
      value={contextValue}
    >
      {children}
    </EmiContext.Provider>
  );
};

export function useEmi() {
  const context = useContext(EmiContext);

  if (!context) {
    throw new Error("useEmi must be used inside EmiProvider");
  }

  return context;
}