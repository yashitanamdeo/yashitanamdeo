import { hero } from "../sections/Hero";
import { engineeringPhilosophy } from "../sections/EngineeringPhilosophy";
import { journeyTimeline } from "../sections/JourneyTimeline";
import { currentFocusDashboard } from "../sections/CurrentFocusDashboardSection";
import { projects } from "../sections/Projects";
import { analytics } from "../sections/Analytics";
import { techUniverse } from "../sections/TechUniverseSection";
import { githubActivity } from "../sections/GitHubActivitySection";
import { terminalSection } from "../sections/TerminalSection";
import { footer } from "../sections/Footer";

export function buildREADME(existing: string) {
  return `
${hero()}

${engineeringPhilosophy()}

${journeyTimeline()}

${currentFocusDashboard()}

${projects()}

${analytics()}

${techUniverse()}

${terminalSection()}

${githubActivity()}

<!-- EXISTING README START -->

${existing}

<!-- EXISTING README END -->

${footer()}
`;
}
