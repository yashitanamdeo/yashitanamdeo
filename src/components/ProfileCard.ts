import { SvgElement } from "../core/Element";
import { Theme } from "../core/Theme";
import Skills from "./Skills";
import Socials from "./Socials";

export default class ProfileCard implements SvgElement {
  constructor(private theme: "dark" | "light") {}

  render() {
    const t = Theme[this.theme];

    return `
      <g>
        <rect
          x="870"
          y="135"
          width="610"
          height="620"
          rx="24"
          fill="${t.surface}"
          stroke="${t.border}" />

        <text
          x="920"
          y="205"
          fill="${t.green}"
          font-family="JetBrains Mono"
          font-size="22">
$ whoami
        </text>

        <text
          x="920"
          y="260"
          fill="${t.text}"
          font-size="42"
          font-weight="700">
Yashita Namdeo
        </text>

        <text
          x="920"
          y="305"
          fill="${t.secondary}"
          font-size="24">
Senior Software Engineer
        </text>

        <text
          x="920"
          y="360"
          fill="${t.accent}"
          font-size="22">
Engineering scalable software.
        </text>

        <text
          x="920"
          y="395"
          fill="${t.accent}"
          font-size="22">
Exploring AI.
        </text>

        <text
          x="920"
          y="430"
          fill="${t.accent}"
          font-size="22">
Building for people.
        </text>

        ${new Skills(this.theme).render()}
        ${new Socials(this.theme).render()}
      </g>
    `;
  }
}
