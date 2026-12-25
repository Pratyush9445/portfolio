import type { ProjectStatus } from '../../data/types';

const mark: Record<ProjectStatus, string> = {
  Completed: 'bg-inverted border-[var(--color-text-primary)]',
  'In Progress': 'border-[var(--color-text-primary)] bg-[linear-gradient(90deg,var(--color-text-primary)_50%,transparent_50%)]',
  Concept: 'border-dashed border-[var(--color-text-secondary)]',
};

/** Fill shows progress: full, half or empty. The label carries the same meaning in words. */
export function Status({ status }: { status: ProjectStatus }) {
  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap text-sm">
      <span aria-hidden="true" className={`size-2.5 rounded-full border ${mark[status]}`} />
      {status}
    </span>
  );
}
