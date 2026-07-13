import { SvgElement } from "../core/Element";

export default class LampGlow implements SvgElement {
  render() {
    return `
<circle
cx="520"
cy="340"
r="180"
fill="#8B5CF6"
opacity=".08">
<animate
attributeName="opacity"
values=".04;.12;.04"
dur="6s"
repeatCount="indefinite"/>
</circle>
`;
  }
}
