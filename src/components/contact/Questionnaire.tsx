import { Banner } from '@astryxdesign/core/Banner';
import { Button } from '@astryxdesign/core/Button';
import { ProgressBar } from '@astryxdesign/core/ProgressBar';
import { SelectableCard } from '@astryxdesign/core/SelectableCard';
import { SelectableCardGroup } from '@astryxdesign/core/SelectableCardGroup';
import { TextInput } from '@astryxdesign/core/TextInput';
import { AnimatePresence, m } from 'framer-motion';
import { ArrowLeft, ArrowRight, Briefcase, Eye, Handshake, Mail, UserRoundSearch } from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { profile } from '../../data/profile';
import { isEmail, isEmailConfigured, mailtoHref, sendContact, type Intention, type Visitor } from '../../utils/contact';
import { Confetti } from './Confetti';

type Result = 'idle' | 'sending' | 'error' | 'sent' | 'drafted';

const first = profile.name.split(' ')[0];
const configured = isEmailConfigured();

const copy = {
  recruiter: {
    intention: 'What brings you here?',
    details: "Let's get acquainted",
    hint: 'Two fields, and I will take it from there.',
    sent: (n: string) => [`Thank you, ${n}.`, 'Your details reached my inbox. I will reply to the address you gave.'],
  },
  explorer: {
    intention: 'So, what is the plan?',
    details: 'Reveal yourself',
    hint: 'You know my name already. It is only fair.',
    sent: (n: string) => [`Caught you, ${n}.`, 'Your cover is blown and your note is in my inbox. I will write back.'],
  },
};

const button = (v: Visitor, i: Intention) =>
  i === 'hire' ? (v === 'recruiter' ? 'Send opportunity' : 'Plot twist: hire me') : v === 'recruiter' ? 'Start the conversation' : 'Say hi, stop lurking';

function Choice({ value, label, detail, icon }: { value: string; label: string; detail: string; icon: ReactNode }) {
  return (
    <SelectableCard value={value} label={label} padding={0} variant="transparent" className="choice">
      <span className="flex min-h-[150px] flex-col justify-between gap-8 p-5 md:min-h-[210px] md:p-7">
        <span aria-hidden="true" className="choice-icon">{icon}</span>
        <span>
          <span className="block text-xl tracking-[-0.02em] md:text-2xl">{label}</span>
          <span className="dim mt-1 block text-sm">{detail}</span>
        </span>
      </span>
    </SelectableCard>
  );
}

export default function Questionnaire() {
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [visitor, setVisitor] = useState<Visitor | null>(null);
  const [intention, setIntention] = useState<Intention | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [touched, setTouched] = useState(false);
  const [result, setResult] = useState<Result>('idle');
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  // Move focus to the new question, so keyboard and screen reader users follow the step.
  useEffect(() => {
    if (!moved.current) return;
    const timer = setTimeout(() => heading.current?.focus({ preventScroll: true }), 260);
    return () => clearTimeout(timer);
  }, [step, result === 'sent' || result === 'drafted']);

  const go = (next: number) => { moved.current = true; setDirection(next > step ? 1 : -1); setStep(next); setResult('idle'); };
  const tone = copy[visitor ?? 'recruiter'];
  const nameError = touched && !name.trim() ? 'Enter your full name.' : undefined;
  const emailError = touched && !isEmail(email) ? 'Enter an email address like name@company.com.' : undefined;
  const details = visitor && intention ? { visitor, intention, name, email } : null;

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (!details || result === 'sending') return;
    if (!name.trim() || !isEmail(email)) {
      document.querySelector<HTMLInputElement>(!name.trim() ? '[name="contact-name"]' : '[name="contact-email"]')?.focus();
      return;
    }
    moved.current = true;
    if (!configured) {
      location.href = mailtoHref(details);
      setResult('drafted');
      return;
    }
    setResult('sending');
    try {
      await sendContact(details);
      setResult('sent');
    } catch {
      setResult('error');
    }
  };

  const reset = () => { setVisitor(null); setIntention(null); setName(''); setEmail(''); setTouched(false); go(0); };

  if ((result === 'sent' || result === 'drafted') && details) {
    const [title, body] = result === 'sent' ? tone.sent(name.trim().split(/\s+/)[0]!) : ['Your draft is ready.', `Your mail app should have opened with a message to ${first}. Press send there to deliver it.`];
    return (
      <div className="relative grid min-h-[480px] place-items-center p-8 text-center" role="status">
        {result === 'sent' && <Confetti />}
        <m.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>
          <h3 ref={heading} tabIndex={-1} className="h-section outline-none">{title}</h3>
          <p className="lede mx-auto mt-4 max-w-[44ch]">{body}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {result === 'drafted' && <Button label="Open the draft again" variant="primary" href={mailtoHref(details)} icon={<Mail size={16} />} />}
            <Button label="Start over" variant="secondary" onClick={reset} />
          </div>
        </m.div>
      </div>
    );
  }

  const canNext = step === 0 ? visitor !== null : intention !== null;
  const titles = ['Who are you?', tone.intention, tone.details];

  return (
    <form onSubmit={submit} noValidate className="flex min-h-[480px] flex-col">
      <div className="flex items-center gap-5 border-b border-border px-6 py-4 md:px-8">
        <span className="mono dim whitespace-nowrap">Step {step + 1} of 3</span>
        <div className="flex-1"><ProgressBar label={`Step ${step + 1} of 3`} isLabelHidden value={step + 1} max={3} /></div>
      </div>

      <div className="relative flex-1 overflow-hidden p-6 md:p-8">
        <AnimatePresence mode="wait" initial={false} custom={direction}>
          <m.div
            key={step} custom={direction}
            variants={{ enter: (d: number) => ({ opacity: 0, x: d * 40 }), show: { opacity: 1, x: 0 }, leave: (d: number) => ({ opacity: 0, x: d * -30 }) }}
            initial="enter" animate="show" exit="leave" transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          >
            <h3 ref={heading} tabIndex={-1} className="mb-6 text-[clamp(1.6rem,3vw,2.25rem)] tracking-[-0.035em] outline-none">{titles[step]}</h3>
            {step === 0 && (
              <SelectableCardGroup label="Who are you?" isLabelHidden value={visitor} onChange={(v: string) => setVisitor(v as Visitor)} controlClassName="choices">
                <Choice value="recruiter" label="HR / Recruiter" detail="Here on business." icon={<UserRoundSearch size={26} strokeWidth={1.25} />} />
                <Choice value="explorer" label="Stalker" detail="Just exploring 👀" icon={<Eye size={26} strokeWidth={1.25} />} />
              </SelectableCardGroup>
            )}
            {step === 1 && (
              <SelectableCardGroup label="What is your intention?" isLabelHidden value={intention} onChange={(v: string) => setIntention(v as Intention)} controlClassName="choices">
                <Choice value="connect" label="Let's connect" detail={visitor === 'explorer' ? 'No agenda. Suspicious, but fine.' : 'Keep in touch for later.'} icon={<Handshake size={26} strokeWidth={1.25} />} />
                <Choice value="hire" label="Looking to hire" detail={visitor === 'explorer' ? 'The stalking paid off.' : 'There is a role to talk about.'} icon={<Briefcase size={26} strokeWidth={1.25} />} />
              </SelectableCardGroup>
            )}
            {step === 2 && (
              <div className="grid max-w-[520px] gap-5">
                <p className="dim -mt-3">{tone.hint}</p>
                <TextInput size="lg" width="100%" label="Full name" htmlName="contact-name" autoComplete="name" value={name} onChange={(v) => setName(v)} status={nameError ? { type: 'error', message: nameError } : undefined} />
                <TextInput size="lg" width="100%" label="Email address" type="email" htmlName="contact-email" autoComplete="email" inputMode="email" value={email} onChange={(v) => setEmail(v)} status={emailError ? { type: 'error', message: emailError } : undefined} />
                {result === 'error' && details && (
                  <Banner status="error" title="The message was not sent" description="Try again, or send it from your own mail app." endContent={<Button size="sm" label="Use my mail app" href={mailtoHref(details)} />} />
                )}
              </div>
            )}
          </m.div>
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-border px-6 py-4 md:px-8">
        <Button label="Back" variant="ghost" size="lg" icon={<ArrowLeft size={16} />} isDisabled={step === 0} onClick={() => go(step - 1)} />
        {/* Separate keys, so a click on Next cannot land on the submit button that replaces it. */}
        {step < 2
          ? <Button key="next" label="Next" variant="primary" size="lg" endContent={<ArrowRight size={16} />} isDisabled={!canNext} onClick={() => go(step + 1)} />
          : <Button key="send" type="submit" label={button(visitor!, intention!)} variant="primary" size="lg" isLoading={result === 'sending'} endContent={<ArrowRight size={16} />} />}
      </div>
    </form>
  );
}
