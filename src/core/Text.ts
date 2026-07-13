export function Text(
  x: number,
  y: number,
  text: string,
  size: number,
  color: string,
  weight = 400
) {
  return `
<text
x="${x}"
y="${y}"
fill="${color}"
font-size="${size}"
font-family="Inter,Segoe UI,Arial"
font-weight="${weight}">
${text}
</text>
`;
}
