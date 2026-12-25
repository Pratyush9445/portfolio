export interface Repo { id: number; name: string; html_url: string; description: string | null; language: string | null; stargazers_count: number; fork: boolean; pushed_at: string }
export interface GitHubEvent { id: string; type: string; created_at: string; repo: { name: string }; payload: { action?: string; size?: number; ref_type?: string; pull_request?: { html_url: string; title?: string } } }
export interface GitHubData { user: { public_repos: number; followers: number; created_at: string }; repos: Repo[]; events: GitHubEvent[] }

let cache: Promise<GitHubData> | null = null;

/** Public, unauthenticated REST calls: 60 an hour per visitor, so results are kept for the visit. */
export function fetchGitHub(username: string): Promise<GitHubData> {
  cache ??= (async () => {
    const get = async <T,>(path: string): Promise<T> => {
      const res = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}${path}`, { headers: { Accept: 'application/vnd.github+json' } });
      if (!res.ok) throw new Error(res.status === 403 || res.status === 429 ? 'rate-limit' : 'unavailable');
      return res.json() as Promise<T>;
    };
    const [user, repos, events] = await Promise.all([
      get<GitHubData['user']>(''),
      get<Repo[]>('/repos?per_page=100&sort=pushed'),
      get<GitHubEvent[]>('/events/public?per_page=100'),
    ]);
    return { user, repos, events };
  })();
  cache.catch(() => { cache = null; });
  return cache;
}

export function languageCounts(repos: Repo[]): { name: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const r of repos) if (!r.fork && r.language) counts.set(r.language, (counts.get(r.language) ?? 0) + 1);
  return [...counts].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name)).slice(0, 6);
}

export interface Day { date: string; count: number }

/** Thirteen weeks of days ending today, each with its number of public events. Weeks start on Sunday. */
export function heatmapDays(events: Pick<GitHubEvent, 'created_at'>[], today = new Date()): Day[] {
  const counts = new Map<string, number>();
  for (const e of events) {
    const d = e.created_at.slice(0, 10);
    counts.set(d, (counts.get(d) ?? 0) + 1);
  }
  const end = Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate());
  const total = 12 * 7 + today.getUTCDay() + 1;
  return Array.from({ length: total }, (_, i) => {
    const date = new Date(end - (total - 1 - i) * 86_400_000).toISOString().slice(0, 10);
    return { date, count: counts.get(date) ?? 0 };
  });
}

/** Pull requests and pushes to repositories owned by someone else. */
export function openSource(events: GitHubEvent[], username: string): GitHubEvent[] {
  const own = `${username.toLowerCase()}/`;
  return events.filter((e) => (e.type === 'PullRequestEvent' || e.type === 'IssuesEvent' || e.type === 'PushEvent') && !e.repo.name.toLowerCase().startsWith(own)).slice(0, 4);
}
