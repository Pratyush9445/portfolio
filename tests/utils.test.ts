import { describe, expect, it, vi } from 'vitest';
import { isEmail, isEmailConfigured, mailtoHref, sendContact } from '../src/utils/contact';
import { duration, formatRange } from '../src/utils/date';
import { heatmapDays, languageCounts, openSource, type GitHubEvent, type Repo } from '../src/utils/github';
import { growthSeries } from '../src/utils/growth';
import { relatedPosts, searchPosts } from '../src/utils/search';
import { readPosts } from '../vite.content';

const send = vi.hoisted(() => vi.fn());
vi.mock('@emailjs/browser', () => ({ send }));
const details = { visitor: 'recruiter', intention: 'hire', name: ' Asha & Co ', email: ' asha@example.com ' } as const;

describe('contact', () => {
  it('checks addresses', () => {
    expect(['a@b.co', 'first.last@company.com'].every(isEmail)).toBe(true);
    expect(['', 'a@b', 'a b@c.com', '@c.com'].some(isEmail)).toBe(false);
  });
  it('needs all three keys', () => {
    expect(isEmailConfigured({ serviceId: 'a', templateId: 'b', publicKey: '' })).toBe(false);
    expect(isEmailConfigured({ serviceId: 'a', templateId: 'b', publicKey: 'c' })).toBe(true);
  });
  it('escapes the mailto draft', () => {
    const url = new URL(mailtoHref(details));
    expect(url.searchParams.get('body')).toContain('Name: Asha & Co\r\nEmail: asha@example.com\r\nI am: HR / Recruiter\r\nIntention: Looking to hire');
  });
  it('succeeds only on a 200', async () => {
    send.mockResolvedValueOnce({ status: 200 });
    await expect(sendContact(details)).resolves.toBeUndefined();
    expect(send.mock.calls[0]![2]).toMatchObject({ category: 'HR / Recruiter', intention: 'Looking to hire', from_name: 'Asha & Co', reply_to: 'asha@example.com' });
    send.mockResolvedValueOnce({ status: 202 });
    await expect(sendContact(details)).rejects.toThrow();
    send.mockRejectedValueOnce(new Error('offline'));
    await expect(sendContact(details)).rejects.toThrow('offline');
  });
});

describe('dates', () => {
  it('counts both end months', () => expect(duration('2026-04', '2026-06')).toBe('3 mo'));
  it('handles open and missing dates', () => {
    expect(formatRange('2025-04', null)).toBe('Apr 2025 to present');
    expect(formatRange(null, null)).toBe('Dates to be confirmed');
  });
});

describe('github', () => {
  it('ignores forks when counting languages', () => {
    const repo = (language: string, fork = false) => ({ language, fork }) as Repo;
    expect(languageCounts([repo('Python'), repo('Python'), repo('Java'), repo('Go', true)])).toEqual([{ name: 'Python', count: 2 }, { name: 'Java', count: 1 }]);
  });
  it('builds thirteen weeks ending today', () => {
    const today = new Date('2026-12-25T10:00:00Z');
    const days = heatmapDays([{ created_at: '2026-12-25T01:00:00Z' }, { created_at: '2026-12-25T02:00:00Z' }], today);
    expect(days.at(-1)).toEqual({ date: '2026-12-25', count: 2 });
    expect(new Date(days[0]!.date).getUTCDay()).toBe(0);
  });
  it('finds work on other people\'s repositories', () => {
    const ev = (name: string) => ({ type: 'PullRequestEvent', repo: { name } }) as GitHubEvent;
    expect(openSource([ev('Me/a'), ev('them/b')], 'me')).toHaveLength(1);
  });
});

it('growth chart only ever rises', () => {
  const totals = growthSeries().map((p) => p.total);
  expect(totals).toEqual([...totals].sort((a, b) => a - b));
});

describe('blog search', () => {
  const posts = readPosts();
  it('needs every word and respects the category', () => {
    expect(searchPosts(posts, 'docker').length).toBeGreaterThan(0);
    expect(searchPosts(posts, 'docker zzzz')).toHaveLength(0);
    expect(searchPosts(posts, '', posts[0]!.category).every((p) => p.category === posts[0]!.category)).toBe(true);
  });
  it('never relates an article to itself', () => expect(relatedPosts(posts, posts[0]!).map((p) => p.slug)).not.toContain(posts[0]!.slug));
});
