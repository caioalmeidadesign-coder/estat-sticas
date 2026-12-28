import type { StageId } from "./journey-data";
const POINTS = [[16, 26], [52, 12], [88, 26], [124, 12], [160, 26], [196, 12]] as const;
/** Dispersão → integração → padrão. Representação conceitual, não dados da operação. */
export function EvolutionGraphic({ stage }: { stage: StageId }) {
  return <svg className="journey-evolution" viewBox="0 0 212 40" aria-hidden="true">
    <path className="journey-network" data-visible={stage !== "3.0"} d="M16 26 52 12 88 26 124 12 160 26 196 12 M52 12H124H196 M16 26H88H160" />
    <path className="journey-pattern" data-visible={stage === "5.0"} d="M52 12H124H196" />
    {POINTS.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={stage === "5.0" && i % 2 === 1 ? 4 : 3} />)}
  </svg>;
}
