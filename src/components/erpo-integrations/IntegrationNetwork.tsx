import { useState } from "react";
import { INTEGRATIONS, INTEGRATIONS_CONTENT } from "./integrations-data";
import { IntegrationNode } from "./IntegrationNode";

export function IntegrationNetwork() {
  const [hovered, setHovered] = useState<string | null>(null);
  const [focused, setFocused] = useState<string | null>(null);
  const active = focused ?? hovered;
  return (
    <div className="integration-network">
      <svg className="integration-connections" viewBox="0 0 1100 560" aria-hidden="true">
        {INTEGRATIONS.map((item, index) => (
          <g key={item.id} className="integration-connection" data-active={active === item.id} data-testid={`connection-${item.id}`}>
            <path d={item.path} fill="none" />
            <circle r="3" className="integration-flow" style={{ offsetPath: `path('${item.path}')`, animationDelay: `${-index * 1.8}s` }} />
          </g>
        ))}
      </svg>
      <div className="integration-hub"><span>{INTEGRATIONS_CONTENT.hub}</span></div>
      <ul className="integration-nodes">
        {INTEGRATIONS.map((item) => (
          <IntegrationNode key={item.id} item={item} active={active === item.id}
            onEnter={() => setHovered(item.id)} onLeave={() => setHovered(null)}
            onFocus={() => setFocused(item.id)} onBlur={() => setFocused(null)}
          />
        ))}
      </ul>
    </div>
  );
}