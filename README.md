# Noorwood

Website for Noorwood, a concept studio that makes solid wood furniture by hand. Built with Next.js, React and Tailwind CSS.

## Demo

[![Noorwood home page](screenshots/01-home.jpg)](https://aliahmedkhoso.dev/videos/noorwood-furniture-website.mp4)

Click the picture to play the demo video, with voiceover.

## Screenshots

| | |
| --- | --- |
| ![Home collection](screenshots/02-home-collection.jpg) | ![Home timber](screenshots/03-home-timber.jpg) |
| ![Collection](screenshots/04-collection.jpg) | ![Piece configurator](screenshots/05-piece-configurator.jpg) |
| ![Piece light control](screenshots/06-piece-light-control.jpg) | ![Workshop](screenshots/07-workshop.jpg) |
| ![Contact](screenshots/08-contact.jpg) |  |

On a phone:

<img src="screenshots/09-mobile-home.jpg" alt="Mobile home" width="240"> <img src="screenshots/10-mobile-piece.jpg" alt="Mobile piece" width="240">

## Download the project

**Clone it with Git:**

```bash
git clone https://github.com/Ali-Khoso/noorwood-furniture-website.git
cd noorwood-furniture-website
```

**Or download it without Git:** click the green **Code** button at the top of this page, choose **Download ZIP**, extract it and open the `noorwood-furniture-website-main` folder.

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

## Where the pictures live

| Folder | What goes in it |
| --- | --- |
| `screenshots/` | Screenshots of the running website only |
| `public/images/` | Furniture, timber and workshop photos used by the website |
| `app/icon.svg` | The browser tab icon |
