import { MetricCard } from "./MetricCard";
import { ProgressBar } from "./ProgressBar";
import { LanguageChart } from "./LanguageChart";
import { Radar } from "./Radar";

export function Dashboard(theme: "dark" | "light") {
  return `
<svg width="980" height="860" viewBox="0 0 980 860" xmlns="http://www.w3.org/2000/svg">
  <rect x="20" y="20" width="940" height="820" rx="28" fill="#0F172A" stroke="#334155" stroke-width="2"/>
  <text x="48" y="78" fill="#F8FAFC" font-size="34" font-weight="700">Engineering Dashboard</text>
  <text x="48" y="108" fill="#94A3B8" font-size="16">A snapshot of the systems, languages, and focus areas behind the work.</text>

  ${MetricCard({ title: "Repositories", value: "42", color: "#8B5CF6" }, 48, 140, theme)}
  ${MetricCard({ title: "Stars", value: "186", color: "#F59E0B" }, 330, 140, theme)}
  ${MetricCard({ title: "Followers", value: "97", color: "#10B981" }, 612, 140, theme)}
  ${MetricCard({ title: "Commits", value: "1300+", color: "#3B82F6" }, 48, 270, theme)}

  <text x="48" y="430" fill="#F8FAFC" font-size="24" font-weight="700">Language Usage</text>
  <g transform="translate(48,450)">
    ${LanguageChart()}
  </g>

  <text x="48" y="620" fill="#F8FAFC" font-size="24" font-weight="700">Engineering Strength</text>
  <g transform="translate(48,636)">
    ${ProgressBar(0, 0, 420, 94, theme)}
  </g>
  <text x="48" y="690" fill="#94A3B8" font-size="16">94% of the work is focused on product-grade systems and platform reliability.</text>

  <text x="520" y="430" fill="#F8FAFC" font-size="24" font-weight="700">Current Focus</text>
  <text x="520" y="470" fill="#E2E8F0" font-size="18">• Full Stack</text>
  <text x="520" y="500" fill="#E2E8F0" font-size="18">• Angular Architecture</text>
  <text x="520" y="530" fill="#E2E8F0" font-size="18">• AI Engineering</text>
  <text x="520" y="560" fill="#E2E8F0" font-size="18">• Machine Learning</text>

  <text x="520" y="620" fill="#F8FAFC" font-size="24" font-weight="700">Skill Radar</text>
  <g transform="translate(520,640)">
    ${Radar()}
  </g>
  <text x="520" y="780" fill="#94A3B8" font-size="15">Updated automatically every week</text>
</svg>
`;
}
