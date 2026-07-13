export default function Gradient() {
  return `
<defs>
<linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
<stop offset="0%" stop-color="#070B18"/>
<stop offset="40%" stop-color="#0D1117"/>
<stop offset="100%" stop-color="#171C30"/>
</linearGradient>

<radialGradient id="purpleGlow">
<stop offset="0%" stop-color="#8B5CF6"/>
<stop offset="100%" stop-color="#8B5CF6" stop-opacity="0"/>
</radialGradient>

<filter id="blur">
<feGaussianBlur stdDeviation="45"/>
</filter>

<filter id="glass">
<feGaussianBlur stdDeviation="12"/>
</filter>
</defs>
`;
}
