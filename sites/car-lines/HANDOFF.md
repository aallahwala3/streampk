# Car Lines website: handoff for the next chat

Written 30 Nov 2026. Read this whole file before doing anything. It is the full context for continuing the Car Lines website in a separate chat.

## 1. Who and why
- **Owner of the project:** Abdullah (not a developer). He runs two businesses: Karigar Knives (online knife brand) and **PostRang**, a service that sells local businesses a PKR 30,000/month package: Google Maps listing + Google Business Profile management + a simple website + a Google review QR stand + a monthly results report.
- **Car Lines is the first (test) client** for PostRang's website service, owner contact: Zain. The goal is a real, live site that becomes (a) proof to show other prospects and (b) the **reusable template** for every later PostRang client site.
- Abdullah's long-term goal is a $1M/year business. Right now the only goal that matters is getting the first 3 paying clients. Keep this work small and fast.

## 2. The client (facts)
**Confirmed by Abdullah**
- Name: Car Lines. Car dealer, Karachi. Signboard says **Since 1985**. Door says "Deals in all kinds of automobiles".
- They sell **both new and used cars**.
- Phone and **WhatsApp: 0322 2416460** (same number).
- The landlines painted on their door sign (021-…) are **inactive. Do not show them anywhere.**
- Address (from Google): V3J2+PC7, New M.A. Jinnah Rd, Fatima Jinnah Colony, Jamshed Quarters, Karachi 74200.
- Google listing on 30 Nov 2026: **4.3 stars, 46 reviews**, category Car dealer, shows "Closes 8 pm". No Website button, few photos. Many rival dealers on the same road.

**Not confirmed yet (ask Abdullah, do not invent)**
- Opening time and which days they are open.
- The real Google "leave a review" link (needed for the review button and the QR stand).
- Whether they have the original logo file.

## 3. Brand
- Logo: a **C and an L merged. The C is navy blue, the L is red.** (An earlier draft wrongly used a red ring. That was a mistake. Never redraw the logo. Use `images/logo.png`.)
- Colours: navy `#1b2258` and red `#de302c` on white. Fonts: Space Grotesk (headings), Inter (body), via Google Fonts.
- Tone: plain, local, trustworthy. English first. An Urdu version is a possible later extra, not now.

## 4. What exists now
Folder: `sites/car-lines/` in the repo `aallahwala3/streampk`, branch `claude/business-content-strategy-0n9ekc`.
```
sites/car-lines/
  index.html            the one-page site
  images/logo.png       transparent logo cut from a photo of their door (cleaned by script; edges may be slightly rough)
  images/street.jpg     shopfront with sign, cropped to the sign and cars
  images/showroom.jpg   inside the showroom, number plates blurred
  HANDOFF.md            this file
  START_PROMPT.md       the prompt Abdullah pastes into the new chat
notes/car-lines.md      client notes
```
- **index.html is a page fragment** (no doctype, html, head or body tags) because it was previewed as a private claude.ai artifact. It contains its own `<title>`, a `<meta name="claude:viewport-fit-sides">` tag (preview only), a `<style>` block and the content. **For real deployment it must be wrapped in a full HTML document** (doctype, `lang`, charset, viewport meta) and the preview-only meta tag removed.
- Sections: draft banner (remove at launch), hero with logo and Call / WhatsApp / Directions buttons, wide street photo, facts strip, about + showroom photo, Google reviews band (4.3, 46 reviews, links to Google), visit cards (address, phone, hours), footer ("Website by PostRang"), and a sticky bottom contact bar on phones.
- Elements marked with a yellow "⚑ confirm" flag still need the owner's OK (currently only the opening hours).
- Private preview of the current draft (only Abdullah can open it): https://claude.ai/artifact/PBTqjD4Uy2hfeFL7vEmVSu
- Abdullah's private lead tracker (a claude.ai artifact with a database): https://claude.ai/artifact/GbcFcR7E1jRf1uWbwCrwYF . Car Lines is lead L005. Only touch it if he asks.
- **This repo also contains an unrelated Next.js app at the repo root** (`package.json`, `next.config.js`, etc.). Leave it alone. Do all work inside `sites/car-lines/`.

## 5. The photos (important decision)
- The current photos are Abdullah's quick phone shots. They are cluttered (cables, stains, plastic chairs). They are placeholders.
- **Decision: replace them with clean real photos shot on Abdullah's DSLR.** Do **not** use illustrated, stock or AI-generated pictures of cars. Buyers want to see the real cars and fake images would destroy trust.
- Illustrations are fine for small icons only.
- Blur or hide number plates in any photo used.
- When new photos arrive: resize (about 1400px wide, JPEG quality around 80), keep file names meaningful, add alt text, lazy-load below the fold.

## 6. Work to do, in this order
1. **Make it deployable.** Wrap `index.html` in a full document, remove the preview-only meta tag, keep images as relative paths, check it works opened from a local folder and via `python3 -m http.server`.
2. **Check it on phone widths** (Abdullah's users will be on phones). Use the pre-installed Playwright/Chromium to screenshot at about 390px and 1200px. Fix anything cramped, clipped or low-contrast. Check the logo edges look clean on white.
3. **Add the basics a local business site needs:** a favicon made from the logo, Open Graph tags (title, description, a share image) so the link looks good on WhatsApp, a meta description, and `LocalBusiness` (AutoDealer) JSON-LD with name, address, phone, URL, opening hours (only once confirmed).
4. **Turn it into a template.** Move every client-specific value (name, tagline, since-year, phone, WhatsApp, address, maps link, hours, rating text, image file names, colours) into ONE clearly marked config block at the top, so a new client site is "copy folder, edit the block, swap photos, done" in about 2 hours. Keep it plain HTML, CSS and a few lines of JS. No frameworks, no build step, no CMS.
5. **Write `sites/TEMPLATE-GUIDE.md`**: a short, plain-English checklist for Abdullah: what to collect from a client (logo, 10-15 photos, hours, services, address, WhatsApp), how to fill the config block, how to preview, how to deploy.
6. **Deployment plan (propose, do not buy anything):** recommend a free static host (Cloudflare Pages or Netlify). Check the current free-plan limits before claiming anything. Domain must be registered **in the client's name**. Abdullah has no dedicated business phone number or confirmed way to pay foreign registrars from Pakistan yet, so explain the options and flag that as a risk.
7. **After launch:** add the site URL to Car Lines' Google Business Profile, and replace the Google review link and QR code using the real review link.

## 7. Rules (do not break these)
- **Do not invent facts**: no made-up stock, prices, testimonials, awards, years or hours. If it is not in section 2, ask.
- Keep the real Google numbers accurate and dated. If they change, update them with a date, or remove them.
- Keep it simple. Abdullah has a habit of over-building before customers exist. Prefer the cheapest version that works. No databases, no logins, no CMS.
- No personal data in the repo beyond the business's own public contact details. The repo may not be private.
- Do not open a pull request, merge, or push to another branch unless Abdullah asks. Commit to `claude/business-content-strategy-0n9ekc` only.
- Do not touch the repo's existing Next.js app.

## 8. How to talk to Abdullah
- Be direct and concise. Lead with the answer. Plain English, no jargon without a one-line explanation.
- He has ADHD: give **one clear next action** at the end, keep tasks small (10 to 30 minutes), and say what is *not* needed yet.
- He may reply in Hindi/Urdu/English mix. Always answer in English.
- Separate "known", "estimate" and "my recommendation".

## 9. Definition of done for this chat
- `sites/car-lines/index.html` is a full, valid HTML page that loads from a plain folder, looks right at phone and desktop widths, and has no "⚑ confirm" flags except the ones still genuinely unconfirmed.
- Client details live in one config block; `sites/TEMPLATE-GUIDE.md` exists.
- Everything committed and pushed to the branch, with a short summary to Abdullah that ends with his one next action.
