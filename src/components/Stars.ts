import { SvgElement } from "../core/Element";

export default class Stars implements SvgElement {
  render() {
    let stars = "";

    for (let i = 0; i < 45; i++) {
      const x = Math.random() * 250 + 110;
      const y = Math.random() * 110 + 145;
      const d = (Math.random() * 2 + 2).toFixed(1);

      stars += `
<circle
cx="${x}"
cy="${y}"
r="1.4"
fill="white">
<animate
attributeName="opacity"
values=".2;1;.2"
dur="${d}s"
repeatCount="indefinite"/>
</circle>
`;
    }

    return `<g>${stars}</g>`;
  }
}
