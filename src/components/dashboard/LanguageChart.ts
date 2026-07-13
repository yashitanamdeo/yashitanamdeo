const langs = [
  ["TypeScript", 65],
  ["Java", 15],
  ["Python", 10],
  ["JavaScript", 10],
];

export function LanguageChart() {
  let y = 0;

  return langs
    .map(([name, val]) => {
      const row = `
<text
x="0"
y="${y + 12}"
font-size="14">
${name}
</text>

<rect
x="90"
y="${y}"
width="${val * 2}"
height="12"
rx="6"
fill="#8B5CF6"/>
`;
      y += 28;
      return row;
    })
    .join("");
}
