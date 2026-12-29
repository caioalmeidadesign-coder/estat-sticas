import { INTEGRATIONS_CONTENT as content } from "./integrations-data";

export function IntegrationsClosing() {
  return (
    <div className="integration-closing grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-16">
      <h3 className="font-display text-2xl font-semibold leading-snug text-navy md:text-3xl">{content.closingTitle}</h3>
      <div>
        <p className="text-base leading-relaxed text-muted-foreground">{content.closingText}</p>
        <p className="mt-6 font-display text-base font-semibold leading-relaxed text-brand">
          {content.emphasis.map((line) => <span className="block" key={line}>{line}</span>)}
        </p>
      </div>
    </div>
  );
}