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

/** Global presence — an editorial atlas with a geographic index and a data ledger. */
export function GlobalPresenceSection() {
  const { ref, inView } = useInView<HTMLElement>(0.08);

  return (
    <section ref={ref} data-inview={inView} aria-labelledby="global-presence-title" className="bg-card py-20 md:py-28 xl:py-32">
      <div className="mx-auto max-w-[1280px] px-5 md:px-10">
        <header className="grid gap-6 xl:grid-cols-12 xl:items-end xl:gap-8">
          <div className="xl:col-span-7">
            <p className="reveal eyebrow flex items-center gap-3 text-brand">
              <span aria-hidden="true" className="h-0.5 w-8 bg-highlight" />
              {GLOBAL_CONTENT.eyebrow}
            </p>
            <h2 id="global-presence-title" className="reveal mt-6 max-w-[14ch] text-[2.5rem] font-bold leading-[1.02] tracking-[-0.04em] text-navy md:text-[4rem] xl:text-[4.5rem]" style={{ ["--reveal-delay" as string]: "80ms" }}>
              <Title />
            </h2>
          </div>
          <p className="reveal max-w-[48ch] text-lg leading-relaxed text-muted-foreground xl:col-span-5 xl:pb-2" style={{ ["--reveal-delay" as string]: "160ms" }}>
            {GLOBAL_CONTENT.description}
          </p>
        </header>

        <div className="mt-12 grid gap-10 md:mt-16 xl:grid-cols-12 xl:items-center xl:gap-8">
          <WorldMap />
          <RegionDirectory />
        </div>
        <GlobalIndicators />
      </div>
    </section>
  );
}
