import { SvgElement } from "../core/Element";
import City from "./City";

export default class WindowView implements SvgElement {
  render() {
    return `
<g>
<rect
x="95"
y="135"
width="210"
height="150"
rx="16"
fill="rgba(22,27,34,.72)"
filter="url(#glass)"/>

<rect
x="110"
y="150"
width="180"
height="118"
rx="12"
fill="#0F172A"/>

<circle cx="170" cy="195" r="36" fill="#F8FAFC"/>
<circle cx="170" cy="195" r="26" fill="#FBBF24"/>

<rect x="115" y="240" width="170" height="8" rx="4" fill="#334155"/>
<rect x="115" y="252" width="135" height="6" rx="3" fill="#475569"/>

${City()}

<rect x="110" y="228" width="180" height="12" rx="6" fill="#1E293B"/>

</g>
`;
  }
}
