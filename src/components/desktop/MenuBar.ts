import { Theme } from "../../core/Theme";

export function MenuBar(theme: "dark" | "light") {
  const t = Theme[theme];

  return `
<g>
  <rect x="80" y="80" width="1440" height="36" rx="14" fill="${t.surface}" opacity=".82"/>
  <text x="110" y="103" font-size="14" fill="${t.text}" font-weight="700"></text>
  <text x="145" y="103" font-size="13" fill="${t.secondary}">Finder</text>
  <text x="215" y="103" font-size="13" fill="${t.secondary}">File</text>
  <text x="260" y="103" font-size="13" fill="${t.secondary}">Edit</text>
  <text x="1320" y="103" font-size="13" fill="${t.secondary}">🌙 23:48</text>
</g>
`;
}
