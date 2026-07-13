export function SectionTitle(title: string, subtitle: string) {
  return `

<text
x="80"
y="70"
font-size="42"
font-weight="700">
${title}
</text>

<text
x="80"
y="102"
font-size="18"
fill="#94A3B8">
${subtitle}
</text>

`;
}
