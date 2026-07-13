export interface Stat {
  label: string;
  value: string;
}

export function Stats() {
  return [
    { label: "Repositories", value: "42" },
    { label: "Stars", value: "180+" },
    { label: "Followers", value: "97" },
    { label: "Commits", value: "1300+" },
  ];
}
