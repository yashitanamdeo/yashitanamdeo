import { SvgElement } from "../core/Element";

export default class VSCode implements SvgElement {
  render() {
    return `
<g>
<rect
x="230"
y="270"
width="310"
height="180"
rx="10"
fill="#1e1e1e"/>

<rect
x="230"
y="270"
width="34"
height="180"
fill="#181818"/>

<rect
x="264"
y="270"
width="70"
height="180"
fill="#252526"/>

<rect
x="334"
y="270"
width="206"
height="180"
fill="#1e1e1e"/>

<text
x="350"
y="305"
font-size="10"
fill="#4FC1FF"
font-family="JetBrains Mono">
@Component({
</text>

<text
x="365"
y="325"
font-size="10"
fill="#CE9178"
font-family="JetBrains Mono">
selector: 'app-profile',
</text>

<text
x="365"
y="345"
font-size="10"
fill="#DCDCAA"
font-family="JetBrains Mono">
standalone: true,
</text>

<text
x="365"
y="365"
font-size="10"
fill="#B5CEA8"
font-family="JetBrains Mono">
imports: [...]
</text>

<text
x="350"
y="390"
font-size="10"
fill="#4FC1FF"
font-family="JetBrains Mono">
})
</text>

<text
x="350"
y="420"
font-size="10"
fill="#C586C0"
font-family="JetBrains Mono">
export class ProfileComponent {}
</text>

</g>
`;
  }
}
