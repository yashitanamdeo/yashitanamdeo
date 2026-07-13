export function RepoCard({
  name,
  description,
  language,
  topics,
  updatedAt,
}: {
  name: string;
  description?: string;
  language?: string;
  topics?: string[];
  updatedAt?: string;
}) {
  const safeName = name || "Untitled Project";
  const safeDescription = description || "A recently updated project";
  const safeLanguage = language || "Unknown";
  const safeTopics = topics?.slice(0, 3) ?? [];
  const updated = updatedAt ? new Date(updatedAt).toLocaleDateString("en", { month: "short", day: "numeric", year: "numeric" }) : "Recently updated";

  return `
<svg width="320" height="220" viewBox="0 0 320 220" xmlns="http://www.w3.org/2000/svg">
  <rect x="8" y="8" width="304" height="204" rx="20" fill="#111827" stroke="#334155" stroke-width="2"/>
  <text x="24" y="48" fill="#F8FAFC" font-family="Segoe UI, sans-serif" font-size="20" font-weight="700">${safeName}</text>
  <text x="24" y="78" fill="#94A3B8" font-family="Segoe UI, sans-serif" font-size="13">${safeDescription}</text>
  <rect x="24" y="102" width="88" height="28" rx="14" fill="#1E293B"/>
  <text x="36" y="121" fill="#E2E8F0" font-family="Segoe UI, sans-serif" font-size="12" font-weight="700">${safeLanguage}</text>
  <text x="24" y="158" fill="#8B5CF6" font-family="Segoe UI, sans-serif" font-size="13" font-weight="600">${safeTopics.join(" • ") || "Open Source"}</text>
  <text x="24" y="188" fill="#64748B" font-family="Segoe UI, sans-serif" font-size="12">Updated ${updated}</text>
</svg>
`;
}
