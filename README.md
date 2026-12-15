# Monetunes: hero section rebuild

A rebuild of the [monetunes.com](https://monetunes.com) homepage hero in **React 19 + TypeScript + Tailwind CSS v4**, built with Vite.
Every animation is plain CSS (keyframes and transitions), with no animation library.

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + production build to dist/
npm run preview   # serve the production build
npm run lint      # oxlint
```

**Deploy (Vercel):** import the repo. Vercel detects Vite automatically (build `npm run build`, output `dist`), so no config is needed.

## Structure

```
src/
├── content.ts                 # copy, nav links, logo lists, kept out of the markup
├── index.css                  # design tokens (@theme), buttons, every keyframe, reduced-motion rules
├── lib/utils.ts               # cn() class joiner + delay() for staggered entrances
└── components/
    ├── Header.tsx             # fixed header, Use Cases dropdown, animated mobile menu
    ├── Hero.tsx               # layout + breakpoints
    ├── HeroSearch.tsx         # artist search form (validation / loading states) + demo CTA
    ├── SocietyNetwork.tsx     # animated SVG: societies → Monetunes hub
    ├── SocietyMarquee.tsx     # infinite society-logo strip
    └── icons.tsx
public/                        # brand + society logos, favicons
```

## Decisions

**Matching the original.** The design tokens (colours, Inter, radius, spacing) come from the live site's CSS variables and are set as Tailwind theme tokens, so classes read `bg-canvas`, `text-fg-secondary`, `bg-brand`. The network diagram uses the same SVG geometry as the original, so it lines up exactly.

**Responsive behaviour**

| Width | Layout |
| --- | --- |
| < 640px | One column; search input and button stack; diagram scales down under the copy (the live site hides it on mobile) |
| 640–1023px | Input and button sit side by side; headline gets larger; diagram centred under the copy |
| 1024px+ | Two columns: copy left, diagram right |
| 1280px+ | Full desktop nav. Below this the header switches to the hamburger menu, because the full nav needs about 1100px and would overflow |

The headline uses `clamp()` on small screens, so it stays on two lines down to 320px, and `text-balance` keeps the line breaks even. The hero is `min-h-svh`, so the society strip always sits at the bottom of the first screen without jumping when mobile browser bars hide.

**Animation (CSS only, all subtle)**

- *Entrance:* staggered fade-up with a slight blur. Each element sets its delay with a `--delay` custom property, so the timing reads in the JSX: headline, copy, search, demo prompt, then the strip.
- *"owed":* a red ink sweep fills the word left to right once the headline has landed (animated `background-clip: text` gradient).
- *Diagram:* the hub and nodes pop in, the rails draw outwards (`stroke-dashoffset` with `pathLength=1`), then royalty "comets" flow from each society into the hub. Each comet's tapered tail is a stack of dashes. `stroke-dashoffset` is an inherited property, so one animation on the group drives every layer. A ring ripples off the hub as each comet lands, and the society's ring flashes as it leaves. Every rail has its own duration and offset, so the rails never move in step.
- *Marquee:* two copies of the logo list on a track that slides by `-50%`, so the loop has no seam. Hover pauses it, and the edges fade out with `mask-image`.
- *Micro-interactions:* a sheen sweeps across primary buttons on hover, buttons scale slightly when pressed, the input gets a brand focus ring, an empty submit shakes the field, the hamburger morphs into a cross, the dropdown scales in, and the mobile menu animates its height with the `grid-template-rows: 0fr → 1fr` trick.
- *Performance:* entrances animate `opacity`/`transform`. The keyframe ends on `filter: none` (not `blur(0)`), so no filter layer is left behind around the looping SVG.
- *`prefers-reduced-motion`:* everything jumps to its final state, the comets are hidden and the marquee stops.

**Accessibility.** Skip link, labelled nav landmarks, `aria-expanded`/`aria-controls` on both menus, Escape and outside-click to close, `inert` on closed menus so hidden links can't be tabbed to, an `aria-live` region for search feedback, a descriptive `role="img"` label on the diagram, and duplicate marquee logos hidden from screen readers.

**Search.** There is no API behind this rebuild. The form shows the same states as the live site (validation, then a "Searching" spinner) and then says plainly that search isn't connected, with a link to monetunes.com. "Book a demo" opens the real cal.com booking page.
