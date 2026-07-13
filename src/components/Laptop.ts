import { Theme } from "../core/Theme";
import VSCode from "./VSCode";

export default class Laptop {
  constructor(private theme: "dark" | "light") {}

  render() {
    const t = Theme[this.theme];

    return `
    <g>
        <ellipse
            cx="390"
            cy="540"
            rx="220"
            ry="26"
            fill="#000"
            opacity=".22"/>

        <rect
            x="215"
            y="250"
            width="340"
            height="220"
            rx="18"
            fill="#0f172a"
            stroke="${t.border}"
            stroke-width="2"/>

        ${new VSCode().render()}

        <circle
            cx="385"
            cy="262"
            r="2.5"
            fill="#555"/>

        <path
            d="
                M180 480
                L590 480
                L625 520
                L145 520 Z"
            fill="#B8BEC9"/>

        <rect
            x="330"
            y="490"
            width="110"
            height="18"
            rx="6"
            fill="#9CA3AF"/>
    </g>
    `;
  }
}
