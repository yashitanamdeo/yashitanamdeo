import { SvgElement } from "../core/Element";

export default class Cursor implements SvgElement {
  render() {
    return `
<rect
x="935"
y="525"
width="10"
height="22"
fill="#8B5CF6">
<animate
attributeName="opacity"
values="1;0;1"
dur="1s"
repeatCount="indefinite"/>
</rect>
`;
  }
}
