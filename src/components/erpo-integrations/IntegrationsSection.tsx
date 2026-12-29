import { INTEGRATIONS_CONTENT as content } from "./integrations-data";
import { IntegrationNetwork } from "./IntegrationNetwork";
import { IntegrationsClosing } from "./IntegrationsClosing";

export function IntegrationsSection() {
  return (
    <section className="integrations-section py-16 md:py-24" aria-labelledby="integrations-title">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <header className="mx-auto max-w-3xl text-center">
          <p className="eyebrow text-brand">{content.eyebrow}</p>
          <h2 id="integrations-title" className="mt-5 font-display text-[2rem] font-bold leading-[1.15] tracking-tight text-navy md:text-[3rem]">{content.title}</h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">{content.subtitle}</p>
        </header>
        <IntegrationNetwork />
        <IntegrationsClosing />
      </div>
    </section>
  );
}