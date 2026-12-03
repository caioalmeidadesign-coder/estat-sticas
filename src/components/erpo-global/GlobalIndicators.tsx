import { GLOBAL_INDICATORS } from "./global-data";

/** A continuous editorial ledger rather than a row of dashboard cards. */
export function GlobalIndicators() {
  return (
    <dl className="reveal mt-12 grid grid-cols-2 border-y border-hairline md:mt-16 md:grid-cols-4" style={{ ["--reveal-delay" as string]: "240ms" }}>
      {GLOBAL_INDICATORS.map((indicator, index) => (
        <div
          key={indicator.id}
          className={`flex flex-col px-4 py-7 first:pl-0 md:px-7 md:py-8 md:first:pl-0 ${index % 2 === 1 ? "border-l" : ""} ${index > 1 ? "border-t md:border-t-0" : ""} ${index > 0 ? "md:border-l" : ""} border-hairline`}
        >
          <dt className="order-2 mt-3 max-w-[28ch] text-sm leading-relaxed text-muted-foreground">{indicator.label}</dt>
          <dd className={indicator.id === "setores" ? "order-1 font-display text-xl font-bold tracking-[-0.025em] text-navy md:text-2xl" : "order-1 stat-number whitespace-nowrap text-[1.75rem] text-brand md:text-[2.5rem]"}>
            {indicator.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
