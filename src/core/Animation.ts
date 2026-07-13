export function animateOpacity(values: string, duration: string) {
  return `
    <animate
      attributeName="opacity"
      values="${values}"
      dur="${duration}"
      repeatCount="indefinite"/>
  `;
}
