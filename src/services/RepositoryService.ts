import { GithubService } from "./GithubService";
import { Repository } from "../types/Repository";

export class RepositoryService {
  constructor(private github = new GithubService()) {}

  async featured(username: string): Promise<Repository[]> {
    const repos = await this.github.getRepos(username);

    return repos
      .filter((repo) => !repo.fork)
      .sort((a, b) => b.stargazers_count - a.stargazers_count)
      .slice(0, 6);
  }
}
