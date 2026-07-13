import { SvgElement } from "../core/Element";

export default class Dock implements SvgElement {
  render() {
    return `
<g>
<rect
x="290"
y="760"
rx="18"
width="500"
height="56"
fill="rgba(255,255,255,.08)"
stroke="rgba(255,255,255,.15)"/>

${[0, 1, 2, 3, 4, 5, 6]
  .map(
    (i) => `
<rect
x="${320 + i * 62}"
y="772"
rx="10"
width="40"
height="40"
fill="#ffffff22"/>
`
  )
  .join("")}

</g>
`;
  }
}
