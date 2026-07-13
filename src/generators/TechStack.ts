import { badge } from "./Badge";

const stack = [
  ["Angular", "DD0031"],
  ["React", "61DAFB"],
  ["React Native", "20232A"],
  ["TypeScript", "3178C6"],
  ["Node.js", "339933"],
  ["Java", "F89820"],
  ["Python", "3776AB"],
  ["PostgreSQL", "336791"],
  ["MongoDB", "47A248"],
  ["AI", "8B5CF6"],
  ["Machine Learning", "EC4899"],
  ["Data Science", "14B8A6"],
];

export function techStack() {
  return stack.map(([name, color]) => badge(name, color)).join("\n");
}
