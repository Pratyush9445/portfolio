const env = import.meta.env;

/** Site-wide settings. Values that differ per deployment come from .env. */
export const siteConfig = {
  name: 'Pratyush Purwar',
  url: 'https://pratyushpurwar.vercel.app',
  title: 'Pratyush Purwar | Software Engineer, Backend, Data and Cloud',
  description:
    'Pratyush Purwar is a software engineer and Computer Science student at VIT Chennai, building backend systems, data pipelines, APIs and explainable AI.',
  locale: 'en_IN',
  ogImage: '/og.png',
  resume: '/pratyush-purwar-resume.pdf',

  /** The account that owns the repository behind the live site. Drives the GitHub panels and links. */
  githubUsername: (env.VITE_GITHUB_USERNAME as string | undefined) || 'Pratyush9445',
  /** Set this to show the LeetCode link. */
  leetcodeUsername: (env.VITE_LEETCODE_USERNAME as string | undefined) || null,

  emailjs: {
    serviceId: (env.VITE_EMAILJS_SERVICE_ID as string | undefined) || '',
    templateId: (env.VITE_EMAILJS_TEMPLATE_ID as string | undefined) || '',
    publicKey: (env.VITE_EMAILJS_PUBLIC_KEY as string | undefined) || '',
  },
};

export const navigation = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
] as const;
