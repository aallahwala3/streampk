# Car Lines + PostRang: handoff for the PC session (with Chrome)

Written 3 Dec 2026. This file continues `HANDOFF.md` (read that first, it holds the client facts, brand rules and rules list). This file only adds what changed since, and what to do next. Branch: `claude/business-content-strategy-0n9ekc`, repo `aallahwala3/streampk`. Work only in `sites/car-lines/` and `sites/TEMPLATE-GUIDE.md`. Do not touch the Next.js app at the repo root. No pull request, no other branch.

## 1. What is done (pushed)
- `sites/car-lines/index.html`: full deployable page. Opens from a plain folder. Checked at 390px and 1200px with Playwright, no JS errors.
- ONE config block (`CLIENT CONFIG`) in the page script, plus a small `STATIC HEAD` block at the top (title, description, share tags: WhatsApp cannot run JS so these are edited by hand per client).
- Confirmed hours now in: Mon to Thu and Sat 11:30 am to 8 pm. Friday 11:30 am to 12:30 pm, then 2 pm to 8 pm (Juma break). Sunday shown as closed (inferred from "Monday to Saturday"; not yet explicitly confirmed).
- Favicon, apple-touch icon and `og-share.jpg` made from the logo. JSON-LD (AutoDealer) built from confirmed facts only. No self-published rating in JSON-LD on purpose.
- Main button is now "Ask about a car" (WhatsApp with a prefilled message). "Leave a review" button exists but stays hidden until `writeReviewUrl` is filled.
- `cars.js` + a "Cars available now" section: each car gets an "Ask about this car" WhatsApp button with the car name prefilled, a SOLD tag option, and a "Stock list updated <date>" line. Empty list = section hidden. No placeholder cars are live.
- `sites/TEMPLATE-GUIDE.md` written (collect list, fill config, stock routine, preview, launch checklist). Its Deploy section still says "to be added".

## 2. Still open
**Blocked on Abdullah / Zain (do not invent):**
- Google "leave a review" link (Zain: Google Business Profile > "Get more reviews" > copy link). Needed for the button and the QR stand.
- 3 to 5 real cars on hand: a clean photo each plus make, model, year, km, price. Blur number plates.
- How Zain advertises cars today (WhatsApp status, PakWheels, OLX, nothing).
- Clean DSLR photos of the shopfront and showroom to replace the cluttered phone placeholders.
- Original logo file (they do not have it; keep the cut-out `images/logo.png`).
- Confirm Sunday is closed.

**Still to do in code/docs:**
- Step 6 of HANDOFF.md: hosting and domain plan (propose only, buy nothing). Verify current free-plan limits for Cloudflare Pages and Netlify before stating them. Domain must be registered in the client's name. Flag the problem of paying foreign registrars from Pakistan. Fill in the Deploy section of TEMPLATE-GUIDE.md.
- At launch: full address in `og:image`, set `siteUrl`, add site URL to the Google Business Profile, regenerate the review QR from the real link.

## 3. Stock-posting decision (agreed direction)
Method: **Zain WhatsApps photos plus one line, PostRang adds the car to `cars.js`** (about 1 minute per car, about 5 minutes a week). This is also a sellable monthly service ("we keep your stock list fresh"). Not building yet: Google Sheet feed, admin page, multi-photo galleries, filters. Revisit a Sheet only if the client is bothered by the delay or PostRang passes about 5 clients with weekly stock changes. Ideas researched: Google Sheet as source (no turnkey product found, photos are the weak point), WhatsApp concierge listing (UK precedent: Dealerway), ready-made showroom link apps (Showroom.Link beta, ADS-Share, Carverse; they put stock on someone else's platform). PakWheels: no embed or feed found; if Car Lines already has a PakWheels showroom page, just link to it.

## 4. First task for the PC session (uses Chrome)
Abdullah found a competitor and says there are many with the same business model. Question: **are they selling it in a better way?**
1. Open https://localseokarachi.pk/services/google-business-profile.html (and their home, pricing and any other service pages) in Chrome. The cloud session could not open it (network blocked), so nothing from the page is known yet.
2. Report, with exact quotes and prices as written: who runs it, what exactly is sold, price in PKR, what is included and what is NOT (website? review QR stand? monthly report? photos? review replies?), contract length, how they claim results, proof shown (case studies, real numbers, testimonials), how a customer contacts or buys, how the page is written (English or Urdu, jargon, trust signals).
3. Compare with PostRang's offer: PKR 30,000/month = Google Maps listing + Google Business Profile management (review replies, monthly photos, festive posts) + simple website + Google review QR stand + monthly results report. First 3 clients: no setup fee, no domain charge. Client 4 onward: PKR 10,000 setup plus domain extra.
4. Give a pick, not a list: what to copy, what to avoid, where PostRang is stronger, and the single sharpest change to the pitch. Separate known facts (from the page), estimates and your opinion.
Earlier unverified search notes: a Trustpilot listing for the site shows 3.8 from 2 reviews and claims 100+ Karachi businesses and month-to-month plans; the only Pakistani price found was a Lahore agency (Softvirtue) at about PKR 20,000/month for local SEO with a 3-month minimum, GBP bundled in. No Karachi GBP-only price found. Treat all of this as unverified.
Optionally, if time allows and Chrome is available, look at 2 or 3 other Karachi GBP or "Google Maps listing" sellers the same way. Keep it to about 30 minutes of looking, then stop and report. Research is not progress by itself.

## 5. Rules (same as before, short)
- Never invent facts about the business: no made-up stock, prices, reviews, hours or years.
- Logo is a navy C and a red L merged. Never redraw it. Use `images/logo.png`.
- Real photos only, no stock or AI images of cars. Blur number plates.
- Only 0322 2416460 is shown (call and WhatsApp). Never show the dead landlines.
- No personal data in the repo beyond the business's own public contact details.
- Keep it simple: no frameworks, no build step, no CMS, no database. Say what is NOT being built.
- No review incentives or discounts (Google policy). Do not review clients you are paid to manage.

## 6. How to talk to Abdullah
Direct and concise, lead with the answer, plain English, numbers where useful, pick one option instead of listing ten. He may reply in Hindi/Urdu/English mix; answer in English. He has ADHD and tends to chase new ideas: park new ideas in one line ("Parking lot: ..."), keep tasks to 10 to 30 minutes, end every reply with ONE clear next action. Current objective: first 3 paying PostRang clients. Car Lines is the test client and proof piece, so keep site work small and finish it; do not over-build.

## 7. Paste this into the new session
> Read `sites/car-lines/HANDOFF.md` and then `sites/car-lines/HANDOFF-PC.md` in full on branch `claude/business-content-strategy-0n9ekc`. First reply with five short bullets showing you understood, then do the task in section 4 of HANDOFF-PC.md using Chrome. Do not change any code until I say so. End with one next action for me.
