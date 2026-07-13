import { Stats } from "./Stats";
import { Languages } from "./Languages";
import { Contributions } from "./Contributions";
import { Activity } from "./Activity";
import { LatestRepo } from "./LatestRepo";
import { Quote } from "./Quote";

export function Dashboard() {
  const stats = Stats();
  const languages = Languages();
  const contributions = Contributions();
  const activity = Activity();
  const latestRepo = LatestRepo();
  const quote = Quote(1);

  return `
<svg width="1100" height="900" viewBox="0 0 1100 900" xmlns="http://www.w3.org/2000/svg">
  <rect x="20" y="20" width="1060" height="860" rx="28" fill="#0F172A" stroke="#334155" stroke-width="2"/>
  <text x="48" y="78" fill="#F8FAFC" font-size="34" font-weight="700">Engineering Dashboard</text>
  <text x="48" y="108" fill="#94A3B8" font-size="16">Generated weekly from the work behind the profile.</text>

  ${stats
    .map((stat, index) => {
      const x = 48 + index * 250;
      return `
      <rect x="${x}" y="140" width="220" height="110" rx="18" fill="#111827" stroke="#334155"/>
      <text x="${x + 24}" y="178" fill="#94A3B8" font-size="16">${stat.label}</text>
      <text x="${x + 24}" y="218" fill="#F8FAFC" font-size="30" font-weight="700">${stat.value}</text>
      `;
    })
    .join("")}

  <text x="48" y="330" fill="#F8FAFC" font-size="24" font-weight="700">Language Distribution</text>
  ${languages
    .map((lang, index) => {
      const y = 360 + index * 36;
      return `
      <text x="48" y="${y}" fill="#E2E8F0" font-size="16">${lang.name}</text>
      <rect x="180" y="${y - 12}" width="${lang.value * 2}" height="12" rx="6" fill="#8B5CF6"/>
      `;
    })
    .join("")}

  <text x="48" y="520" fill="#F8FAFC" font-size="24" font-weight="700">Coding This Week</text>
  ${contributions
    .map((item, index) => {
      const x = 48 + index * 120;
      return `
      <text x="${x}" y="560" fill="#94A3B8" font-size="14">${item.day}</text>
      <rect x="${x}" y="580" width="70" height="${item.value * 12}" rx="8" fill="#22C55E"/>
      `;
    })
    .join("")}

  <text x="48" y="720" fill="#F8FAFC" font-size="24" font-weight="700">Latest Repository</text>
  <rect x="48" y="740" width="460" height="100" rx="18" fill="#111827" stroke="#334155"/>
  <text x="72" y="772" fill="#F8FAFC" font-size="20">${latestRepo.name}</text>
  <text x="72" y="798" fill="#94A3B8" font-size="15">${latestRepo.description}</text>
  <text x="72" y="822" fill="#8B5CF6" font-size="14">${latestRepo.language} • ${latestRepo.updated}</text>

  <rect x="560" y="740" width="480" height="100" rx="18" fill="#111827" stroke="#334155"/>
  <text x="584" y="772" fill="#F8FAFC" font-size="20">Weekly Insight</text>
  <text x="584" y="804" fill="#E2E8F0" font-size="16">${quote}</text>
  <text x="584" y="822" fill="#94A3B8" font-size="14">${activity[0].label}: ${activity[0].value}</text>
</svg>
`;
}
