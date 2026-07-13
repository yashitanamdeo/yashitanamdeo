import { SvgElement } from "../core/Element";
import { Theme } from "../core/Theme";
import MonitorScreen from "./MonitorScreen";
import WindowView from "./Window";
import CoffeeSteam from "./CoffeeSteam";

export default class Desk implements SvgElement {
  constructor(private theme: "dark" | "light") {}

  render() {
    const t = Theme[this.theme];

    return `
      <g>
        <!-- desk -->
        <rect
          x="130"
          y="650"
          width="620"
          height="10"
          fill="${t.border}" />

        <!-- laptop -->

        <rect
          x="250"
          y="320"
          rx="16"
          width="260"
          height="180"
          fill="#0f172a"
          stroke="${t.border}" />

        ${new MonitorScreen(this.theme).render()}

        <!-- laptop base -->

        <path
        d="
        M225 505
        L535 505
        L565 535
        L195 535 Z"
        fill="#9ca3af"/>

        <!-- keyboard -->

        <rect
        x="285"
        y="565"
        rx="8"
        width="220"
        height="60"
        fill="#27272a"/>

        <!-- coffee -->

<ellipse
      cx="620"
      cy="620"
      rx="32"
      ry="8"
      fill="#000"
      opacity=".18"/>

      <circle
        cx="620"
        cy="590"
        r="28"
        fill="#fafafa"/>

        <circle
        cx="620"
        cy="590"
        r="18"
        fill="#7c2d12"/>

        <path
        d="
        M646 580
        q16 10 0 20"
        fill="none"
        stroke="#fafafa"
        stroke-width="5"/>

        ${new CoffeeSteam().render()}

        <!-- notebook -->

        <rect
        x="135"
        y="560"
        rx="5"
        width="95"
        height="65"
        fill="#f8fafc"/>

        <!-- plant -->

        <rect
        x="700"
        y="560"
        width="30"
        height="40"
        rx="4"
        fill="#92400e"/>

        <circle cx="715" cy="545" r="20" fill="#22c55e"/>
        <circle cx="695" cy="555" r="16" fill="#16a34a"/>
        <circle cx="732" cy="558" r="15" fill="#15803d"/>

        ${new WindowView().render()}

      </g>
    `;
  }
}
