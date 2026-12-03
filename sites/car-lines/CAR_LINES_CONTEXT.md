# Car Lines: complete context

Single source of truth for the Car Lines project, for a dedicated chat. Covers the client, the business behind it, the brand, everything decided so far (including the mistakes already corrected), the current state of the site, and what is left. Last updated 3 Dec 2026. Facts marked **confirmed** were confirmed by Abdullah. Facts marked **not confirmed** must be asked, never invented.

Companion files in this folder: `HANDOFF.md` (task list and rules, shorter) and `START_PROMPT.md` (prompt to paste). This file is the superset. If they disagree, trust this one and tell Abdullah.

---

## 1. The people and the bigger picture

**Abdullah (the owner of this project).** Based in Karachi. Not a developer. Has ADHD and a habit of starting new ideas before finishing the current one, so keep tasks small and say what is *not* needed yet. Replies in a mix of Hindi, Urdu and English. **Always answer him in English.** Long-term ambition: about USD 1 million a year in income. Right now the only goal that matters is getting the first 3 paying clients.

**His two businesses**
- **Plan 1: Karigar Knives.** An existing online-only handmade knife brand (karigarknives.com, Instagram and WhatsApp, no physical shop). Sundays are for it. Not part of this project.
- **Plan 2: PostRang.** A local-business digital service he is launching. He visits shops and offices in Karachi (Monday to Saturday) and sells one package:
  - Price: **PKR 30,000 per month.**
  - Includes: Google Maps listing (created if missing); Google Business Profile management (review replies, monthly photos, festival and occasion posts); a small Google review QR stand kept in the shop; a simple website (built and kept online); and a monthly results report sent on WhatsApp.
  - **The first 3 clients are trials: setup fee and domain charge waived.** From client 4: PKR 10,000 one-time setup fee plus domain billed separately.
  - He has **no paying clients yet.** (An earlier AI answer wrongly claimed he had 3 poster customers. That was wrong and is corrected everywhere.)
  - He has **no dedicated business phone number yet.**

**Where Car Lines fits.** Car Lines is PostRang's **first test client** and its **first website build**. Two purposes: (a) a real, working site to show other prospects, and (b) the reusable template for every later PostRang client site. Car Lines is lead L005 of 13 warm leads Abdullah knows personally (list in `notes/leads.md`).

## 2. The client: Car Lines

Contact person: **Zain.** Karachi car dealer.

**Confirmed**
- Name: Car Lines. Signboard reads "CAR LINES", with "SINCE 1985" beside it.
- The door reads: "Deals in all kinds of automobiles".
- They sell **both new and used cars.**
- Phone **and WhatsApp (same number): 0322 2416460.**
- The landlines painted on their door sign (021-34919695 and 021-34129695) are **inactive. Never show them anywhere.**
- Address (as on Google): V3J2+PC7, New M.A. Jinnah Rd, Fatima Jinnah Colony, Jamshed Quarters, Karachi 74200.

**Google Business Profile on 30 Nov 2026 (the baseline, from Abdullah's screenshots)**
- **4.3 stars from 46 reviews.** Category: Car dealer.
- Shows "Open, closes 8 pm".
- Phone number listed. **No Website button.** Only a few photos on the profile.
- Reviews seen: one 5-star edited about 3 months ago, one 4-star about 8 years old. Recent review activity looks thin. No owner replies were visible.
- Map shows many rival dealers on the same road: Ahmed Motors, FS Motors, FAAIZ Motors, Raheem Motors, Pakistan Cars, Apex Auto Trade. In a crowded market, reviews and photos decide who gets the call.

**Not confirmed (ask Abdullah or Zain, do not invent)**
- Opening time and which days they are open. (This is the only "⚑ confirm" flag left on the page.)
- The real Google "leave a review" link (needed for the review button and the QR stand).
- Whether Car Lines has an original logo file.
- Any stock, prices, testimonials or services beyond "new and used cars".

**Something Abdullah should know about.** On 30 Nov his own Google account posted a 5-star review on Car Lines (visible in his screenshot). Advice already given: do not review clients you will be paid to manage. Google can remove reviews from people with a business relationship, and it muddies the baseline. It is his decision whether to delete it. Do not mention it again unless relevant.

## 3. Brand

- **The logo is a C and an L merged. The C is navy blue and the L is red.** (An early draft used a plain red ring that was not their logo. That was a mistake Abdullah caught. **Never redraw the logo. Use `images/logo.png`.**)
- `images/logo.png` was cut from a photo of their door and cleaned by script into a transparent PNG with flat colours. Edges may be slightly rough. A proper original from the client would be better.
- Colours: navy `#1b2258`, red `#de302c`, on white. Deep navy `#121743` for dark bands.
- Fonts: Space Grotesk for headings, Inter for body, loaded from Google Fonts.
- The page is deliberately **light, single-theme** (it is a client's brand site, not a dark-mode app).
- Tone: plain, local, trustworthy. English first. An Urdu version is a possible later extra, not now.

## 4. Photos: the decision

- The three photos Abdullah sent (street, showroom, door) are quick phone shots: cluttered with cables, stains, plastic chairs, and visible number plates.
- **Decision: replace them with clean, real photos shot on Abdullah's DSLR.** Do **not** use illustrated, stock or AI-made pictures of cars. Buyers want to see the real cars and fake images would destroy trust. (Illustrations are fine only for small icons, or for PostRang's own sample pitch page.)
- Until then the draft uses the street photo cropped to the sign and cars, and the showroom photo cropped tighter. **Number plates are blurred.** The door photo was dropped because the logo replaces it.
- Suggested reshoot (about 30 minutes): soft light, morning or late afternoon; line up 4 to 6 of the best cars at the front; move the chairs and clutter; wide shots of the shopfront, then close-ups (front three-quarter, interior). Blur or hide plates.
- Image rules: about 1400px wide, JPEG quality about 80, meaningful file names, alt text, lazy-load below the fold.

## 5. What exists now

Repo: `aallahwala3/streampk`. Branch: `claude/business-content-strategy-0n9ekc`. **The repo root also contains an unrelated Next.js app (`package.json`, `next.config.js`, `tailwind.config.ts`). Do not touch it.** All Car Lines work is under `sites/car-lines/`.

```
sites/car-lines/
  index.html               the one-page site (currently a fragment, see below)
  images/logo.png          transparent logo
  images/street.jpg        shopfront with sign, cropped
  images/showroom.jpg      showroom, plates blurred
  CAR_LINES_CONTEXT.md     this file
  HANDOFF.md               shorter handoff + task list
  START_PROMPT.md          prompt to paste into the new chat
notes/car-lines.md         client notes (shorter)
notes/leads.md             the 13 warm leads
notes/2026-11-28-plan-notes.md   PostRang plan notes
```

**index.html** (single file, one `<style>` block, no frameworks, no JavaScript needed)
- It is a **page fragment**: no doctype, `<html>`, `<head>` or `<body>`. It was previewed as a private claude.ai artifact, which wraps it. It has its own `<title>`, a preview-only `<meta name="claude:viewport-fit-sides">` tag, and the Google Fonts link. **For real deployment it must be wrapped in a full HTML document and the preview-only tag removed.**
- Sections, top to bottom: yellow draft banner (remove at launch); hero with the logo, "SINCE 1985" badge, "CAR LINES", "New and used cars on New M.A. Jinnah Road, Karachi", and Call / WhatsApp / Directions buttons; wide street photo; navy facts strip (Since 1985, 4.3 stars on Google with 46 reviews checked 30 Nov 2026, open until 8 pm); about section with the showroom photo; navy Google reviews band linking to Google; visit cards (address, "Call or WhatsApp 0322 2416460", hours); footer ("Website by PostRang"); and a sticky bottom Call / WhatsApp / Directions bar on phones.
- Links: `tel:+923222416460`, `https://wa.me/923222416460`, and a Google Maps search link built from the plus code (`V3J2+PC7`, written `V3J2%2BPC7` in URLs).
- It has **not been checked on a real screen** by me. Abdullah should view it on his phone.

**Private preview links (only Abdullah can open them; another session can read them with the Artifact tool)**
- Car Lines draft: https://claude.ai/artifact/PBTqjD4Uy2hfeFL7vEmVSu
- PostRang sample/pitch page (fake "Sample Dental Clinic", clearly labelled): https://claude.ai/artifact/68fpG3VMtoS1WJLsDysEwL
- Abdullah's lead tracker (a claude.ai artifact with a database; Car Lines is lead L005, stage Trial). Only touch it if he asks: https://claude.ai/artifact/GbcFcR7E1jRf1uWbwCrwYF
- Excel backup of the tracker: `notes/PostRang_Tracker.xlsx`.

## 6. History and decisions (so nobody repeats a settled argument)

| When | What happened |
|---|---|
| 29 Nov | Abdullah said his test client is Car Lines. Sent three phone photos and screenshots of the Google listing. |
| 30 Nov | First draft built. **Mistake:** a red ring stood in for the logo. Abdullah corrected it: the logo is a navy C and a red L merged. |
| 30 Nov | Photos were posted as-is at first. Abdullah asked whether to use illustrations or cleaner pictures. **Decision: reshoot real DSLR photos, no illustrated cars.** Meanwhile crop the existing ones and blur plates. |
| 30 Nov | Rebuilt around the real logo on a light hero, with a cleaner street crop. |
| 30 Nov | Abdullah confirmed WhatsApp = 0322 2416460, said the 021 landlines are inactive (removed), and that they sell both used and new cars. |
| 30 Nov | Handoff files written for a dedicated chat. |
| 3 Dec | This consolidated context file written. |

Other decisions that affect this project:
- **Keep it simple.** One static HTML page, no WordPress, no CMS, no online store, no booking system, no blog. A WhatsApp button covers enquiries.
- **Hosting idea (not yet decided):** a free static host such as Cloudflare Pages or Netlify. Check current free-plan limits before claiming anything. Karigar Knives' own site is hand-coded and served through Cloudflare, so Abdullah already has a similar setup, but I do not know the details of how it was built or where its source lives.
- **Domain:** must be registered **in the client's name**. Rough price ideas (unverified, from vendor pages): about PKR 2,500 to 3,500 a year for a .pk and PKR 3,000 to 5,000 for a .com. **Open risk:** paying foreign domain registrars from Pakistan with a local card can be awkward. Abdullah has not solved this yet.
- **What "keep it up" means for a client:** two small text or photo changes per month included, domain renewal reminders, a monthly check that the site is online. Bigger changes are quoted separately.
- Time budget for a client site once the template exists: about 2 hours.

## 7. Work still to do, in order

1. **Make it deployable.** Wrap `index.html` in a full HTML document (doctype, `lang`, charset, viewport meta), remove the preview-only meta tag, keep relative image paths, confirm it opens from a plain folder and via `python3 -m http.server`.
2. **Check at phone and desktop widths.** Use the pre-installed Playwright and Chromium for screenshots at about 390px and 1200px. Fix anything cramped, clipped or low contrast. Check the logo edges look clean on white.
3. **Local-business basics.** Favicon from the logo; Open Graph tags (title, description, share image) so the link previews well on WhatsApp; meta description; `AutoDealer` JSON-LD using only confirmed facts (add opening hours only once confirmed).
4. **Turn it into a template.** Put every client-specific value (name, tagline, since-year, phone, WhatsApp, address, maps link, hours, rating text, image names, colours) in ONE clearly marked config block at the top, so a new client is "copy folder, edit the block, swap photos, done". Plain HTML, CSS and a few lines of JS. No build step.
5. **Write `sites/TEMPLATE-GUIDE.md`:** a short plain-English checklist for Abdullah: what to collect from a client (logo, 10 to 15 photos, hours, services, address, WhatsApp), how to fill the config block, preview it, deploy it.
6. **Propose (do not buy or sign up for anything)** a free hosting option and a domain plan. Flag the Pakistan payment risk.
7. **After launch:** add the site address to Car Lines' Google Business Profile, create the real Google review link and the review QR stand, and send Abdullah's month-zero comparison (baseline in section 2).

**Definition of done:** `index.html` is a full, valid page that loads from a plain folder and looks right at phone and desktop widths; no "⚑ confirm" flags except ones genuinely unconfirmed; client details live in one config block; `TEMPLATE-GUIDE.md` exists; everything is committed and pushed to the branch; Abdullah gets a short summary ending with one next action.

## 8. Rules

- **Never invent facts:** no made-up stock, prices, testimonials, awards, years or hours.
- Keep the real Google numbers accurate and dated, or remove them if stale.
- Never redraw the logo. Never use stock, AI or illustrated car pictures. Blur plates.
- Never show the inactive landlines. Only 0322 2416460.
- No personal data in the repo beyond the business's own public contact details. The repo may not be private.
- Commit only to `claude/business-content-strategy-0n9ekc`. **Do not open a pull request, merge, or push to another branch unless Abdullah asks.**
- Do not touch the Next.js app at the repo root.
- Keep it simple. If a task starts growing (databases, logins, frameworks), stop and say so.

## 9. How to talk to Abdullah

- Lead with the answer. Short paragraphs, plain English, bullets and small tables when they help. No jargon without a one-line explanation.
- Give **one clear next action** at the end, sized 10 to 30 minutes.
- Be honest about uncertainty. Separate "known", "estimate" and "my recommendation".
- Do not agree automatically. If an idea beats the current priority, say so; if it is a distraction, "park it" and return to the task.
- Do not hype. One client is a signal, not a proven business.
- He wants "pazaz" (visual polish) but only after the basics work.

## 10. First things the new chat should do

1. Read this file, `HANDOFF.md` and `notes/car-lines.md`.
2. Reply to Abdullah with five bullets showing it understood the project, and the short list of blockers: opening time and days, the Google review link, the original logo file.
3. Start step 1 of section 7 without waiting for those answers, since none of them blocks it.
