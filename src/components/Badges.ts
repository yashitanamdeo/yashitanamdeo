import { Theme } from "../core/Theme";

const badges = [
  "Angular",
  "React Native",
  "Full Stack",
  "TypeScript",
  "Node.js",
  "AI",
  "ML",
  "Data Science"
];

export default function Badges(theme: "dark" | "light") {
  const t = Theme[theme];

  let svg = "";

  badges.forEach((badge, index) => {
    const col = index % 2;
    const row = Math.floor(index / 2);

    const x = 905 + col * 180;
    const y = 500 + row * 52;

    svg += `
<g>
<rect
x="${x}"
y="${y}"
width="150"
height="34"
rx="17"
fill="${t.background}"
stroke="${t.border}"/>

<text
x="${x + 18}"
y="${y + 22}"
font-size="15"
fill="${t.text}">
${badge}
</text>
</g>
`;
  });

  return svg;
}
