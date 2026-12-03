export interface GithubProject {
  name: string;
  html_url: string;
  description: string;
  stargazers_count: string;
  forks_count: string;
  language: string;
  topics?: string[];
}

export interface GithubSnapshotRepo extends GithubProject {
  full_name: string;
  fork: boolean;
  archived: boolean;
  pushed_at: string;
}

export interface GithubSnapshot {
  generatedAt: string;
  profile: {
    avatar_url: string;
    name: string | null;
    bio: string | null;
    location: string | null;
    company: string | null;
    public_repos: number;
  };
  repos: GithubSnapshotRepo[];
}
