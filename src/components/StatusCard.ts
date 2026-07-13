import { Theme } from "../core/Theme";

export default function StatusCard(theme: "dark" | "light") {
  const t = Theme[theme];

  return `
<g>
<rect
x="905"
y="730"
width="280"
height="38"
rx="18"
fill="#22C55E22"
stroke="#22C55E"/>

<circle
cx="928"
cy="749"
r="5"
fill="#22C55E">
<animate
attributeName="opacity"
values="1;.2;1"
dur="2s"
repeatCount="indefinite"/>
</circle>

<text
x="943"
y="754"
font-size="16"
fill="${t.text}">
Available for Collaboration
</text>
</g>
`;
}
