import { Button } from '@astryxdesign/core/Button';
import { EmptyState } from '@astryxdesign/core/EmptyState';
import { Skeleton } from '@astryxdesign/core/Skeleton';
import { useEffect, useMemo, useState } from 'react';
import { formatDay } from '../utils/date';
import { fetchGitHub, heatmapDays, languageCounts, openSource, type GitHubData } from '../utils/github';
import { Bars } from './Bars';
import { Counter } from './ui/Counter';

const shade = (n: number) => (n === 0 ? 'var(--color-border)' : `color-mix(in srgb, var(--color-text-primary) ${[0, 35, 55, 78, 100][Math.min(4, Math.ceil(n / 2))]}%, var(--color-background-body))`);
const describe: Record<string, string> = { PullRequestEvent: 'Pull request in', IssuesEvent: 'Issue in', PushEvent: 'Commits to' };

function Heatmap({ data }: { data: GitHubData }) {
  const days = useMemo(() => heatmapDays(data.events), [data]);
  const [hover, setHover] = useState<string | null>(null);
  const total = days.reduce((sum, d) => sum + d.count, 0);
  return (
    <div className="cell cell-pad md:col-span-2">
      <h3 className="h-card">Public events, last 13 weeks</h3>
      <div className="mt-5 grid grid-flow-col grid-rows-7 justify-start gap-[3px]" role="img" aria-label={`${total} public GitHub events in the last 13 weeks`} onPointerLeave={() => setHover(null)}>
        {days.map((d) => (
          <span key={d.date} className="size-[clamp(14px,1.8vw,20px)] rounded-[2px]" style={{ background: shade(d.count) }} onPointerEnter={() => setHover(`${formatDay(d.date)}: ${d.count} ${d.count === 1 ? 'event' : 'events'}`)} />
        ))}
      </div>
      <p className="mono dim mt-4">{hover ?? `${total} ${total === 1 ? 'event' : 'events'}. GitHub's public feed holds the latest 100.`}</p>
    </div>
  );
}

export default function GitHubPanels({ username }: { username: string }) {
  const [state, setState] = useState<{ data?: GitHubData; error?: string }>({});
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let cancelled = false;
    setState({});
    fetchGitHub(username).then((data) => !cancelled && setState({ data }), (e: Error) => !cancelled && setState({ error: e.message }));
    return () => { cancelled = true; };
  }, [username, attempt]);

  const profileUrl = `https://github.com/${username}`;
  if (state.error) {
    return (
      <div className="cell p-8 md:col-span-3">
        <EmptyState
          title={state.error === 'rate-limit' ? 'GitHub is limiting requests right now' : 'GitHub did not respond'}
          description={state.error === 'rate-limit' ? 'The hourly limit for this network is used up. The profile has everything.' : 'Try again, or open the profile directly.'}
          actions={<><Button label="Try again" onClick={() => setAttempt((n) => n + 1)} /><Button label="Open GitHub" variant="primary" href={profileUrl} /></>}
        />
      </div>
    );
  }
  if (!state.data) {
    return <>{[2, 1, 1, 2].map((span, i) => <div key={i} aria-busy="true" className={`cell p-8 ${span === 2 ? 'md:col-span-2' : ''}`}><Skeleton width="100%" height={190} /></div>)}</>;
  }

  const { data } = state;
  const languages = languageCounts(data.repos);
  const contributions = openSource(data.events, username);
  const repos = data.repos.filter((r) => !r.fork).sort((a, b) => b.stargazers_count - a.stargazers_count || b.pushed_at.localeCompare(a.pushed_at)).slice(0, 4);
  return (
    <>
      <Heatmap data={data} />
      <div className="cell flex flex-col justify-between gap-6 cell-pad">
        <div><p className="text-6xl tracking-[-0.05em]"><Counter value={data.user.public_repos} /></p><p className="dim mt-1">public repositories</p></div>
        <a className="link w-fit py-1 text-sm" href={profileUrl}>github.com/{username}</a>
      </div>
      <div className="cell cell-pad">
        <h3 className="h-card mb-5">Repositories by main language</h3>
        {languages.length ? <Bars items={languages} unit="repositories" /> : <p className="dim">No language data yet.</p>}
      </div>
      <div className="cell cell-pad md:col-span-2">
        <h3 className="h-card">Featured repositories</h3>
        <ul className="mt-4 divide-y divide-border">
          {repos.map((r) => (
            <li key={r.id} className="py-3"><a className="link inline-block py-1 font-medium" href={r.html_url}>{r.name}</a><p className="dim mt-0.5 text-sm">{[r.description, r.language].filter(Boolean).join(' · ')}</p></li>
          ))}
        </ul>
        {contributions.length > 0 && (
          <>
            <h3 className="h-card mt-6">Recent open-source work</h3>
            <ul className="dim mt-3 space-y-1.5 text-sm">{contributions.map((e) => <li key={e.id}>{describe[e.type]} <a className="link" href={e.payload.pull_request?.html_url ?? `https://github.com/${e.repo.name}`}>{e.repo.name}</a>, {formatDay(e.created_at.slice(0, 10))}</li>)}</ul>
          </>
        )}
      </div>
    </>
  );
}
