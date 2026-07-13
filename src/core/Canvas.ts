import Background from "../components/Background";
import SvgBuilder from "./SvgBuilder";

export function Canvas(theme: "dark" | "light", content: string) {
  const svg = new SvgBuilder();

  svg.add(`
<svg
xmlns="http://www.w3.org/2000/svg"
width="1600"
height="900"
viewBox="0 0 1600 900">

${new Background(theme).render()}

${content}

</svg>
`);

  return svg.build();
}
