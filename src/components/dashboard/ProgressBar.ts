import { Theme } from "../../core/Theme";

export function ProgressBar(
  x: number,
  y: number,
  width: number,
  value: number,
  theme: "dark" | "light"
) {
  const t = Theme[theme];
  const fillWidth = (width * value) / 100;

  return `

<rect
x="${x}"
y="${y}"
width="${width}"
height="12"
rx="6"
fill="${t.border}"/>

<rect
x="${x}"
y="${y}"
width="${fillWidth}"
height="12"
rx="6"
fill="${t.accent}">
<animate
attributeName="width"
from="0"
to="${fillWidth}"
dur="1.2s"
fill="freeze"/>
</rect>

`;
}
