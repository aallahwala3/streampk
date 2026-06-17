# StreamPK — Pakistan-First Live IPTV Platform

A Netflix-style interface for full live IPTV channels, powered by [iptv-org](https://iptv-org.github.io/).

> **Content Rule:** StreamPK plays **full live IPTV channels only**.  
> No trailers. No clips. No sample videos. No VOD. No fake playback.

---

## Features

| Feature | Description |
|---|---|
| 🇵🇰 Pakistan-first | Urdu, Hindi, English channels prioritized |
| 📡 Live IPTV | HLS.js player, LIVE badge, no seek bar |
| 🔍 Smart search | English / Hindi / اردو / Roman Urdu |
| 📋 My Channels | Watchlist + recently watched |
| 🏥 Stream health | Auto-check, user reports, hide broken |
| 👤 Auth | Signup / Login / Profiles |
| 🔧 Admin | Sync, approve channels, view reports |
| 📱 Responsive | Mobile-first design |

---

## Tech Stack

- **Next.js 14** (App Router, TypeScript)
- **Tailwind CSS** + shadcn/ui
- **Framer Motion**
- **HLS.js** for M3U8 live streams
- **PostgreSQL** + **Prisma ORM**
- **Custom JWT auth** (bcrypt passwords)

---

## Quick Start

### 1. Prerequisites

- Node.js 18+
- PostgreSQL 14+
- npm or pnpm

### 2. Install

```bash
git clone <your-repo>
cd streampk
npm install
```

### 3. Environment

```bash
cp .env.example .env
```

Edit `.env`:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/streampk"
NEXTAUTH_SECRET="your-32-char-secret"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

Generate a secret:
```bash
openssl rand -base64 32
```

### 4. Database

```bash
# Create tables
npm run db:push

# Or use migrations
npm run db:migrate
```

### 5. Sync IPTV Content

```bash
# Full sync from iptv-org.github.io (fetches all channels + streams)
npm run sync:iptv

# Or import from M3U playlist
npm run sync:iptv  # runs full sync including M3U
```

**Note:** The first sync imports ~20,000+ channels. Pakistan channels are auto-prioritized.  
After syncing, channels need admin approval before appearing on the homepage.

### 6. Create Admin User

```bash
# Via database directly:
psql $DATABASE_URL -c "UPDATE users SET role='ADMIN' WHERE email='your@email.com';"
```

Or sign up at `/signup`, then update via Prisma Studio:
```bash
npm run db:studio
```

### 7. Approve Channels (Admin)

1. Go to `/admin/dashboard`
2. Click **"Full Sync"** to import channels
3. Go to **Manage Channels** → approve Pakistan/Urdu channels first

### 8. Run

```bash
npm run dev
# Open http://localhost:3000
```

---

## Stream Health Checker

Automatically tests stream URLs for availability:

```bash
npm run health:check
```

Marks streams as: `WORKING | BROKEN | GEO_BLOCKED | TIMEOUT | UNKNOWN`

Run periodically via cron:
```cron
0 * * * * cd /app && npm run health:check
```

---

## IPTV-org Integration

StreamPK pulls all content from [iptv-org](https://iptv-org.github.io/), the world's largest
free IPTV collection. Data sources used:

| Endpoint | Used For |
|---|---|
| `/api/channels.json` | Channel metadata, logos, countries |
| `/api/streams.json` | HLS stream URLs |
| `/api/categories.json` | Genre/category tags |
| `/api/languages.json` | Language codes |
| `/api/countries.json` | Country names and flags |
| `/iptv/index.m3u` | Full M3U playlist import |
| `/iptv/countries/pk.m3u` | Pakistan-specific playlist |
| `/iptv/languages/urd.m3u` | Urdu language playlist |

### Pakistan-First Scoring

Channels are scored on a priority scale:
- Country = PK: +100 pts
- Language = Urdu: +80 pts
- Broadcast area includes PK: +60 pts
- Language = Hindi: +40 pts
- Region = Asia: +30 pts
- Language = English: +20 pts
- Country = IN: +15 pts

---

## Content Policy

StreamPK strictly follows the full-live-content-only rule:

- ✅ Full live IPTV channels from iptv-org
- ✅ HLS M3U8 streams
- ✅ Pakistan, Urdu, Hindi, English channels
- ❌ No trailers
- ❌ No clips or short previews
- ❌ No sample/demo videos
- ❌ No copyrighted VOD content
- ❌ No Netflix/Prime/Disney rips

If a stream is broken, users can report it. Admin can hide broken channels.

---

## Deployment

### Vercel (Recommended)

```bash
vercel deploy
# Set environment variables in Vercel dashboard
```

### Docker

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY . .
RUN npm ci && npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

```bash
docker build -t streampk .
docker run -p 3000:3000 --env-file .env streampk
```

### PM2 (VPS)

```bash
npm run build
pm2 start npm --name streampk -- start
```

---

## Project Structure

```
streampk/
├── prisma/
│   └── schema.prisma          # All DB models
├── src/
│   ├── app/
│   │   ├── (app)/             # Main pages
│   │   │   ├── page.tsx       # Homepage
│   │   │   ├── browse/        # Browse all channels
│   │   │   ├── channel/[id]/  # Channel detail + player
│   │   │   ├── search/        # Search page
│   │   │   ├── watchlist/     # My channels
│   │   │   └── admin/         # Admin dashboard
│   │   ├── (auth)/
│   │   │   ├── login/
│   │   │   └── signup/
│   │   └── api/
│   │       ├── auth/          # Login, signup, logout, me
│   │       ├── channels/      # List + detail
│   │       ├── search/        # Full-text search
│   │       ├── watchlist/     # Save/remove channels
│   │       ├── history/       # Watch history
│   │       ├── homepage/      # Homepage rows
│   │       ├── health/report/ # Report broken stream
│   │       ├── stream-proxy/  # Optional HLS proxy
│   │       └── admin/         # Sync, approve, stats
│   ├── components/
│   │   ├── layout/Navbar.tsx
│   │   ├── channel/
│   │   │   ├── ChannelCard.tsx
│   │   │   ├── ChannelRow.tsx
│   │   │   └── HeroBanner.tsx
│   │   └── player/LivePlayer.tsx
│   ├── lib/
│   │   ├── prisma.ts
│   │   ├── auth.ts
│   │   ├── iptv-org.ts
│   │   └── m3u-parser.ts
│   └── scripts/
│       ├── sync-iptv.ts       # IPTV-org sync
│       └── stream-health.ts   # Health checker
├── .env.example
├── package.json
├── prisma/schema.prisma
└── README.md
```

---

## License

StreamPK is open-source. IPTV channel data is sourced from [iptv-org/iptv](https://github.com/iptv-org/iptv) under the Unlicense.
