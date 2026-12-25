import { useId, useMemo, useState } from 'react';
import type { ArchNode, Project } from '../../data/types';

const W = 148;
const H = 48;

interface Layout { width: number; height: number; at: (n: ArchNode) => { x: number; y: number }; vertical: boolean }

const wide: Layout = { width: 1000, height: 330, vertical: false, at: (n) => ({ x: 84 + n.col * 208, y: 55 + n.row * 110 }) };
const tall: Layout = { width: 340, height: 500, vertical: true, at: (n) => ({ x: 58 + n.row * 112, y: 40 + n.col * 105 }) };

function edgePath(a: ArchNode, b: ArchNode, l: Layout, w: number, h: number): string {
  const p = l.at(a);
  const q = l.at(b);
  const main = b.col - a.col;
  if (main === 0) {
    // Same column: straight along the cross axis.
    const s = Math.sign(b.row - a.row);
    return l.vertical ? `M${p.x + (s * w) / 2} ${p.y}H${q.x - (s * w) / 2}` : `M${p.x} ${p.y + (s * h) / 2}V${q.y - (s * h) / 2}`;
  }
  const s = Math.sign(main);
  if (l.vertical) {
    const y1 = p.y + (s * h) / 2;
    const y2 = q.y - (s * h) / 2;
    if (p.x === q.x) return `M${p.x} ${y1}V${y2}`;
    const mid = y2 - s * 26;
    return `M${p.x} ${y1}V${mid}H${q.x}V${y2}`;
  }
  const x1 = p.x + (s * w) / 2;
  const x2 = q.x - (s * w) / 2;
  if (p.y === q.y) return `M${x1} ${p.y}H${x2}`;
  const mid = x2 - s * 30;
  return `M${x1} ${p.y}H${mid}V${q.y}H${x2}`;
}

function Drawing({ arch, layout, active, onPick, className }: { arch: Project['architecture']; layout: Layout; active: string | null; onPick: (id: string) => void; className: string }) {
  const nodes = useMemo(() => new Map(arch.nodes.map((n) => [n.id, n])), [arch]);
  const linked = useMemo(() => new Set(active ? [active, ...arch.edges.filter((e) => e.includes(active)).flat()] : []), [active, arch]);
  const w = layout.vertical ? 104 : W;
  const h = layout.vertical ? 42 : H;
  return (
    <svg viewBox={`0 0 ${layout.width} ${layout.height}`} className={`w-full ${className}`} role="group" aria-label="Architecture diagram. Choose a component to read what it does.">
      {arch.edges.map(([from, to], i) => {
        const d = edgePath(nodes.get(from)!, nodes.get(to)!, layout, w, h);
        const lit = active === from || active === to;
        return (
          <g key={`${from}-${to}`} fill="none" strokeWidth={1}>
            <path d={d} stroke={lit ? 'var(--color-text-primary)' : 'var(--color-border-emphasized)'} opacity={active && !lit ? 0.4 : 1} style={{ transition: 'stroke 200ms, opacity 200ms' }} />
            <path d={d} pathLength={100} className="flow" stroke="var(--color-text-primary)" strokeWidth={2.5} strokeLinecap="round" style={{ '--i': i } as React.CSSProperties} />
          </g>
        );
      })}
      {arch.nodes.map((n) => {
        const { x, y } = layout.at(n);
        const on = active === n.id;
        return (
          <g
            key={n.id} role="button" tabIndex={0} aria-pressed={on} aria-label={`${n.label}. ${n.detail}`}
            onClick={() => onPick(n.id)} onPointerEnter={(e) => e.pointerType === 'mouse' && onPick(n.id)} onFocus={() => onPick(n.id)}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onPick(n.id); } }}
            className="arch-node cursor-pointer" opacity={active && !linked.has(n.id) ? 0.55 : 1} style={{ transition: 'opacity 200ms' }}
          >
            <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={3} fill={on ? 'var(--color-text-primary)' : 'var(--color-background-surface)'} stroke={on ? 'var(--color-text-primary)' : 'var(--color-border-emphasized)'} style={{ transition: 'fill 200ms, stroke 200ms' }} />
            <text x={x} y={y} dy="0.35em" textAnchor="middle" fontSize={layout.vertical ? 12.5 : 15} fill={on ? 'var(--color-background-body)' : 'var(--color-text-primary)'} style={{ fontFamily: 'var(--font-family-body)', transition: 'fill 200ms' }}>{n.label}</text>
          </g>
        );
      })}
    </svg>
  );
}

export function Architecture({ project }: { project: Project }) {
  const arch = project.architecture;
  const [active, setActive] = useState<string | null>(null);
  const node = arch.nodes.find((n) => n.id === active);
  const id = useId();
  return (
    <figure className="border border-border bg-surface">
      <div className="p-3 md:p-8" onPointerLeave={(e) => e.pointerType === 'mouse' && setActive(null)}>
        <Drawing arch={arch} layout={wide} active={active} onPick={setActive} className="hidden md:block" />
        <Drawing arch={arch} layout={tall} active={active} onPick={setActive} className="mx-auto max-w-[380px] md:hidden" />
      </div>
      <figcaption id={id} aria-live="polite" className="flex min-h-[4.5rem] items-center border-t border-border px-5 py-3 md:px-8">
        <span className="text-[0.95rem]">
          {node ? <><strong className="font-medium">{node.label}.</strong> <span className="dim">{node.detail}</span></> : <span className="dim">Choose a component to see what it does and what it connects to.</span>}
        </span>
      </figcaption>
    </figure>
  );
}
