import { SvgElement } from "../core/Element";

export default class Phone implements SvgElement {
  render() {
    return `
<g>
<rect
x="120"
y="520"
width="46"
height="90"
rx="10"
fill="#1f2937"/>

<rect
x="125"
y="528"
width="36"
height="70"
rx="5"
fill="#111827"/>
</g>
`;
  }
}
