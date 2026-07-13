import { SvgElement } from "../core/Element";
import { SvgElement } from "../core/Element";
import { Theme } from "../core/Theme";
import Badges from "./Badges";
import Command from "./Command";
import Cursor from "./Cursor";
import StatusCard from "./StatusCard";

export default class Terminal implements SvgElement {
  constructor(private theme: "dark" | "light") {}

  render() {
    const t = Theme[this.theme];

    return `
<g>
<rect
x="860"
y="120"
width="640"
height="640"
rx="24"
fill="${t.surface}"
stroke="${t.border}"/>

<circle cx="890" cy="150" r="6" fill="#ff5f57"/>
<circle cx="910" cy="150" r="6" fill="#febc2e"/>
<circle cx="930" cy="150" r="6" fill="#28c840"/>

<text
x="970"
y="156"
fill="${t.secondary}"
font-size="16"
font-family="Inter">
terminal
</text>

${Command(this.theme)}
${Badges(this.theme)}
${StatusCard(this.theme)}
${new Cursor().render()}
</g>
`;
  }
}
