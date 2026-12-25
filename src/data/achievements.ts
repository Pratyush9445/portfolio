import type { Achievement } from './types';

/** Hackathons, competitions and awards go here. Publish an entry only once it is confirmed. */
export const achievements: Achievement[] = [
  {
    id: 'explainable-drowsiness',
    title: 'Made a safety model explain itself',
    detail: 'Paired a driver drowsiness classifier with SHAP and LIME, then put the reasoning in a React dashboard that analysts can use.',
    kind: 'Technical',
    date: '2026-04',
    href: '/projects/driver-drowsiness-detection',
    published: true,
  },
  {
    id: 'metaoptimus-automation',
    title: 'Automated operational reporting',
    detail: 'Built API-driven workflows that sync transaction data into Excel in real time for the MetaOptimus platform.',
    kind: 'Technical',
    date: '2025-04',
    href: '/projects/metaoptimus',
    published: true,
  },
  {
    id: 'hackathon-template',
    title: 'Hackathon name',
    detail: 'What was built, the team size and the placing.',
    kind: 'Hackathon',
    date: null,
    published: false,
  },
  {
    id: 'competition-template',
    title: 'Coding competition name',
    detail: 'Platform, rank and number of participants.',
    kind: 'Competition',
    date: null,
    published: false,
  },
];
