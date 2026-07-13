import { TimelineEvent } from "../../types/Timeline";

export function Event(event: TimelineEvent, x: number, y: number) {
  return `

<g>

<circle
cx="${x}"
cy="${y}"
r="22"
fill="${event.color}"/>

<text
x="${x}"
y="${y + 7}"
text-anchor="middle"
font-size="20">
${event.icon}
</text>

<text
x="${x}"
y="${y + 58}"
text-anchor="middle"
font-size="18"
font-weight="700">
${event.year}
</text>

<text
x="${x}"
y="${y + 84}"
text-anchor="middle"
font-size="17">
${event.title}
</text>

<text
x="${x}"
y="${y + 108}"
text-anchor="middle"
font-size="13"
fill="#94A3B8">
${event.subtitle}
</text>

</g>

`;
}
