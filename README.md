# Eatery Template — restaurant & café sites in 30 minutes

A reusable Next.js template for local restaurants and cafés. Each new
client is **one file** (`config/site.ts`) plus a few photos. No database,
no auth, no backend — just a fast, mobile-first marketing site.

## Stack (deliberately tiny)

Next.js · React · Tailwind v4 · lucide-react. That's it.

## First-time setup

```bash
npm install
npm run dev          # http://localhost:3000
```

## Per-client workflow (~30 min each)

1. **Duplicate** this repo into a new folder, e.g. `cafe-azure/`.
2. **Drop photos** into `public/images/`:
   - `hero.jpg` (wide, appetising), `about.jpg`, `g1–g4.jpg` (gallery).
   - Pull these from the client's Instagram / Google listing.
3. **Edit `config/site.ts`** — name, tagline, phone, WhatsApp, address,
   Google Maps links, hours, menu, two brand colours. Nothing else.
4. `npm run dev` and check it on your phone (resize the browser narrow).
5. **Deploy free to Vercel**: push to GitHub → import on vercel.com.
   Demo link is `cafe-azure.vercel.app`. When they pay, point their
   real domain at it in Vercel → Settings → Domains.

## Where things live

| Need to change…        | Edit…                         |
|------------------------|-------------------------------|
| Anything per-client    | `config/site.ts`              |
| Brand colours          | `config/site.ts` → `theme`    |
| Section order / remove | `app/page.tsx`                |
| A section's layout     | `components/<Section>.tsx`    |

## The two Google Maps links

In `config/site.ts` you need two URLs — get both from Google Maps:
- `mapsUrl`: search the place → **Share** → copy link (the directions button).
- `mapsEmbedUrl`: **Share** → **Embed a map** → copy the `src="..."` value (the live map).

## Selling points to mention to owners

- Loads fast and looks right on phones (where their customers are).
- One-tap **Call / WhatsApp / Directions** bar — turns lookers into walk-ins.
- Built-in SEO (title, description, location) so they show up on Google.
- You own and host it; updates are quick.

---

⚠️ **Discipline note to self:** build this template once, then *freeze it*.
Client #2 onward is content edits, not engineering. Every hour spent
"improving the template" is an hour not spent walking into a restaurant.
The demos are bait. The job is the five conversations a day.
