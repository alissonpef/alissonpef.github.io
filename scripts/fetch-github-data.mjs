// Fetches the GitHub profile and public repositories once, at build time, and
// writes them to public/github-data.json. The site reads this snapshot instead
// of calling the GitHub API from every visitor's browser (unauthenticated calls
// are limited to 60 per hour per IP, which can break the page).
//
// Usage: node scripts/fetch-github-data.mjs
// Set GITHUB_TOKEN to use the authenticated rate limit (CI does this).
//
// On any failure the script logs a warning and exits 0 without writing the
// file, so the build still succeeds and the site falls back to the live API.

import { readFile, writeFile, mkdir } from 'node:fs/promises';
import process from 'node:process';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const outFile = resolve(root, 'public', 'github-data.json');

const getUsername = async () => {
  if (process.env.GITHUB_USERNAME) return process.env.GITHUB_USERNAME;
  const config = await readFile(resolve(root, 'gitprofile.config.ts'), 'utf8');
  const match = config.match(/username:\s*'([^']+)'/);
  if (!match) throw new Error('GitHub username not found in config');
  return match[1];
};

const request = async (path) => {
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'portfolio-build',
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  const response = await fetch(`https://api.github.com${path}`, { headers });
  if (!response.ok) {
    throw new Error(`GET ${path} -> ${response.status} ${response.statusText}`);
  }
  return response.json();
};

const fetchAllRepos = async (username) => {
  const repos = [];
  for (let page = 1; page <= 10; page++) {
    const batch = await request(
      `/users/${username}/repos?type=owner&per_page=100&page=${page}`,
    );
    repos.push(...batch);
    if (batch.length < 100) break;
  }
  return repos;
};

const main = async () => {
  const username = await getUsername();
  const [user, repos] = await Promise.all([
    request(`/users/${username}`),
    fetchAllRepos(username),
  ]);

  const data = {
    generatedAt: new Date().toISOString(),
    profile: {
      avatar_url: user.avatar_url,
      name: user.name,
      bio: user.bio,
      location: user.location,
      company: user.company,
      public_repos: user.public_repos,
    },
    repos: repos.map((repo) => ({
      name: repo.name,
      full_name: repo.full_name,
      html_url: repo.html_url,
      description: repo.description || '',
      stargazers_count: repo.stargazers_count,
      forks_count: repo.forks_count,
      language: repo.language || '',
      topics: repo.topics || [],
      fork: repo.fork,
      archived: repo.archived,
      pushed_at: repo.pushed_at,
    })),
  };

  await mkdir(dirname(outFile), { recursive: true });
  await writeFile(outFile, JSON.stringify(data, null, 2) + '\n', 'utf8');
  console.log(
    `github-data.json: ${data.repos.length} repos for ${username} (${data.generatedAt})`,
  );
};

main().catch((error) => {
  console.warn(
    `Skipping GitHub snapshot, the site will use the live API: ${error.message}`,
  );
});
