import { timeline } from "../../data/timeline";
import { Connector } from "./Connector";
import { Event } from "./Event";

export function Timeline() {
  const spacing = 120;
  const startX = 96;
  const y = 160;

  const events = timeline
    .map((event, index) => {
      const x = startX + index * spacing;
      return Event(event, x, y);
    })
    .join("");

  const connectors = timeline
    .slice(0, -1)
    .map((_, index) => {
      const x1 = startX + index * spacing + 22;
      const x2 = startX + (index + 1) * spacing - 22;
      return Connector(x1, x2, y);
    })
    .join("");

  return `
<svg width="980" height="320" viewBox="0 0 980 320" xmlns="http://www.w3.org/2000/svg">
  <rect x="20" y="20" width="940" height="280" rx="24" fill="#0F172A" stroke="#334155" stroke-width="2"/>
  <text x="48" y="78" fill="#F8FAFC" font-size="28" font-weight="700">Journey Timeline</text>
  <text x="48" y="108" fill="#94A3B8" font-size="16">A progression from foundations to platform engineering and AI.</text>
  <g transform="translate(0,0)">
    ${connectors}
    ${events}
  </g>
</svg>
`;
}
