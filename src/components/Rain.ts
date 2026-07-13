import { SvgElement } from "../core/Element";

export default class Rain implements SvgElement {
  render() {
    let svg = "";

    for (let i = 0; i < 35; i++) {
      const x = 120 + i * 6;
      const delay = (i * 0.15).toFixed(2);

      svg += `
        <line
          x1="${x}"
          y1="145"
          x2="${x - 8}"
          y2="160"
          stroke="#BBD8FF"
          stroke-width="1"
          opacity=".35">
          <animateTransform
            attributeName="transform"
            type="translate"
            values="0 0;0 140"
            dur="1.4s"
            begin="${delay}s"
            repeatCount="indefinite"/>
        </line>
      `;
    }

    return `<g>${svg}</g>`;
  }
}
