import { SvgElement } from "../core/Element";
import { Theme } from "../core/Theme";
import AmbientLight from "./AmbientLight";
import Gradient from "./Gradient";

export default class Background implements SvgElement {
  constructor(private theme: "dark" | "light") {}

  render() {
    const t = Theme[this.theme];

    if (this.theme === "light") {
      return `
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#EEF5FF"/>
            <stop offset="100%" stop-color="${t.background}"/>
          </linearGradient>
        </defs>

        <rect width="1600" height="900" fill="url(#bg)"/>
      `;
    }

    return `
      ${Gradient()}
      <rect width="1600" height="900" fill="url(#bg)"/>
      ${AmbientLight()}
      <circle cx="170" cy="170" r="24" fill="#F8FAFC"/>
      <circle cx="170" cy="170" r="42" fill="#F8FAFC22"/>
    `;
  }
}
