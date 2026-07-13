import { SvgElement } from "../core/Element";
import { Theme } from "../core/Theme";

export default class MacWindow implements SvgElement {
  constructor(private theme: "dark" | "light", private content: string) {}

  render() {
    const t = Theme[this.theme];

    return `
<g>
<rect
x="80"
y="70"
rx="22"
width="1440"
height="760"
fill="${t.surface}"
stroke="${t.border}"
stroke-width="2"/>
<circle cx="118" cy="105" r="8" fill="#ff5f57"/>
<circle cx="145" cy="105" r="8" fill="#febc2e"/>
<circle cx="172" cy="105" r="8" fill="#28c840"/>
${this.content}
</g>
`;
  }
}
