import { useInView } from "@/components/erpo-stats/use-in-view";
import { GLOBAL_CONTENT } from "./global-data";
import { GlobalIndicators } from "./GlobalIndicators";
import { RegionDirectory } from "./RegionDirectory";
import { WorldMap } from "./map/WorldMap";

function Title() {
  const { title, emphasis } = GLOBAL_CONTENT;
  const index = title.indexOf(emphasis);
  if (index < 0) return title;
  return (
    <>
      {title.slice(0, index)}
      <span className="text-brand">{emphasis}</span>
      {title.slice(index + emphasis.length)}
    </>
  );
}

/** Independent section using the approved statistics section's visual language. */
export function GlobalPresenceSection() {
  const { ref, inView } = useInView<HTMLElement>(0.08);

  return (
    <section ref={ref} data-inview={inView} aria-labelledby="global-presence-title" className="bg-background py-16 md:py-24 xl:py-28">
      <div className="mx-auto max-w-[1280px] px-5 md:px-10">
        <header className="reveal mx-auto max-w-3xl text-center">
          <div>
            <p className="eyebrow text-brand tracking-normal">
              {GLOBAL_CONTENT.eyebrow}
            </p>
            <h2 id="global-presence-title" className="mt-4 text-[2rem] font-bold leading-[1.1] tracking-normal text-navy md:text-[2.75rem] xl:text-[3.25rem]">
              <Title />
            </h2>
          </div>
          <p className="mx-auto mt-4 max-w-[60ch] text-base leading-relaxed text-muted-foreground md:text-lg">
            {GLOBAL_CONTENT.description}
          </p>
        </header>

        <div className="mt-10 grid grid-cols-1 gap-12 md:mt-14 xl:grid-cols-12 xl:items-center xl:gap-10">
          <GlobalIndicators />
          <WorldMap />
        </div>
        <RegionDirectory />
      </div>
    </section>
  );
}
