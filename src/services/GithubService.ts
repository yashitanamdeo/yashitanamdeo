import { Octokit } from "@octokit/rest";

export class GithubService {
  private client = new Octokit({
    auth: process.env.GITHUB_TOKEN,
  });

  async getProfile(username: string) {
    return (await this.client.users.getByUsername({ username })).data;
  }

  async getRepos(username: string) {
    return (
      await this.client.repos.listForUser({
        username,
        sort: "updated",
        per_page: 100,
      })
    ).data;
  }

  async getLanguages(owner: string, repo: string) {
    return (await this.client.repos.listLanguages({ owner, repo })).data;
  }
}
