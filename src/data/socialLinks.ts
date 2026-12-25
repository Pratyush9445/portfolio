import { siteConfig } from '../config/siteConfig';

export interface SocialLink { id: 'github' | 'linkedin' | 'leetcode' | 'email'; label: string; handle: string; href: string }

const { githubUsername, leetcodeUsername } = siteConfig;

export const socialLinks: SocialLink[] = [
  ...(githubUsername
    ? [{ id: 'github' as const, label: 'GitHub', handle: githubUsername, href: `https://github.com/${githubUsername}` }]
    : []),
  { id: 'linkedin', label: 'LinkedIn', handle: 'in/pratyushpurwar', href: 'https://linkedin.com/in/pratyushpurwar/' },
  ...(leetcodeUsername
    ? [{ id: 'leetcode' as const, label: 'LeetCode', handle: leetcodeUsername, href: `https://leetcode.com/u/${leetcodeUsername}/` }]
    : []),
  { id: 'email', label: 'Email', handle: 'er.purwarpratyush@gmail.com', href: 'mailto:er.purwarpratyush@gmail.com' },
];
