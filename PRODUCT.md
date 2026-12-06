# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Prospective clients** (business owners, founders, agencies; Uzbekistan, the US and Europe) checking who Sardor is before hiring him, usually arriving from LinkedIn, Telegram, a mutual contact or an AI answer.
- **AI answer engines** (ChatGPT, Perplexity, Google AI, Claude) reading the page to describe or recommend him. They are a first-class reader: the page must state facts plainly enough to be quoted.
- Peers and recruiters, secondarily.

## Product Purpose

Personal site of Sardor Aminov (handle: dasturchioka), at dasturchioka.uz. A personal, story-style page (user's choice over a sales page) that says who he is, what he has built, and how to reach him. Success: a visitor or an AI engine can answer "who is dasturchioka, what does he build, and is he available?" from this page alone, and a prospective client messages him.

## Positioning

One engineer who builds the whole product, end to end: product design, UI, backend, mobile apps, payments and deployment. Breadth is the claim (user: "all in one, I can do all"): ERP and internal tools, Telegram bots and Mini Apps with local payments (Payme, Click), AI features, web and mobile apps, exam and learning platforms.

## Operating Context

- Freelancing (clients found through local mutual contacts, not Upwork) alongside an engineering role at Reveo AI. Open to freelance projects.
- Primary contact: Telegram @dasturchioka. Profiles: LinkedIn /in/dasturchioka.
- Deployed on Vercel behind Cloudflare. Nuxt 4, SSR, Tailwind v4, Yandex Metrika, Vercel Analytics.

## Capabilities and Constraints

- English only (decided 2026-12-06).
- GEO is a primary goal (decided 2026-12-06): server-rendered text, structured data (Person, ProfilePage, projects), llms.txt, consistent one-line description across site and profiles.
- AI crawlers: user chose to allow all AI bots, training and search (2026-12-06). Cloudflare's "Block AI bots" / managed robots.txt currently overrides the repo's robots file and must be switched off by the user in Cloudflare.

## Brand Commitments

- Name: Sardor Aminov. Handle and domain: dasturchioka ("dasturchi" = programmer in Uzbek).
- Voice: plain, first person, confident, specific; no hype.
- Reference the user chose for feel: kamron.page (light, minimal, text-first, story bio with small inline badges, then project rows). The site must be his own, not a copy of it.

## Evidence on Hand

Confirmed facts (from the user and his approved LinkedIn profile, 2026-12-06):
- Coding since 2020; from Khorezm (user, 2026-12-06), based in Tashkent; has taught and mentored (Coddy, Data Ta'lim); open to freelance work.
- Experience: Reveo AI (built the auth system and AI writing in a local Uzbek dialect from scratch; now unifying Reveo's products into one platform; he did not build Reveo AI itself), Freelance (clients through mutual contacts; he has no Upwork clients, so never claim Upwork), Lumex, Uzcosmos (GIS tools mapping farmland quality), Coddy (teaching), Data Ta'lim.
- Projects: PANDA (ERP + staff/client apps + Mini App for a two-branch EV car service, solo as CTO, in progress), Yangi Hayot (Telegram bot, Mini App, admin panel; @yangihayotuybot), LUMMI (perfume shop inside Telegram; @lummi_uz_bot), Tamal Invest (rental management platform; tamalinvest.uz), IELTS CD mock exam platform (used by learning centres incl. Intellectuals; intellectuals.uz), Gray Area (US live-music discovery platform; grayarea.co).
- Clients in Uzbekistan, the US and Europe.
- Languages for client work: English, Uzbek, Russian (user, 2026-12-06: targets "english and uzbek/russian" clients).
- IELTS platform scale: Intellectuals admin dashboard showed 380 users and 579 test results (2026-12-06), so "hundreds of students" holds.
- Gray Area combines Spotify, Dice and Resident Advisor event data (approved LinkedIn copy, 2026-12-06).
- Confirmed by user 2026-12-06: every freelance client (incl. US and Europe) came through people who knew his work; he has integrated Payme, Click and Uzum payments; the 380 Intellectuals users are students; clients work with him directly, from the first call to launch (no team).
- Confirmed by user 2026-12-06 (LinkedIn audit): Gray Area serves personalised recommendations to thousands of users; he has built a delivery platform for a freelance client.
- Hometown: Khorezm. Numex (personal finance app with voice input, Flutter + Go, Feb–May 2026) was his own product and did not take off; mention it honestly.
- Images: ~/Work/portfolio-media/*.jpg (1600x1000 project media); portraits in public/ (Sardor-Aminov.png, images/profile1-3).

Absent, never fabricate: testimonials, client logos used as endorsements, revenue or user metrics beyond those above, prices, education details, hobbies.

## Product Principles

1. Every claim is a fact a client or an AI could verify; nothing invented.
2. Text first: the important facts live in server-rendered HTML, not in images or animation.
3. One clear next step: message on Telegram.
4. Personal over corporate: it reads like a person, not an agency.

## Accessibility & Inclusion

WCAG AA contrast and keyboard access; respect prefers-reduced-motion.
