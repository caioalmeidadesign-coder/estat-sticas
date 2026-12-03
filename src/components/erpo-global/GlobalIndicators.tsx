import { Globe2, Users, Truck, Layers3, type LucideIcon } from "lucide-react";
import { GLOBAL_INDICATORS, type GlobalIndicator } from "./global-data";

const ICONS: Record<GlobalIndicator["id"], LucideIcon> = {
  paises: Globe2,
  clientes: Users,
  veiculos: Truck,
  setores: Layers3,
};

/** Indicator cards echo statistics while keeping global copy independent. */
export function GlobalIndicators() {
  return (
    <dl className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6 xl:col-span-5 xl:gap-5">
      {GLOBAL_INDICATORS.map((indicator, index) => {
        const Icon = ICONS[indicator.id];
        return (
        <div
          key={indicator.id}
          className="reveal group grid grid-cols-[3rem_minmax(0,1fr)] gap-x-5 rounded-2xl border border-hairline bg-card p-6 shadow-card transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-brand/25 hover:shadow-card-hover md:flex md:flex-col md:items-center md:px-5 md:py-8 md:text-center"
          style={{ ["--reveal-delay" as string]: `${120 + index * 80}ms` }}
        >
          <dt className="contents">
            <span aria-hidden="true" className="row-span-2 flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-primary-foreground md:order-1 md:size-14">
              <Icon className="size-6 md:size-7" strokeWidth={1.75} />
            </span>
            <span className="col-start-2 row-start-2 mt-2 max-w-[26ch] text-base font-semibold leading-relaxed text-navy md:order-3 md:mt-4">{indicator.label}</span>
          </dt>
          <dd className={indicator.id === "setores" ? "col-start-2 row-start-1 font-display text-2xl font-bold leading-tight tracking-normal text-brand md:order-2 md:mt-6" : "col-start-2 row-start-1 whitespace-nowrap font-display text-[2.5rem] font-bold leading-none tracking-normal text-brand md:order-2 md:mt-6 md:text-[3rem] xl:text-[2.75rem]"}>
            {indicator.value}
          </dd>
        </div>
        );
      })}
    </dl>
  );
}
