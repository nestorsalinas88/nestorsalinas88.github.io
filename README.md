# Nestor Salinas — portfolio & nestorek LLC

Static site built with [Astro](https://astro.build) + Tailwind CSS. Hosted on Vercel at www.nestorek.com; domain registered at Namecheap.

## Develop

Requires Node 22.23+ (see `.nvmrc`).

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
npm run preview  # serve the built site
```

## Where to edit content

| What | File |
|---|---|
| Name, headline, email, social links, booking link, form key | `src/data/site.ts` |
| Skills, education, consulting services | `src/data/site.ts` |
| Jobs (one file per role) | `src/content/experience/*.md` |
| Case studies (one file per project) | `src/content/projects/*.md` |
| Headshot | `src/assets/headshot.jpg` |
| Social share image | `node scripts/make-og.mjs` regenerates `public/og.png` |

A new project or role is a new Markdown file. Copy an existing one and edit the frontmatter.

## Content to confirm before sharing

The copy marked `confirmed: false` in `src/content/projects/` is a draft. Please review:

- [ ] **Maxio / Chargify case studies**: add 2–3 real initiatives with outcomes or metrics you're comfortable sharing publicly.
- [ ] **Client case studies** (Birotes Bakery, Chepe Tax Services, Immigrant Resource Center, Danneskarjos): correct what you actually did for each, and add links, logos, or photos. Genesaret Landscape is written from your own description and marked confirmed.
- [ ] **AI at Maxio**: the site says you helped define and ship AI-powered capabilities. Make sure that's OK to say publicly, and name a specific feature if you can.
- [ ] **Merger wording**: "played a key role in post-merger product integration". Adjust if you'd describe your role differently.
- [ ] **nestorek LLC**: start date (`src/content/experience/nestorek.md`, currently Jan 2018) and service list.
- [ ] **Role highlights** in `src/content/experience/*.md` (drafted from your titles; LinkedIn has no descriptions).
- [ ] **Claims to double-check**: bilingual English/Spanish, "reply within two business days", fixed-price proposals on `/consulting`.
- [ ] **Availability line** (`site.availability`): kept neutral because your LinkedIn "Open to work" is recruiters-only.
- [ ] Optional: Web3Forms key (`site.web3formsKey`) so the contact form sends without opening the visitor's email app, a booking link (`site.bookingUrl`), and a resume PDF (`public/` + `site.resumePdf`).

## Deploy (Vercel + nestorek.com)

The Vercel project is `nestorek-portfolio` in the Nestorek team. Every push to `master` publishes the site, and every other branch gets its own preview link.

The domain's DNS is managed at Namecheap (**Domain List → Manage → Advanced DNS → Host Records**). The main address is `www.nestorek.com`; plain `nestorek.com` redirects to it. The website uses two records, also listed in Vercel under **Project → Settings → Domains**:

| Type | Host | Value |
|---|---|---|
| A | @ | 216.198.79.1 |
| CNAME | www | ddb4d28241b8abce.vercel-dns-017.com. |

**Do not touch the mail records.** Email for nestorek.com runs on Namecheap Private Email: the MX records (`mx1`/`mx2.privateemail.com`) and the SPF TXT record must stay as they are. For the same reason, do not switch the domain to Vercel's nameservers without copying those records first.
