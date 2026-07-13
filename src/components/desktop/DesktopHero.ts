import { MenuBar } from "./MenuBar";
import { DynamicIsland } from "./DynamicIsland";
import { WeatherWidget } from "./WeatherWidget";
import { GithubWidget } from "./GithubWidget";
import { MusicWidget } from "./MusicWidget";
import { GoalWidget } from "./GoalWidget";
import { GlassCard } from "./GlassCard";
import { Colors } from "../../design/Colors";
import { Radius } from "../../design/Radius";
import { Animations } from "../../design/Animations";

export function DesktopHero(theme: "dark" | "light") {
  const accent = Colors.dark.accent;
  const surface = Colors.dark.surface;
  const surface2 = Colors.dark.surface2;
  const border = Colors.dark.border;

  const workspaceCard = GlassCard({
    x: 200,
    y: 220,
    width: 460,
    height: 300,
    radius: Radius.xl,
    id: 'workspace-card',
    accent,
    borderColor: border,
    content: `
      <rect x="26" y="26" width="408" height="248" rx="24" fill="rgba(248,250,252,0.92)"/>
      <rect x="46" y="52" width="140" height="14" rx="7" fill="#CBD5E1"/>
      <rect x="46" y="80" width="220" height="12" rx="6" fill="#94A3B8"/>
      <rect x="46" y="128" width="180" height="10" rx="5" fill="#8B5CF6" opacity="0.8"/>
      <rect x="46" y="154" width="120" height="10" rx="5" fill="#818CF8" opacity="0.8"/>
      <rect x="46" y="178" width="200" height="10" rx="5" fill="#94A3B8" opacity="0.7"/>
      <rect x="298" y="118" width="86" height="86" rx="24" fill="${surface2}" stroke="${border}"/>
      <circle cx="341" cy="161" r="28" fill="${accent}" opacity="0.9"/>
    `
  });

  const terminalCard = GlassCard({
    x: 220,
    y: 560,
    width: 300,
    height: 180,
    radius: Radius.xl,
    id: 'terminal-card',
    accent,
    borderColor: border,
    content: `
      <rect x="26" y="26" width="248" height="128" rx="20" fill="rgba(8,11,20,0.8)"/>
      <rect x="46" y="48" width="110" height="8" rx="4" fill="#CBD5E1"/>
      <rect x="46" y="70" width="180" height="8" rx="4" fill="#94A3B8"/>
      <rect x="46" y="92" width="150" height="8" rx="4" fill="#8B5CF6"/>
      <rect x="46" y="114" width="120" height="8" rx="4" fill="#818CF8"/>
    `
  });

  const metricCard = GlassCard({
    x: 560,
    y: 560,
    width: 220,
    height: 180,
    radius: Radius.xl,
    id: 'metric-card',
    accent,
    borderColor: border,
    content: `
      <text x="26" y="56" fill="${Colors.dark.text}" font-size="18" font-weight="700">Focus</text>
      <text x="26" y="96" fill="${Colors.dark.text}" font-size="36" font-weight="700">14</text>
      <text x="26" y="122" fill="${Colors.dark.secondary}" font-size="14">high-impact hours</text>
      <circle cx="168" cy="114" r="38" fill="${accent}" opacity="0.28"/>
      <circle cx="168" cy="114" r="26" fill="${accent}" opacity="0.72"/>
    `
  });

  return `
<svg width="1600" height="900" viewBox="0 0 1600 900" xmlns="http://www.w3.org/2000/svg">
  <rect width="1600" height="900" fill="${Colors.dark.bg}"/>
  <rect x="80" y="80" width="1440" height="740" rx="34" fill="${surface}" stroke="${border}" stroke-width="2"/>
  <rect x="80" y="80" width="1440" height="740" rx="34" fill="url(#desktop-bg)"/>
  <defs>
    <linearGradient id="desktop-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#121A2C"/>
      <stop offset="50%" stop-color="#1B2340"/>
      <stop offset="100%" stop-color="#090D17"/>
    </linearGradient>
    <radialGradient id="aurora" cx="0.25" cy="0.25" r="0.85">
      <stop offset="0%" stop-color="#8B5CF6" stop-opacity="0.24"/>
      <stop offset="45%" stop-color="#6366F1" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#0B1020" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect x="80" y="80" width="1440" height="740" rx="34" fill="url(#aurora)"/>
  <g opacity="0.9">
    <circle cx="220" cy="180" r="2.2" fill="#F8FAFC">
      <animate attributeName="opacity" values="0.5;1;0.5" dur="${Animations.stars[0]}" repeatCount="indefinite"/>
    </circle>
    <circle cx="420" cy="220" r="1.8" fill="#E2E8F0">
      <animate attributeName="opacity" values="0.7;0.95;0.7" dur="${Animations.stars[1]}" repeatCount="indefinite"/>
    </circle>
    <circle cx="660" cy="170" r="2.8" fill="#F8FAFC">
      <animate attributeName="opacity" values="0.4;1;0.4" dur="${Animations.stars[2]}" repeatCount="indefinite"/>
    </circle>
    <circle cx="1120" cy="190" r="1.8" fill="#CBD5E1">
      <animate attributeName="opacity" values="0.6;0.95;0.6" dur="${Animations.stars[3]}" repeatCount="indefinite"/>
    </circle>
    <circle cx="1380" cy="210" r="2.4" fill="#F8FAFC">
      <animate attributeName="opacity" values="0.5;1;0.5" dur="${Animations.stars[0]}" repeatCount="indefinite"/>
    </circle>
    <circle cx="1020" cy="300" r="1.4" fill="#E2E8F0">
      <animate attributeName="opacity" values="0.7;1;0.7" dur="${Animations.stars[1]}" repeatCount="indefinite"/>
    </circle>
    <circle cx="320" cy="340" r="1.2" fill="#F8FAFC">
      <animate attributeName="opacity" values="0.65;0.95;0.65" dur="${Animations.stars[2]}" repeatCount="indefinite"/>
    </circle>
    <circle cx="1260" cy="360" r="2.0" fill="#CBD5E1">
      <animate attributeName="opacity" values="0.55;0.9;0.55" dur="${Animations.stars[3]}" repeatCount="indefinite"/>
    </circle>
  </g>
  <g opacity="0.45">
    <line x1="170" y1="120" x2="170" y2="160" stroke="rgba(248,250,252,0.35)" stroke-width="1">
      <animate attributeName="opacity" values="0.2;0.7;0.2" dur="${Animations.rain}" repeatCount="indefinite"/>
    </line>
    <line x1="250" y1="120" x2="250" y2="172" stroke="rgba(248,250,252,0.25)" stroke-width="1">
      <animate attributeName="opacity" values="0.2;0.75;0.2" dur="${Animations.rain}" repeatCount="indefinite"/>
    </line>
    <line x1="330" y1="125" x2="330" y2="188" stroke="rgba(248,250,252,0.3)" stroke-width="1">
      <animate attributeName="opacity" values="0.18;0.7;0.18" dur="${Animations.rain}" repeatCount="indefinite"/>
    </line>
    <line x1="410" y1="115" x2="410" y2="166" stroke="rgba(248,250,252,0.24)" stroke-width="1">
      <animate attributeName="opacity" values="0.2;0.65;0.2" dur="${Animations.rain}" repeatCount="indefinite"/>
    </line>
    <line x1="490" y1="124" x2="490" y2="180" stroke="rgba(248,250,252,0.28)" stroke-width="1">
      <animate attributeName="opacity" values="0.15;0.7;0.15" dur="${Animations.rain}" repeatCount="indefinite"/>
    </line>
    <line x1="570" y1="118" x2="570" y2="174" stroke="rgba(248,250,252,0.22)" stroke-width="1">
      <animate attributeName="opacity" values="0.2;0.6;0.2" dur="${Animations.rain}" repeatCount="indefinite"/>
    </line>
    <line x1="650" y1="130" x2="650" y2="188" stroke="rgba(248,250,252,0.2)" stroke-width="1">
      <animate attributeName="opacity" values="0.18;0.72;0.18" dur="${Animations.rain}" repeatCount="indefinite"/>
    </line>
    <line x1="730" y1="122" x2="730" y2="180" stroke="rgba(248,250,252,0.25)" stroke-width="1">
      <animate attributeName="opacity" values="0.2;0.7;0.2" dur="${Animations.rain}" repeatCount="indefinite"/>
    </line>
    <line x1="810" y1="128" x2="810" y2="190" stroke="rgba(248,250,252,0.22)" stroke-width="1">
      <animate attributeName="opacity" values="0.16;0.68;0.16" dur="${Animations.rain}" repeatCount="indefinite"/>
    </line>
    <line x1="890" y1="118" x2="890" y2="176" stroke="rgba(248,250,252,0.24)" stroke-width="1">
      <animate attributeName="opacity" values="0.2;0.66;0.2" dur="${Animations.rain}" repeatCount="indefinite"/>
    </line>
  </g>

  ${MenuBar(theme)}
  ${DynamicIsland()}
  ${WeatherWidget()}
  ${GithubWidget()}
  ${MusicWidget()}
  ${GoalWidget()}

  ${workspaceCard}
  ${terminalCard}
  ${metricCard}

  <text x="220" y="780" fill="${Colors.dark.text}" font-size="28" font-weight="700" font-family="Inter, system-ui, sans-serif">Yashita Namdeo</text>
  <text x="220" y="812" fill="${Colors.dark.secondary}" font-size="20" font-family="Inter, system-ui, sans-serif">Senior Software Engineer</text>
  <text x="220" y="842" fill="${accent}" font-size="18" font-family="Inter, system-ui, sans-serif">Building products that scale.</text>
</svg>
`;
}
