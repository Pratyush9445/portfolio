import { Area, AreaChart, CartesianGrid, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { useReducedMotion } from '../hooks/useMedia';
import { formatMonth } from '../utils/date';
import { growthSeries, type GrowthPoint } from '../utils/growth';

const points = growthSeries();
const byT = new Map(points.map((p) => [p.t, p]));

function Tip({ active, payload }: { active?: boolean; payload?: readonly { payload?: GrowthPoint }[] }) {
  const p = payload?.[0]?.payload;
  if (!active || !p) return null;
  return (
    <div className="max-w-[260px] rounded-md border border-border bg-popover p-3 text-sm">
      <p className="mono dim">{formatMonth(p.month)}</p>
      <p className="mt-1">{p.label}</p>
      {p.added.length > 0 && <p className="dim mt-1.5">Added {p.added.join(', ')}</p>}
    </div>
  );
}

export default function GrowthChart() {
  const reduced = useReducedMotion();
  return (
    <figure className="flex h-[380px] flex-col p-5">
      <figcaption>
        <p className="h-card">Technologies put to work</p>
        <p className="dim mt-1 text-sm">Running total from dated projects and roles only.</p>
      </figcaption>
      <div className="mt-4 min-h-0 flex-1" aria-hidden="true">
        <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 400, height: 240 }}>
          <AreaChart data={points} margin={{ top: 24, right: 22, bottom: 0, left: -28 }} accessibilityLayer={false}>
            <defs>
              <linearGradient id="growth-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--color-text-primary)" stopOpacity={0.16} />
                <stop offset="100%" stopColor="var(--color-text-primary)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="var(--color-border)" vertical={false} />
            <XAxis dataKey="t" type="number" domain={[0, 'dataMax']} ticks={points.map((p) => p.t)} tickFormatter={(t: number) => formatMonth(byT.get(t)?.month ?? '')} tick={{ fill: 'var(--color-text-secondary)', fontSize: 12 }} tickLine={false} axisLine={{ stroke: 'var(--color-border)' }} interval="preserveStartEnd" />
            <YAxis allowDecimals={false} tickCount={4} tick={{ fill: 'var(--color-text-secondary)', fontSize: 12 }} tickLine={false} axisLine={false} />
            <Tooltip content={<Tip />} cursor={{ stroke: 'var(--color-text-secondary)', strokeDasharray: '3 3' }} />
            <Area type="monotone" dataKey="total" stroke="var(--color-text-primary)" strokeWidth={2} fill="url(#growth-fill)" isAnimationActive={!reduced} animationDuration={1400} dot={{ r: 4, fill: 'var(--color-background-body)', stroke: 'var(--color-text-primary)', strokeWidth: 2 }} activeDot={{ r: 5, fill: 'var(--color-text-primary)', stroke: 'var(--color-background-body)', strokeWidth: 2 }}>
              <LabelList dataKey="total" position="top" offset={10} fill="var(--color-text-primary)" fontSize={13} />
            </Area>
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <table className="sr-only">
        <caption>Technologies used in dated work, running total</caption>
        <thead><tr><th>Month</th><th>Event</th><th>Total</th></tr></thead>
        <tbody>{points.map((p) => <tr key={p.month}><td>{formatMonth(p.month)}</td><td>{p.label}</td><td>{p.total}</td></tr>)}</tbody>
      </table>
    </figure>
  );
}
