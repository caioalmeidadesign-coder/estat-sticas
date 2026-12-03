import { GLOBAL_CONTENT } from "./global-data";
import { MAP_LOCATIONS } from "./map/world-map-data";

const REGIONS = ["Américas", "Europa", "Ásia"] as const;

/** Geographic index: a readable alternative to shrinking labels onto the mobile map. */
export function RegionDirectory() {
  return (
    <aside
      aria-label={GLOBAL_CONTENT.directoryLabel}
      className="reveal mt-10 border-t border-hairline pt-7 md:mt-14"
      style={{ ["--reveal-delay" as string]: "280ms" }}
    >
      <h3 className="text-center font-display text-lg font-semibold text-navy">{GLOBAL_CONTENT.directoryLabel}</h3>
      <div className="mt-6 grid gap-7 sm:grid-cols-3 md:gap-10">
        {REGIONS.map((region) => (
          <div key={region}>
            <p className="text-sm font-semibold tracking-normal text-brand">{region}</p>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2.5">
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
