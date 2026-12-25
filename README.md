# Wobbo site

Next.js 16, React 19, Tailwind CSS 4, GSAP and Lenis.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

Add `?night` or `?day` to the address to preview the two heroes.

## Where things are

```
src/
  content/site.ts        every price, link, the brand name and the home page copy
  content/service-pages.ts  copy for the four service pages
  content/samples.ts     the six sample landing pages and the dashboard design
  content/chat.ts        what the intern chat says, and how it picks an answer
  app/
    layout.tsx           fonts, metadata, smooth scroll, loader
    page.tsx             the home page's section order
    work/page.tsx        every sample, with details
    services/            one small page file per service; an unknown address is a real 404
    opengraph-image.tsx  the picture shown when a link is shared
    actions.ts           contact form (runs on the server)
    robots.ts, sitemap.ts, icon.svg
    globals.css          design tokens, then imports src/styles
  components/
    Loader.tsx, Navbar.tsx
    sections/            one file or folder per section
    motion/              reusable behaviour: Marquee, FillHeading, RevealGroup, ScrambleText, SmoothScroll
    ui/                  Badge, ButtonLink, Roll, Wordmark
    art/                 code-drawn stickers and avatar
  lib/                   GSAP setup, loader signal, night mode, SEO settings
  styles/                CSS for the parts utilities can't express well
```

## Common changes

| To do this | Change this |
| --- | --- |
| Rename the studio | `brand.name` in `content/site.ts`. The face only appears if the name ends in "o"; otherwise edit `ui/Wordmark.tsx`. `app/icon.svg` is separate. |
| Change prices, services or copy | `content/site.ts` |
| Point the footer button at a booking page | `contact.bookingUrl` in `content/site.ts` |
| Edit a service page or add its real example | that service in `content/service-pages.ts` |
| Add or change a sample | `content/samples.ts`, with its pictures in `public/work/pages`. `homeSamples` picks the four under the flagship on the home page. |
| Swap in a real work shot | put the picture in `public/work`, then update its line in `workShots` in `content/site.ts`. The line under the strip is `workShotsNote` |
| Change what the chat says | the `answers` list in `content/chat.ts` |
| Change the contact form's wording or options | `contactForm` in `content/site.ts` |
| Show social links | add them to `socials` in `content/site.ts` |
| Add, remove or reorder a section | `app/page.tsx` |
| Change a colour everywhere | `@theme` in `app/globals.css` |

## How it works

**Server and browser code.** Sections are Server Components, so their text is in the HTML before any
JavaScript runs. Only the pieces that move or react are Client Components (`"use client"`).
`Services.tsx` draws its stickers on the server and hands them to `ServiceList.tsx`, which keeps the
artwork out of the JavaScript bundle.

**Styling.** The tokens in `@theme` create both CSS variables and Tailwind classes, so `--color-orange`
is also `bg-orange` and `text-orange`. Layout and type use Tailwind classes in the component. The loader,
navbar, hero and services list keep plain CSS files because they rely on keyframes, clip-paths and many
linked states. Those files sit in Tailwind's `components` layer, so a utility class always wins over them.

**Page start.**
1. A one-line script in `layout.tsx` adds `.js` to the page. The loader is only visible with that class,
   so it can't trap a visitor when JavaScript is off. It also hides itself after 8 seconds if the app fails to load.
   It also adds `.booted`, which skips the loader, if it already played this session or the link points at a section.
2. `Loader.tsx`, on the home page only, plays for about a second and calls `markSiteReady()`.
3. `SmoothScroll.tsx` unlocks scrolling and `HeroStage.tsx` types the headline. Both wait through `onSiteReady()`.

**Hero.** It is `position: sticky` inside the `#top` box, so the intro slides over it. `HeroStage.tsx`
shrinks and dims it on the way, and adds `data-covered` once it is hidden, which pauses its star animations.

**Night mode.** `useNightTime()` returns the visitor's local time from 8pm to 6am and `null` otherwise.
It adds the stars' moon and a line under the headline. The headline itself never changes, so search engines always read the same one.

**Marquee.** It prints its children twice and slides by half its width. Scrolling raises the animation's
`playbackRate`, but the direction never changes: the tools strip goes left to right, the work shots right to left.

**Services card.** `useFollower()` moves the card 14% of the remaining distance each frame, tilts it with
its speed, and stops the loop once it arrives.

**Reduced motion.** Every GSAP effect checks `prefersReducedMotion()` first, and `base.css` switches off CSS animation.

**Intern chat.** `ChatWindow.tsx` keeps the messages and calls `answer()` in `content/chat.ts`. That counts how many
words of the question match each written answer, times the answer's weight, and the highest score wins. No match means
it says so and points to the contact address. "Which plan fits me?" starts a two-question flow, remembered in `step`.
Prices and timelines are read from `site.ts`. It is not an AI and nothing typed leaves the browser. To connect n8n
later, call it from a server route with a limit per visitor, never from the browser: a webhook address in browser code is public.

**Contact form.** The footer form calls `sendContact()` on the server, which checks the fields and posts
`{ name, email, purpose, details }` to `CONTACT_WEBHOOK_URL`. Until that is set, the form tells visitors that nothing was sent.
A hidden field catches simple bots. There is no limit per visitor yet.

## Before launch

- [ ] Real email, phone and booking link in `content/site.ts`
- [ ] Real social links, prices and footer line in `content/site.ts`, and a check of every answer in `content/service-pages.ts`
- [ ] `NEXT_PUBLIC_SITE_URL` and `CONTACT_WEBHOOK_URL` in your host's settings (see `.env.example`)
- [ ] Terms and Privacy pages. The footer names them, but they are plain text.
- [ ] Last: `SITE_LIVE=true` in your host's settings, then rebuild. Until then search engines are asked not to index the site.
