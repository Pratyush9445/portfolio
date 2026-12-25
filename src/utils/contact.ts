import { siteConfig } from '../config/siteConfig';
import { profile } from '../data/profile';

export type Visitor = 'recruiter' | 'explorer';
export type Intention = 'connect' | 'hire';
export interface ContactDetails { visitor: Visitor; intention: Intention; name: string; email: string }

export const visitorLabel: Record<Visitor, string> = { recruiter: 'HR / Recruiter', explorer: 'Stalker, just exploring' };
export const intentionLabel: Record<Intention, string> = { connect: "Let's connect", hire: 'Looking to hire' };

/** A deliberately simple check. Only sending a message proves an address works. */
export const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());

export function isEmailConfigured(config = siteConfig.emailjs): boolean {
  return Boolean(config.serviceId && config.templateId && config.publicKey);
}

export function mailtoHref(d: ContactDetails): string {
  const name = d.name.trim();
  const subject = d.intention === 'hire' ? `Opportunity for ${profile.name}` : `${name} wants to connect`;
  const body = [`Hi ${profile.name.split(' ')[0]},`, '', '', `Name: ${name}`, `Email: ${d.email.trim()}`, `I am: ${visitorLabel[d.visitor]}`, `Intention: ${intentionLabel[d.intention]}`].join('\r\n');
  return `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** Resolves only when EmailJS confirms delivery with a 200. */
export async function sendContact(d: ContactDetails): Promise<void> {
  const { send } = await import('@emailjs/browser');
  const { serviceId, templateId, publicKey } = siteConfig.emailjs;
  const res = await send(
    serviceId,
    templateId,
    { category: visitorLabel[d.visitor], intention: intentionLabel[d.intention], from_name: d.name.trim(), reply_to: d.email.trim(), to_name: profile.name },
    { publicKey },
  );
  if (res.status !== 200) throw new Error(`EmailJS answered ${res.status}`);
}
