import { SvgElement } from "../core/Element";

export default class CoffeeSteam implements SvgElement {
  render() {
    return `
<path

d="M620 565
C615 550
615 540
620 525"

stroke="#ffffff"

stroke-width="2"

fill="none"

opacity=".7">

<animate

attributeName="opacity"

values=".2;.8;.2"

dur="2.5s"

repeatCount="indefinite"/>

</path>

<path

d="M630 565
C635 548
632 540
636 525"

stroke="#ffffff"

stroke-width="2"

fill="none"

opacity=".4">

<animate

attributeName="opacity"

values=".8;.2;.8"

dur="3s"

repeatCount="indefinite"/>

</path>

`;
  }
}
