import { SvgElement } from "../core/Element";
import { Theme } from "../core/Theme";

export default class MonitorScreen implements SvgElement {
  constructor(private theme: "dark" | "light") {}

  render() {
    const t = Theme[this.theme];

    return `
    <g>
        <rect
            x="266"
            y="336"
            width="228"
            height="144"
            rx="8"
            fill="#0d1117"/>

        <!-- VS Code Title -->

        <rect
            x="266"
            y="336"
            width="228"
            height="24"
            fill="#1f2937"/>

        <circle cx="278" cy="348" r="3" fill="#ef4444"/>
        <circle cx="290" cy="348" r="3" fill="#f59e0b"/>
        <circle cx="302" cy="348" r="3" fill="#22c55e"/>

        <!-- Explorer -->

        <rect
            x="266"
            y="360"
            width="38"
            height="120"
            fill="#161b22"/>

        <!-- Editor -->

        <rect
            x="304"
            y="360"
            width="190"
            height="120"
            fill="#0d1117"/>

        <!-- TypeScript -->

        <text
            x="320"
            y="390"
            fill="#60A5FA"
            font-size="10"
            font-family="JetBrains Mono">
const machine = setup({
        </text>

        <text
            x="340"
            y="410"
            fill="#A78BFA"
            font-size="10"
            font-family="JetBrains Mono">
actions: {},
        </text>

        <text
            x="340"
            y="430"
            fill="#A78BFA"
            font-size="10"
            font-family="JetBrains Mono">
guards: {},
        </text>

        <text
            x="320"
            y="450"
            fill="#34D399"
            font-size="10"
            font-family="JetBrains Mono">
});
        </text>

    </g>
`;
  }
}
