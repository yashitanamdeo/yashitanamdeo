import { SvgElement } from "../core/Element";

export default class Headphones implements SvgElement {
  render() {
    return `
<g>
<path

d="M620 515
A28 28 0 0 0 676 515"

fill="none"

stroke="#D1D5DB"

stroke-width="6"/>

<rect
x="614"
y="515"
width="12"
height="26"
rx="5"
fill="#9CA3AF"/>

<rect
x="670"
y="515"
width="12"
height="26"
rx="5"
fill="#9CA3AF"/>

</g>
`;
  }
}
