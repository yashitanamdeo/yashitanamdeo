import { Theme } from "../../core/Theme";

export interface Metric {
  title: string;
  value: string;
  color: string;
}

export function MetricCard(
  metric: Metric,
  x: number,
  y: number,
  theme: "dark" | "light"
) {
  const t = Theme[theme];

  return `

<g>

<rect
x="${x}"
y="${y}"
width="250"
height="110"
rx="18"
fill="${t.surface}"
stroke="${t.border}"/>

<circle
cx="${x + 32}"
cy="${y + 32}"
r="8"
fill="${metric.color}"/>

<text
x="${x + 52}"
y="${y + 38}"
font-size="15"
fill="${t.secondary}">
${metric.title}
</text>

<text
x="${x + 26}"
y="${y + 82}"
font-size="34"
font-weight="700"
fill="${t.text}">
${metric.value}
</text>

</g>

`;
}
