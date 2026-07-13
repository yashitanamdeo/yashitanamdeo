export default function City() {
  let svg = "";

  for (let i = 0; i < 18; i++) {
    const h = Math.random() * 50 + 20;
    svg += `
<rect
x="${105 + i * 11}"
y="${250 - h}"
width="9"
height="${h}"
fill="#111827"/>
`;
  }

  return svg;
}
