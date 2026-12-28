import { useEffect, useState, useRef, type KeyboardEvent } from "react";
import { useNavigate, useSearch } from "@tanstack/react-router";
import { EvolutionGraphic } from "./EvolutionGraphic";
import { JourneyContactDialog } from "./JourneyContactDialog";
import { JOURNEY_CONTENT, JOURNEY_STAGES, resolveStage, type StageId } from "./journey-data";

/** Concepts explored: a maturity ladder, an editorial dossier, a route with stops.
 * Chosen: the route. A continuous line makes evolution readable; the numbered
 * dossier beneath it puts recognition before product, without generic tab cards. */
export function JourneySection() {
  const search = useSearch({ from: "/" });
  const navigate = useNavigate({ from: "/" });
  const active = resolveStage(search.jornada);
  const [mobile, setMobile] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [ready, setReady] = useState(false);
  const buttons = useRef<Partial<Record<StageId, HTMLButtonElement | null>>>({});
  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");
    const update = () => { setMobile(media.matches); setCollapsed(false); };
    update(); setReady(true);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  function choose(id: StageId) {
    setCollapsed(mobile && id === active ? !collapsed : false);
    void navigate({ search: (prev) => ({ ...prev, jornada: id }), replace: true, resetScroll: false });
  }
  function onKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (mobile) return;
    const next = event.key === "ArrowRight" ? (index + 1) % 3 : event.key === "ArrowLeft" ? (index + 2) % 3 : event.key === "Home" ? 0 : event.key === "End" ? 2 : undefined;
    const item = next !== undefined ? JOURNEY_STAGES[next] : undefined;
    if (item) { event.preventDefault(); choose(item.id); buttons.current[item.id]?.focus(); }
  }
  return <section id="jornada-erpo" className="journey-section" aria-labelledby="journey-title" data-ready={ready}>
    <div className="journey-container">
      <header className="journey-header">
        <p className="eyebrow text-brand">{JOURNEY_CONTENT.eyebrow}</p>
        <h2 id="journey-title">{JOURNEY_CONTENT.title.split("maturidade")[0]}<span>maturidade</span>{JOURNEY_CONTENT.title.split("maturidade")[1]}</h2>
        <p className="journey-subtitle">{JOURNEY_CONTENT.subtitle}</p>
      </header>
      <div className="journey-board" data-active={active}>
        {!mobile && <div className="journey-tablist" role="tablist" aria-label="Estágios de maturidade" aria-owns="journey-tab-3.0 journey-tab-4.0 journey-tab-5.0" />}
        <div className="journey-route" aria-hidden="true"><span /></div>
        {JOURNEY_STAGES.map((stage, index) => {
          const expanded = stage.id === active && (!mobile || !collapsed);
          return <div className="journey-item" key={stage.id} style={{ ["--journey-column" as string]: index + 1 }}>
            <h3 className="journey-stage-heading"><button ref={(node) => { buttons.current[stage.id] = node; }} id={`journey-tab-${stage.id}`} role={mobile ? undefined : "tab"} aria-selected={mobile ? undefined : stage.id === active} aria-expanded={mobile ? expanded : undefined} aria-controls={`journey-panel-${stage.id}`} tabIndex={mobile || stage.id === active ? 0 : -1} className="journey-stage-button" data-active={stage.id === active} onClick={() => choose(stage.id)} onKeyDown={(event) => onKey(event, index)}>
              <span className="journey-node" aria-hidden="true" /><span className="journey-stage-number">{stage.id}</span><span className="journey-stage-name">{stage.title}</span><span className="journey-toggle" aria-hidden="true">{expanded ? "−" : "+"}</span>
            </button></h3>
            <div id={`journey-panel-${stage.id}`} role={mobile ? "region" : "tabpanel"} aria-labelledby={`journey-tab-${stage.id}`} className="journey-panel" hidden={!expanded} tabIndex={0}>
              <div className="journey-copy">
                <div className="journey-panel-top"><span className="journey-display-number" aria-hidden="true">{stage.id}</span><EvolutionGraphic stage={stage.id} /></div>
                <p className="journey-situation">{stage.situation}</p>
                <ul className="journey-signals">{stage.signals.map((signal) => <li key={signal}>{signal}</li>)}</ul>
                <div className="journey-next"><span aria-hidden="true">↗</span><p>{stage.next}</p></div>
              </div>
              <figure className="journey-system">
                <div className="journey-image-placeholder"><span className="journey-placeholder-cross" aria-hidden="true"/><span>Espaço reservado para a tela real do sistema</span></div>
                <figcaption>Tela do sistema | estágio {stage.id}</figcaption>
              </figure>
            </div>
          </div>;
        })}
      </div>
      <aside className="journey-cta"><div><h3>{JOURNEY_CONTENT.ctaTitle}</h3><p>{JOURNEY_CONTENT.ctaText}</p></div><JourneyContactDialog stage={active} /></aside>
    </div>
  </section>;
}
