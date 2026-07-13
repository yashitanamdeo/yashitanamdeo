import { Theme } from "../core/Theme";

export default function Command(theme: "dark" | "light") {
  const t = Theme[theme];

  return `
<text
x="905"
y="220"
fill="${t.green}"
font-size="24"
font-family="JetBrains Mono">
$ whoami
</text>

<text
x="905"
y="275"
fill="${t.text}"
font-size="42"
font-weight="700">
Yashita Namdeo
</text>

<text
x="905"
y="320"
fill="${t.secondary}"
font-size="24">
Senior Software Engineer
</text>

<text
x="905"
y="380"
fill="${t.accent}"
font-size="24">
Engineering scalable software.
</text>

<text
x="905"
y="415"
fill="${t.accent}"
font-size="24">
Exploring AI.
</text>

<text
x="905"
y="450"
fill="${t.accent}"
font-size="24">
Building for people.
</text>
`;
}
