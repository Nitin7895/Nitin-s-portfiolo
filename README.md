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

- [ ] GitHub URL, LinkedIn URL (`content/site.ts` → `links`)
- [ ] `public/resume.pdf` (the footer link 404s until it exists)
- [ ] Confirm the stack and skills (`skills` groups). Only Next.js, TypeScript, Supabase, n8n, OpenAI and Vercel are listed so far.
- [ ] Rise Catalyst: role, stack, problem, approach, what you built, live link, screenshots, Tamada's video, and whether the "4 to 19 bookings per month" result is real
- [ ] Service business project: role, stack, problem, approach, built, redacted screenshots, and whether "15+ customers in two months" is real
- [ ] Third project: everything. Replace the illustrative workflow diagram with the real architecture (`src/components/ui/WorkflowDiagram.tsx`)
- [ ] Testimonials: Tamada's quote and video; the "Service business owner" quote and your confirmation
- [ ] About: 1 to 2 true personal lines, portrait photo
- [ ] Process timelines and support window (only "small projects 5 to 7 days" is pre-filled, from your brief, and flagged to confirm)
- [ ] Optional: demo for the Proof section, booking link (`links.booking`)
- [ ] Verified Resend sender domain and the env vars above

## Optional upgrades

1. Blog or notes (MDX) for SEO and credibility
2. Case-study videos, plus a shared-element transition into case studies
3. Headless CMS (Sanity or Notion) so you can edit content without redeploying
