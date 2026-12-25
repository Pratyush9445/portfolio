import type { CSSProperties } from 'react';

/** Horizontal bars with the value printed beside each one, so no axis or legend is needed. */
export function Bars({ items, unit }: { items: { name: string; count: number }[]; unit: string }) {
  const max = Math.max(...items.map((i) => i.count), 1);
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item.name} className="grid grid-cols-[minmax(4.5rem,max-content)_1fr_1.5rem] md:max-lg:grid-cols-[5rem_1fr_1.25rem] items-center gap-3 text-sm">
          <span className="truncate">{item.name}</span>
          <span aria-hidden="true" className="h-1.5"><span className="block h-full rounded-r-[3px] bg-inverted" style={{ width: `${(item.count / max) * 100}%` } as CSSProperties} /></span>
          <span className="mono text-right tabular-nums">{item.count}<span className="sr-only"> {unit}</span></span>
        </li>
      ))}
    </ul>
  );
}
