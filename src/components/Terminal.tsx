import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { skillGroups } from '../data/skills';
import { scrollToId } from '../hooks/useLenis';

interface Line { kind: 'in' | 'out'; text: string }

const active = projects.filter((p) => p.status !== 'Concept');
const byLevel = (level: string) => skillGroups.flatMap((g) => g.skills).filter((s) => s.level === level).map((s) => s.name);

const intro: Line[] = [
  { kind: 'in', text: 'whoami' },
  { kind: 'out', text: `${profile.name}, ${profile.role.toLowerCase()}, ${profile.location}` },
  { kind: 'in', text: 'cat focus.txt' },
  { kind: 'out', text: 'backend systems, data pipelines, APIs, applied AI' },
  { kind: 'in', text: 'ls projects --active' },
  { kind: 'out', text: active.map((p) => p.slug).join('\n') },
];

const commands: Record<string, () => string> = {
  help: () => 'whoami   focus   projects   skills   learning   contact   resume   clear',
  whoami: () => intro[1]!.text,
  focus: () => intro[3]!.text,
  projects: () => projects.map((p) => `${p.no.padEnd(4)}${p.title}  [${p.status.toLowerCase()}]`).join('\n'),
  skills: () => byLevel('proficient').join(', '),
  learning: () => byLevel('learning').join(', '),
  contact: () => profile.email,
};

/** Types an introduction, then accepts a few real commands. */
export function Terminal() {
  // Prerendered complete, so the text is there for search engines and without JavaScript.
  const [lines, setLines] = useState<Line[]>(intro);
  const [ready, setReady] = useState(true);
  const [value, setValue] = useState('');
  const log = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let cancelled = false;
    const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
    (async () => {
      setReady(false);
      setLines([]);
      await wait(document.documentElement.classList.contains('is-loading') ? 1400 : 300);
      for (const line of intro) {
        if (cancelled) return;
        if (line.kind === 'out') {
          setLines((l) => [...l, line]);
          await wait(280);
          continue;
        }
        setLines((l) => [...l, { kind: 'in', text: '' }]);
        for (let i = 1; i <= line.text.length; i++) {
          if (cancelled) return;
          setLines((l) => [...l.slice(0, -1), { kind: 'in', text: line.text.slice(0, i) }]);
          await wait(38 + Math.random() * 40);
        }
        await wait(180);
      }
      if (!cancelled) setReady(true);
    })();
    return () => { cancelled = true; setLines(intro); setReady(true); };
  }, []);

  useEffect(() => { log.current?.scrollTo({ top: log.current.scrollHeight }); }, [lines]);

  const run = (e: FormEvent) => {
    e.preventDefault();
    const name = value.trim().toLowerCase();
    setValue('');
    if (!name) return;
    if (name === 'clear') return setLines([]);
    const out = name === 'resume' ? 'Opening the resume.' : (commands[name]?.() ?? `${name}: command not found. Try help.`);
    setLines((l) => [...l, { kind: 'in', text: name }, { kind: 'out', text: out }]);
    if (name === 'resume') navigate('/resume');
    if (name === 'contact') setTimeout(() => scrollToId('contact'), 500);
  };

  return (
    <div className="flex h-[380px] flex-col">
      <div className="flex items-center justify-between border-b border-border px-5 py-3">
        <span className="mono dim">pratyush@portfolio</span>
        <span className="mono dim">zsh</span>
      </div>
      <div ref={log} data-lenis-prevent tabIndex={0} role="log" aria-label="Terminal output" aria-live={ready ? 'polite' : 'off'} className="mono flex-1 space-y-1.5 overflow-y-auto p-5 leading-relaxed">
        {lines.map((l, i) => (
          <p key={i} className={l.kind === 'in' ? 'text-primary' : 'dim whitespace-pre-wrap break-words'}>
            {l.kind === 'in' && <span className="dim select-none">$ </span>}
            {l.text}
            {!ready && i === lines.length - 1 && l.kind === 'in' && <span className="caret" />}
          </p>
        ))}
      </div>
      <form onSubmit={run} className="mono flex items-center gap-2 border-t border-border px-5">
        <span className="dim select-none" aria-hidden="true">$</span>
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          aria-label="Terminal command. Type help for the list."
          placeholder={`Try "help" or "projects"`}
          autoComplete="off" autoCapitalize="none" spellCheck={false}
          className="mono h-12 w-full border-0 bg-transparent text-primary outline-none placeholder:text-secondary"
        />
      </form>
    </div>
  );
}
