export interface Repository {
  name: string;
  description: string;
  homepage?: string;
  html_url: string;
  language?: string;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  topics: string[];
}
