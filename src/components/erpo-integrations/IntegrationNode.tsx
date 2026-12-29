import { Building2, ContactRound, Fuel, Package, UsersRound } from "lucide-react";
import type { CSSProperties } from "react";
import type { Integration } from "./integrations-data";

const icons = { erp: Building2, fuel: Fuel, hr: UsersRound, parts: Package, drivers: ContactRound };

export function IntegrationNode({ item, active, onEnter, onLeave, onFocus, onBlur }: {
  item: Integration;
  active: boolean;
  onEnter: () => void;
  onLeave: () => void;
  onFocus: () => void;
  onBlur: () => void;
}) {
  const Icon = icons[item.icon];
  return (
    <li className="integration-node" style={{ "--node-x": `${item.x / 11}%`, "--node-y": `${item.y / 5.6}%` } as CSSProperties}>
      <button type="button" className="integration-trigger" data-active={active} aria-describedby={`integration-copy-${item.id}`}
        onPointerEnter={onEnter} onPointerLeave={onLeave} onFocus={onFocus} onBlur={onBlur}>
        <span className="integration-icon"><Icon size={24} strokeWidth={1.5} aria-hidden="true" /></span>
        <span>{item.title}</span>
      </button>
      <p id={`integration-copy-${item.id}`} className="integration-copy" data-active={active}>{item.text}</p>
    </li>
  );
}