export function badge(label: string, color: string) {
  const encodedLabel = encodeURIComponent(label);

  return `
<img
  alt="${label}"
  src="https://img.shields.io/badge/${encodedLabel}-${color}?style=for-the-badge"
/>
`;
}
