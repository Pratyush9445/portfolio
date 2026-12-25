export type ProjectStatus = 'Completed' | 'In Progress' | 'Concept';
export type ProjectArea = 'Platform' | 'Data' | 'AI' | 'Full-stack';

/** Names of the Hairline figures used as project artwork. */
export type FigureName =
  | 'branches' | 'cabinet' | 'dish' | 'drawer' | 'exploded' | 'hub' | 'keyboard' | 'laptop'
  | 'loupe' | 'padlock' | 'patch' | 'phosphor' | 'plot' | 'plug' | 'rebuild' | 'relay' | 'router'
  | 'settle' | 'sieve' | 'slow' | 'stack' | 'terminal' | 'terrain' | 'vault';

export interface ArchNode {
  id: string;
  label: string;
  /** Zero-based grid position. Keep col within 0-4 and row within 0-2. */
  col: number;
  row: number;
  detail: string;
}

export interface Project {
  slug: string;
  no: string;
  title: string;
  summary: string;
  area: ProjectArea;
  status: ProjectStatus;
  /** false removes the entry from the production bundle entirely. */
  published: boolean;
  featured?: boolean;
  period?: { start: string; end: string | null };
  figure: FigureName;
  stack: string[];
  links: { github?: string; live?: string };
  problem: string;
  solution: string;
  implementation: string[];
  challenges: { title: string; detail: string }[];
  features: string[];
  architecture: { nodes: ArchNode[]; edges: [string, string][] };
}

export interface Experience {
  id: string;
  company: string;
  title: string;
  employmentType: string;
  /** "YYYY-MM". Leave start null until the dates are confirmed. */
  start: string | null;
  end: string | null;
  location: string | null;
  /** Path under /public, for example "/logos/unessa.svg". Falls back to initials. */
  logo?: string;
  published: boolean;
  summary: string;
  responsibilities: string[];
  stack: string[];
  achievements: { situation: string; task: string; action: string; result: string }[];
  links: { label: string; href: string }[];
}

export type SkillLevel = 'proficient' | 'applied' | 'learning';
export interface Skill { name: string; level: SkillLevel; icon?: string; note?: string }
export interface SkillGroup { id: string; title: string; skills: Skill[] }

export interface Certification {
  id: string;
  title: string;
  provider: string;
  topic: string;
  /** "YYYY-MM" */
  date: string | null;
  credentialId: string | null;
  /** Path under /public, for example "/certificates/nptel.webp" */
  image: string | null;
  verifyUrl: string | null;
  status: 'earned' | 'in-progress' | 'planned';
  published: boolean;
}

export interface EducationEntry {
  id: string;
  institution: string;
  qualification: string;
  specialization: string | null;
  start: string;
  end: string;
  location: string;
  score: { label: string; value: string } | null;
  coursework: string[];
  projects: { label: string; slug: string }[];
  published: boolean;
}

export interface Achievement {
  id: string;
  title: string;
  detail: string;
  kind: 'Hackathon' | 'Competition' | 'Award' | 'Technical';
  date: string | null;
  href?: string;
  published: boolean;
}
