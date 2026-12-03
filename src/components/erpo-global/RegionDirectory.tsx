import { GLOBAL_CONTENT } from "./global-data";
import { MAP_LOCATIONS } from "./map/world-map-data";

const REGIONS = ["Américas", "Europa", "Ásia"] as const;

/** Geographic index: a readable alternative to shrinking labels onto the mobile map. */
export function RegionDirectory() {
  return (
    <aside
      aria-label={GLOBAL_CONTENT.directoryLabel}
      className="reveal border-t border-hairline pt-7 xl:col-span-4 xl:border-l xl:border-t-0 xl:pl-8 xl:pt-1"
      style={{ ["--reveal-delay" as string]: "280ms" }}
    >
      <h3 className="eyebrow text-muted-foreground">{GLOBAL_CONTENT.directoryLabel}</h3>
      <div className="mt-7 grid gap-7 sm:grid-cols-3 xl:grid-cols-1 xl:gap-6">
        {REGIONS.map((region) => (
          <div key={region}>
            <p className="caption font-medium uppercase tracking-[0.14em] text-brand">{region}</p>
            <ul className="mt-3 space-y-2.5">
              {MAP_LOCATIONS.filter((location) => location.region === region).map((location) => (
                <li key={location.id} className="flex items-center gap-3 text-base text-navy">
                  <span
                    aria-hidden="true"
                    className={location.id === "brazil" ? "size-2 rounded-full bg-global-green" : "size-2 rounded-full bg-brand"}
                  />
                  {location.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </aside>
  );
}
