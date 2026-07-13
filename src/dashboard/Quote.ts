export const quotes = [
  "First solve the problem. Then write the code.",
  "Make it work. Make it right. Make it fast.",
  "Programs must be written for people.",
];

export function Quote(index: number) {
  return quotes[index % quotes.length];
}
