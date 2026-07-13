import { commands } from "../../data/terminal";

export function Terminal() {
  return `
<svg width="980" height="520" viewBox="0 0 980 520" xmlns="http://www.w3.org/2000/svg">
  <rect x="20" y="20" width="940" height="480" rx="24" fill="#0D1117" stroke="#2D3748" stroke-width="2"/>
  <rect x="40" y="40" width="900" height="40" rx="12" fill="#161B22"/>
  <circle cx="66" cy="60" r="6" fill="#F87171"/>
  <circle cx="86" cy="60" r="6" fill="#FBBF24"/>
  <circle cx="106" cy="60" r="6" fill="#4ADE80"/>
  <text x="140" y="66" fill="#E5E7EB" font-size="14">terminal — yashita@macbook</text>
  <text x="48" y="120" fill="#22C55E" font-size="18">➜</text>
  <text x="70" y="120" fill="#8B5CF6" font-size="18">~</text>
  <text x="90" y="120" fill="#E5E7EB" font-size="18">whoami</text>
  <text x="48" y="150" fill="#E5E7EB" font-size="18">Yashita Namdeo</text>
  <text x="48" y="178" fill="#60A5FA" font-size="18">Senior Software Engineer</text>
  <text x="48" y="220" fill="#22C55E" font-size="18">➜</text>
  <text x="70" y="220" fill="#8B5CF6" font-size="18">~</text>
  <text x="90" y="220" fill="#E5E7EB" font-size="18">stack</text>
  <text x="48" y="250" fill="#E5E7EB" font-size="16">Angular</text>
  <text x="48" y="272" fill="#E5E7EB" font-size="16">React</text>
  <text x="48" y="294" fill="#E5E7EB" font-size="16">React Native</text>
  <text x="48" y="316" fill="#E5E7EB" font-size="16">TypeScript</text>
  <text x="48" y="338" fill="#E5E7EB" font-size="16">Node.js</text>
  <text x="48" y="360" fill="#E5E7EB" font-size="16">Java</text>
  <text x="48" y="382" fill="#E5E7EB" font-size="16">Python</text>
  <text x="48" y="404" fill="#E5E7EB" font-size="16">MongoDB</text>
  <text x="48" y="426" fill="#E5E7EB" font-size="16">PostgreSQL</text>
  <rect x="48" y="452" width="10" height="22" fill="#E5E7EB">
    <animate attributeName="opacity" values="1;0;1" dur="1s" repeatCount="indefinite"/>
  </rect>
  <text x="48" y="470" fill="#94A3B8" font-size="13">main  ~/portfolio  ✓ clean working tree</text>
</svg>
`;
}
