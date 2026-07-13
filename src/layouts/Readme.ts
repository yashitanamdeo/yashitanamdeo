import { AnalyticsCard } from "../components/Analytics/AnalyticsCard";
import { RepoCard } from "../components/Projects/RepoCard";
import { TimelineCard } from "../components/Timeline/TimelineCard";
import { FooterCard } from "../components/Footer/FooterCard";
import { buildReadmeTemplate } from "../templates/READMETemplate";

export function buildReadme() {
  const analytics = AnalyticsCard();
  const projects = [
    RepoCard({
      name: "angular-state-machine",
      description: "A small state machine library for Angular apps.",
      language: "TypeScript",
      topics: ["Angular", "State Management"],
      updatedAt: "2026-07-10",
    }),
    RepoCard({
      name: "react-native-starter",
      description: "A polished React Native starter template.",
      language: "TypeScript",
      topics: ["React Native", "Mobile"],
      updatedAt: "2026-07-08",
    }),
  ].join("\n\n");

  const timeline = TimelineCard();
  const footer = FooterCard();

  return buildReadmeTemplate({
    hero: "",
    analytics,
    projects,
    timeline,
    footer,
  });
}
