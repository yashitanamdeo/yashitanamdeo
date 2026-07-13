import { Chip } from "./Chip";
import { LanguageDot } from "./LanguageDot";
import { Repository } from "../types/Repository";
import { Theme } from "../core/Theme";

export function ProjectCard(
  repo: Repository,
  x: number,
  y: number,
  theme: "dark" | "light"
) {
  const t = Theme[theme];
  const description = (repo.description ?? "A polished project in progress.").slice(0, 72);
  const topics = repo.topics?.slice(0, 3) ?? [];

  return `

<a href="${repo.html_url}" target="_blank">
  <g>
    <rect
      x="${x}"
      y="${y}"
      width="360"
      height="190"
      rx="22"
      fill="${t.surface}"
      stroke="${t.border}"/>

    <rect
      x="${x}"
      y="${y}"
      width="360"
      height="4"
      fill="${t.accent}"/>

    <text
      x="${x + 24}"
      y="${y + 38}"
      font-size="22"
      font-weight="700"
      fill="${t.text}">
${repo.name}
    </text>

    <text
      x="${x + 24}"
      y="${y + 72}"
      font-size="15"
      fill="${t.secondary}">
${description}
    </text>

    <g transform="translate(${x + 28},${y + 132})">
      ${LanguageDot(repo.language)}
    </g>

    <text
      x="${x + 46}"
      y="${y + 136}"
      font-size="14"
      fill="${t.text}">
${repo.language ?? "Unknown"}
    </text>

    ${topics
      .map((topic, index) => Chip(topic, x + 24 + index * 95, y + 145))
      .join("")}

    <text
      x="${x + 24}"
      y="${y + 168}"
      font-size="14"
      fill="${t.secondary}">
★ ${repo.stargazers_count}  •  ⑂ ${repo.forks_count}
    </text>

    <text
      x="${x + 24}"
      y="${y + 186}"
      font-size="14"
      fill="${t.accent}">
↗ View Repository
    </text>
  </g>
</a>

`;
}
