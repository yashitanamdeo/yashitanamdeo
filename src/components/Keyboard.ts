import { SvgElement } from "../core/Element";

export default class Keyboard implements SvgElement {
  render() {
    let keys = "";

    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 14; c++) {
        keys += `
<rect
x="${235 + c * 19}"
y="${550 + r * 18}"
width="16"
height="14"
rx="2"
fill="#444"/>
`;
      }
    }

    return `
<g>
<rect
x="220"
y="535"
width="285"
height="88"
rx="10"
fill="#2B2B2B"/>

${keys}
</g>
`;
  }
}
