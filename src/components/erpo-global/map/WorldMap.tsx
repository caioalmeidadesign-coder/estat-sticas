import { cn } from "@/lib/utils";
import { GLOBAL_CONTENT } from "../global-data";
import { COUNTRY_GEOMETRY_ID, GRATICULE_PATHS, MAP_LOCATIONS, WORLD_COUNTRIES, WORLD_VIEWBOX } from "./world-map-data";

const HIGHLIGHT_FILL: Record<string, string> = {
  canada: "fill-brand/55",
  usa: "fill-brand/75",
  netherlands: "fill-brand/65",
  brazil: "fill-global-green",
  peru: "fill-brand/60",
  paraguay: "fill-brand/70",
  india: "fill-brand/65",
  china: "fill-brand/80",
};

const COUNTRY_TONE = new Map(
  MAP_LOCATIONS.map((location) => [COUNTRY_GEOMETRY_ID[location.id], HIGHLIGHT_FILL[location.id]]),
);

/** Editorial world atlas: highlighted territories, discreet markers and a special green Brazil. */
export function WorldMap() {
  return (
    <figure className="reveal xl:col-span-8" style={{ ["--reveal-delay" as string]: "160ms" }}>
      <div className="overflow-hidden rounded-2xl border border-hairline bg-card px-2 py-5 shadow-card md:px-5 md:py-7">
        <svg
          viewBox={WORLD_VIEWBOX}
          role="img"
          aria-label={`${GLOBAL_CONTENT.mapLabel}: ${MAP_LOCATIONS.map((location) => location.name).join(", ")}.`}
          className="h-auto w-full"
        >
          <g aria-hidden="true" className="fill-none stroke-brand/10" strokeWidth={0.8}>
            {GRATICULE_PATHS.map((d) => <path key={d} d={d} />)}
          </g>
          <g strokeLinejoin="round" strokeWidth={0.65} className="stroke-card">
            {WORLD_COUNTRIES.map((country) => {
              const highlight = COUNTRY_TONE.get(country.id);
              return (
                <path
                  key={country.id || country.name}
                  d={country.d}
                  className={cn(
                    "transition-[fill] duration-300",
                    highlight ?? "fill-map-neutral hover:fill-map-neutral-strong",
                  )}
                />
              );
            })}
          </g>
          <g>
            {MAP_LOCATIONS.map((location, index) => {
              const isBrazil = location.id === "brazil";
              return (
                <g
                  key={location.id}
                  tabIndex={0}
                  role="img"
                  aria-label={location.name}
                  className="global-marker group cursor-default outline-none"
                  style={{ ["--marker-delay" as string]: `${420 + index * 90}ms` }}
                >
                  <title>{location.name}</title>
                  <circle
                    cx={location.point[0]}
                    cy={location.point[1]}
                    r={14}
                    className={cn("global-signal", isBrazil ? "fill-global-green/20" : "fill-brand/15")}
                  />
                  <circle
                    cx={location.point[0]}
                    cy={location.point[1]}
                    r={isBrazil ? 6.5 : 5}
                    className={cn(
                      "stroke-card transition-transform duration-200 group-hover:scale-125 group-focus-visible:scale-125",
                      isBrazil ? "fill-global-green" : "fill-brand",
                    )}
                    strokeWidth={2.5}
                    style={{ transformBox: "fill-box", transformOrigin: "center" }}
                  />
                </g>
              );
            })}
          </g>
        </svg>
      </div>
      <figcaption className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 caption text-muted-foreground">
        <span className="flex items-center gap-2">
          <span aria-hidden="true" className="size-2 rounded-full bg-brand" />
          {GLOBAL_CONTENT.mapLabel}
        </span>
        <span className="flex items-center gap-2">
          <span aria-hidden="true" className="size-2 rounded-full bg-global-green" />
          {GLOBAL_CONTENT.brazilNote}
        </span>
      </figcaption>
    </figure>
  );
}
