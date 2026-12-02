# Afro Stanley's Gym website

A responsive, multi-page Next.js website for Afro Stanley's Gym. The project includes the supplied hero video and logo, local still images extracted from the supplied video, animated page sections, responsive navigation, interactive training cards, membership inquiry links, weekly schedule inquiry cards and WhatsApp contact actions. The testimonial, team and event pages use honest empty states until approved real content is supplied.

## Requirements

- Node.js 20.9 or newer
- VS Code (recommended)
- npm (included with Node.js)

## Run locally

1. Extract the ZIP.
2. Open the `afro-stanleys-gym` folder in VS Code.
3. Open Terminal → New Terminal.
4. Run:

```bash
npm install
npm run dev
```

5. Visit http://localhost:3000

To test a production build:

```bash
npm run build
npm run start
```

## Main folders

- `public/videos/hero.mp4` — supplied homepage video. Replace this file to update the hero video, keeping the filename.
- `public/images/logo.webp` — supplied gym logo.
- `src/app/` — page routes and global styling.
- `src/components/` — shared navigation, footer, hero and motion components.
- `src/lib/site.ts` — central business information and editable content.

## Content that must be confirmed before launch

Some business details in the discovery notes were not independently verified. To avoid publishing invented information, the site intentionally uses inquiry-first membership pricing and keeps testimonials, instructor profiles and events unpublished until real, approved information is supplied. Confirm these with gym management before publishing:

- Current membership prices and package rules
- Official class timetable and operating hours
- Instructor names, photographs, roles and qualifications
- Actual Google reviews, current rating and review count
- Confirmed events and registration details
- Official email address and approved social-media links
- Exact map pin and preferred WhatsApp number

The contact numbers included from the supplied brief are +254 790 509670 and +254 740 750394. Confirm which number should be the primary WhatsApp contact.

## Media and image licensing

The logo and hero video were supplied for this project. The homepage collage and main photographic sections use stills extracted from the supplied gym video. Add more gym-owned photographs to `public/images/gym/` as they become available. The project does not scrape TikTok or Instagram. Use official embeds or approved media URLs when the gym supplies them.

## Animation and accessibility

Framer Motion powers page and component reveals. CSS handles navigation, hover and ambient movement. Animations respect `prefers-reduced-motion`. The hero video is muted, autoplaying and looping with a poster fallback.
# Afro-Stanley-s-Gym
