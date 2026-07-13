import { SvgElement } from "../core/Element";
import { Theme } from "../core/Theme";

export default class Socials implements SvgElement {
  constructor(private theme: "dark" | "light") {}

  render() {
    const t = Theme[this.theme];

    return `
      <g>
        <text
          x="920"
          y="730"
          fill="${t.secondary}"
          font-size="18">
github.com/yashitanamdeo
        </text>

        <text
          x="920"
          y="758"
          fill="${t.secondary}"
          font-size="18">
linkedin.com/in/yashitanamdeo
        </text>
      </g>
    `;
  }
}
