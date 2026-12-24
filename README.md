# Noorwood

Website for Noorwood, a concept studio that makes solid wood furniture by hand. Built with Next.js, React and Tailwind CSS.

## Run it

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000. For a production build, run `npm run build` and then `npm start`.

## Pages

| Address | What it shows |
| --- | --- |
| `/` | Home, with the time-of-day light control |
| `/collection` | All 18 pieces, filtered by room and wood |
| `/collection/[slug]` | One piece: photos, size and wood options, live estimate |
| `/workshop` | How a piece is made |
| `/timber` | Four woods compared, and the care guide |
| `/contact` | Enquiry form that writes an email |
| `/credits` | Photo credits |

## Change the content

- `lib/site.ts`: email, city and description
- `lib/pieces.ts`: furniture, sizes, prices (PKR) and woods
- `app/globals.css`: colours, fonts and the light effect

## Before a real launch

- Replace `hello@noorwood.example` in `lib/site.ts`. It is a placeholder.
- Prices, sizes, lead times and workshop details are invented sample content.
- On Vercel the site address is picked up on its own. On another host, set `NEXT_PUBLIC_SITE_URL` so the sitemap and link previews are correct.
- Keep the `/credits` page while the current photos are in use. Their Creative Commons licences require it.
