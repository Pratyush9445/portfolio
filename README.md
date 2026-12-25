# Pratyush Purwar, portfolio

The source of [pratyushpurwar.vercel.app](https://pratyushpurwar.vercel.app). It is a static React site: no server, database or serverless functions.

## Run it

Needs Node.js 22 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
```

## Build and deploy

```bash
npm run build      # writes dist/
npm run preview    # serves dist/ at http://localhost:4173
```

Vercel reads `vercel.json`: framework Vite, build command `npm run build`, output `dist`. Pushing the production branch deploys the site. Any static host works too, as long as it serves `404.html` for unknown paths.

The build renders every page to HTML, so the content is readable before JavaScript loads.

## Update the content

Everything you would normally edit is in `src/data`, `src/config` and `src/content`. No component changes are needed.

| To change | Edit |
| --- | --- |
| Name, contact details, availability, hero and about text | `src/data/profile.ts` |
| Jobs and internships | `src/data/experience.ts` |
| Projects and case studies | `src/data/projects.ts` |
| Certificates | `src/data/certifications.ts` |
| Skills and their level | `src/data/skills.ts` |
| Education and scores | `src/data/education.ts` |
| Hackathons, awards | `src/data/achievements.ts` |
| Social links | `src/data/socialLinks.ts` |
| Site URL, SEO text, GitHub username | `src/config/siteConfig.ts` |
| Articles | `src/content/blog/*.mdx`, picked up automatically |

Put certificate images in `public/certificates/` and company logos in `public/logos/`, then set their path in the data file.

### Drafts

An entry with `published: false` is a draft. The build removes it, so its text never reaches the public files. The MetaOptimus and Umesa Foundation internships are drafts now, and so are the certificate templates.

To see drafts locally, put `VITE_SHOW_DRAFTS=true` in `.env.local`. Leave it unset on Vercel. Before you publish a draft, confirm the title, the dates and every line of it.

### Resume

`public/pratyush-purwar-resume.pdf` is printed from the `/resume` page. After a content change:

```bash
npm run build && npm run resume
```

You can also replace the file with your own PDF of the same name.

### Link previews

When someone shares a page on WhatsApp, LinkedIn or X, the app shows that page's image from `public/og/`. After you add or rename a project or an article, draw the images again:

```bash
npm run previews
```

A page without an image shows the main banner, `public/og.png`. After a deploy, [LinkedIn's Post Inspector](https://www.linkedin.com/post-inspector/) refreshes a preview that it has stored.

## Search engines

Page titles, descriptions and structured data come from `src/utils/seo.ts` and the data files. The build writes `sitemap.xml` and `robots.txt`. To get the site indexed:

1. Add the site in [Google Search Console](https://search.google.com/search-console) as a URL-prefix property and choose the HTML tag method.
2. Put the code from the tag's `content` in `VITE_GOOGLE_SITE_VERIFICATION` on Vercel, then redeploy and verify.
3. Submit `sitemap.xml` under Sitemaps.

If the site moves to another domain, change `url` in `src/config/siteConfig.ts` and run `npm run previews`, because the images show the address.

## Contact form

Without keys, the last step opens the visitor's mail app with a finished draft. To send from the page instead:

1. Create a free account at [EmailJS](https://dashboard.emailjs.com) and add an email service.
2. Create a template that uses `{{category}}`, `{{intention}}`, `{{from_name}}`, `{{reply_to}}` and `{{to_name}}`. Set its Reply-To field to `{{reply_to}}`.
3. Copy `.env.example` to `.env.local` and fill in the three `VITE_EMAILJS_` values. Add the same values in Vercel under Settings, Environment Variables, and redeploy.
4. In EmailJS, limit the allowed domains to your own, because these keys are visible in the browser by design.

The success message appears only after EmailJS confirms delivery. Any failure shows an error and offers the mail app.

## Environment variables

All are optional. See `.env.example`.

| Variable | Use |
| --- | --- |
| `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY` | Sending from the contact form |
| `VITE_GITHUB_USERNAME` | Overrides the username in `siteConfig.ts` |
| `VITE_LEETCODE_USERNAME` | Shows the LeetCode link |
| `VITE_GOOGLE_SITE_VERIFICATION` | Search Console tag |
| `VITE_SHOW_DRAFTS` | Local preview of drafts |

Never put a private token in a `VITE_` variable. They all end up in the public JavaScript.

## Folders

```text
public/          icons, social image, resume, manifest
scripts/         prerendering, icon sprite, resume PDF, site audit
src/animations/  GSAP timelines
src/components/  reusable parts, with ui/, projects/, contact/ and hairline/
src/config/      site settings
src/content/     MDX articles
src/data/        all portfolio content
src/hooks/       theme, scrolling, reveal and SEO hooks
src/layouts/     page frame and transitions
src/pages/       one file per route
src/sections/    home page sections
src/styles/      tokens, animations and the Astryx theme
src/utils/       dates, search, GitHub, contact
tests/           unit tests and content rules
```

## Astryx and Hairline

- **Astryx** is [`@astryxdesign/core`](https://www.npmjs.com/package/@astryxdesign/core). Buttons, cards, inputs, dialogs, the command palette, status dots and progress bars come from it. The custom theme is `src/styles/pratyush.theme.ts`. Run `npm run theme:build` after editing it.
- **Hairline** is [`@lucasmarkes/hairline`](https://www.npmjs.com/package/@lucasmarkes/hairline), a set of isometric line figures. It draws the artwork. It has no borders or separators, so those are CSS in `src/styles/globals.css`, drawn at the same line weight.
- Astryx ships styles for every component. `vite.purge.ts` removes the unused ones during the build.

## Checks

```bash
npm run typecheck
npm test
npm run audit:site   # after a build, needs Chrome
npm run check        # all of the above
```

`audit:site` opens every page in both themes. It checks accessibility with axe, overflow at five widths from 320 to 2560 px, console errors, internal links, titles, share images and leaked drafts. If Chrome is not at `/usr/bin/google-chrome`, set `CHROME_PATH`. On a Mac:

```bash
CHROME_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" npm run audit:site
```

Before you deploy, also check by hand:

- [ ] The contact form sends, or opens a mail draft, on a real phone
- [ ] The resume downloads and is current
- [ ] Theme switch, `Ctrl/Cmd + K` and the mobile menu work
- [ ] The pages are calm with "reduce motion" turned on
- [ ] A shared link shows the right image and title
