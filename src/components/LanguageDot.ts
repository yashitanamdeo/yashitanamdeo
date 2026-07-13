const COLORS: Record<string, string> = {
  TypeScript: "#3178C6",
  JavaScript: "#F7DF1E",
  Angular: "#DD0031",
  React: "#61DAFB",
  "React Native": "#61DAFB",
  Java: "#F89820",
  Python: "#3776AB",
  HTML: "#E34F26",
  CSS: "#1572B6",
  SCSS: "#C6538C",
  Node: "#339933",
  "Node.js": "#339933",
  MongoDB: "#47A248",
  PostgreSQL: "#336791",
};

export function LanguageDot(language?: string) {
  const color = COLORS[language ?? ""] ?? "#8B5CF6";

  return `
    <circle
      cx="0"
      cy="0"
      r="5"
      fill="${color}"/>
  `;
}
