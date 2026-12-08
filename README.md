# CAMS – Conspi Academy of Management Studies (sample website)

A sample redesign of the CAMS website (CUSAT-affiliated MBA, Thiruvananthapuram), built with **React + Vite** and deployed on **Vercel**.

> This is a **sample preview**, not the official CAMS website. It is hidden from search engines and shows a "Sample preview" label.

## Run it locally

Needs Node.js 18 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

## Build

```bash
npm run build
```

The finished site is written to `dist/`.

## Where things are

| What | Where |
| --- | --- |
| All text, numbers, people, news, images | `src/data.js` |
| Pages (Home, About, MBA, Admissions, Placements, Faculty, Campus Life, Contact) | `src/pages/` |
| Header, footer, popup, lead form, hero slider, social bar | `src/components/` |
| Styles | `src/styles.css` |
| Images and the conference PDF | `public/images/` |
| Security headers, routing | `vercel.json` |

## Lead forms

There is no backend. The enquiry forms open WhatsApp with the student's details filled in, addressed to the admissions number set in `src/data.js` (`college.whatsapp`).

## Going live as the official site

1. In `src/data.js`, set `isSample = false` to remove the "Sample preview" label.
2. Remove the search-engine blocks: the `robots` meta tag in `index.html`, the `X-Robots-Tag` header in `vercel.json`, and `public/robots.txt`.
3. Deploy to Vercel (import this repo at vercel.com/new, or run `npx vercel deploy --prod`) and connect the college's domain.

## Content source

Text and images come from the current site, camsindia.ac.in. Placement figures, fees and phone numbers should be confirmed with the college before launch.
