export function Connector(x1: number, x2: number, y: number) {
  return `

<line
x1="${x1}"
y1="${y}"
x2="${x2}"
y2="${y}"
stroke="#8B5CF6"
stroke-width="4"
stroke-linecap="round"
stroke-dasharray="10 10">
<animate
attributeName="stroke-dashoffset"
from="20"
to="0"
dur="1.5s"
repeatCount="indefinite"/>
</line>

`;
}
