# Nitin Mishra: portfolio

Next.js (App Router) + TypeScript + Tailwind. Framer Motion (lazy), GSAP ScrollTrigger and Lenis (loaded after first paint), React Hook Form + Zod, Resend.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Edit content (no component changes needed)

| What | Where |
| --- | --- |
| All copy, links, skills, process, testimonials, about | `content/site.ts` |
| Projects and case studies | `content/projects.ts` |
| Colours, theme tokens | `src/app/globals.css` (top of file) |

Anything that starts with `TODO` renders as an orange hatched placeholder on the page. Search the repo for `TODO` to find every one. Replace the string with real text and the placeholder disappears.

## Environment variables

Copy `.env.example` to `.env.local` for local use. On Vercel add them under Project → Settings → Environment Variables.

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Enables the contact form. Without it the form shows a "email me directly" fallback. |
| `CONTACT_TO_EMAIL` | Where enquiries go (defaults to the email in `content/site.ts`). |
| `CONTACT_FROM` | Verified sender, e.g. `Portfolio <hello@yourdomain.com>`. Defaults to Resend's test sender. |
| `NEXT_PUBLIC_SITE_URL` | Your live URL (canonical, sitemap, OG). |

## Push to GitHub and deploy to Vercel

```bash
# 1. create an empty repo on github.com (no README), then:
git remote add origin https://github.com/<you>/portfolio.git
git branch -M main
git push -u origin main
# 2. vercel.com → Add New → Project → import the repo → Deploy
# 3. add the env vars above, then redeploy
```

## TODO checklist (what still needs you)

- [ ] GitHub URL and LinkedIn URL (`content/site.ts` → `links`)
- [ ] `public/resume.pdf` (the footer link 404s until it exists)
- [ ] Real screenshots for the three projects, and the Rise Catalyst live URL
- [ ] Confirm the numbers taken from the old site: 4 → 19 bookings, 15+ customers, 4–5 hours, 70%, 30K+ impressions, 5 and 4 day delivery
- [ ] Confirm the skills list, taken from the old site's tools
- [ ] Proofread the video captions (`public/media/*.vtt`), made with a small speech model
- [ ] Optional: Proof section demo, booking link, verified Resend domain and env vars

## Optional upgrades

1. Blog or notes (MDX) for SEO and credibility
2. Case-study videos, plus a shared-element transition into case studies
3. Headless CMS (Sanity or Notion) so you can edit content without redeploying
