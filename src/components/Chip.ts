export function Chip(label: string, x: number, y: number) {
  const width = Math.max(70, label.length * 8 + 18);

  return `
    <g>
      <rect
        x="${x}"
        y="${y}"
        rx="12"
        width="${width}"
        height="26"
        fill="#8B5CF615"/>

      <text
        x="${x + 12}"
        y="${y + 17}"
        font-size="13"
        fill="#8B5CF6">
${label}
      </text>
    </g>
  `;
}
