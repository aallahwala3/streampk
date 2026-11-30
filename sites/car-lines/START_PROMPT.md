# Prompt to paste into the new chat

Paste everything below the line into a new Claude Code session opened on the `aallahwala3/streampk` repository (branch `claude/business-content-strategy-0n9ekc`).

---

You are taking over the development of a small website for a client called Car Lines. I am Abdullah. I am not a developer, so explain things in plain English and keep it short.

**Start by reading `sites/car-lines/HANDOFF.md` in full. It holds everything: the client facts, the brand, what already exists, the photo decision, the ordered task list, the rules and how to talk to me. Also read `notes/car-lines.md`.** Do not touch the Next.js app at the repo root. All work stays inside `sites/car-lines/` (plus the guide file named below).

Before you change anything, reply with:
1. Five bullets showing you understood the project (who the client is, what the site is for, what is confirmed, what is not).
2. The list of questions you still need me to answer (only the real blockers: opening hours, Google review link, original logo file).

Then do the work in this order, committing small steps to the branch `claude/business-content-strategy-0n9ekc`:
1. Make `sites/car-lines/index.html` a full deployable HTML page (it is currently a fragment). Keep relative image paths.
2. Check it at phone and desktop widths with screenshots. Fix any layout, contrast or logo-edge problems.
3. Add a favicon from the logo, Open Graph tags so the link looks good on WhatsApp, a meta description and AutoDealer JSON-LD (only use facts marked confirmed).
4. Move every client-specific value into ONE clearly marked config block at the top so a new client site takes about 2 hours. Plain HTML, CSS and a few lines of JS only. No frameworks, no build step, no CMS.
5. Write `sites/TEMPLATE-GUIDE.md`: a plain-English checklist for what to collect from a client, how to fill the config block, preview it and deploy it.
6. Propose (do not buy or sign up for anything) a free hosting option and a domain plan. Verify current free-plan limits before stating them. The domain must be registered in the client's name. Flag the problem of paying foreign domain registrars from Pakistan.

Rules that matter most:
- **Never invent facts** (no made-up stock, prices, reviews, hours or years). If it is not confirmed in the handoff, ask me.
- The logo is a **navy C and a red L merged**. Use `images/logo.png`. Never redraw it.
- Do not use stock, illustrated or AI-made pictures of cars. I will shoot clean real photos with my DSLR and send them later. Blur number plates.
- Never show the landline numbers. Only 0322 2416460 (call and WhatsApp).
- Keep it simple. I tend to over-build. Choose the cheapest version that works and tell me what we are NOT building yet.
- Do not open a pull request or push to any other branch.

When you finish each step, tell me in two or three lines what changed and give me **one clear next action** for me to do. If I send a new photo or a correction, update the files and the notes.
