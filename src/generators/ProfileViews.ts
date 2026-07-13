export function profileViews(username: string) {
  return `
<img
  alt="Profile views"
  src="https://komarev.com/ghpvc/?username=${username}&style=for-the-badge"
/>
`;
}
