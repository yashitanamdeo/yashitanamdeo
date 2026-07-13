import { SvgElement } from "../core/Element";
import { Theme } from "../core/Theme";

const skills = [
  "Angular",
  "React",
  "React Native",
  "TypeScript",
  "Node.js",
  "Java",
  "Python",
  "PostgreSQL",
  "MongoDB",
  "AI",
  "ML",
  "Data Science"
];

export default class Skills implements SvgElement {
  constructor(private theme: "dark" | "light") {}

  render() {
    const t = Theme[this.theme];

    return skills
      .map((skill, index) => {
        const row = Math.floor(index / 2);
        const col = index % 2;

        const x = 920 + col * 220;
        const y = 500 + row * 48;

        return `
          <g>
            <rect
              x="${x}"
              y="${y}"
              rx="18"
              width="170"
              height="34"
              fill="${t.background}"
              stroke="${t.border}"/>

            <text
              x="${x + 20}"
              y="${y + 23}"
              font-size="16"
              fill="${t.text}">
              ${skill}
            </text>
          </g>
        `;
      })
      .join("");
  }
}
