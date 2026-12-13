# NEXORA — Futuristic SaaS Pricing Page

A fictional SaaS pricing page built for InternCircle Full Stack Web Development — Project 03. Pure HTML, CSS and vanilla JavaScript, with no frameworks or libraries.

**Live demo:** [https://saisingh7781.github.io/Nexora-Pricing-Cards/]

## Features
- Three pricing tiers: Starter, Professional and Enterprise
- Monthly / yearly billing toggle with a sliding glow thumb
- Animated price counter that rolls to the new value when billing changes
- Glassmorphism cards with a cursor-following spotlight effect
- Rotating neon gradient border on the "Most Popular" plan
- Interactive particle-network canvas background that reacts to the cursor
- 3D tilt on pricing cards with HUD-style corner brackets
- Magnetic call-to-action buttons
- Headline "decode" text effect and a staged page-load entrance
- Spark burst when switching to yearly billing
- Animated stats section (count-up when scrolled into view)
- Animated aurora background, grid overlay and shimmering gradient headline
- "Most Popular" and "Best Value" ribbons
- Responsive CSS Grid layout with tablet and mobile breakpoints
- Keyboard-visible focus styles and accessible `aria-pressed` states
- `prefers-reduced-motion` support (all animations turn off)
- Semantic HTML

## Tech stack
- HTML5
- CSS3 (Grid, Flexbox, custom properties, `@property`, `backdrop-filter`, conic gradients, 3D transforms)
- JavaScript (ES6, DOM manipulation, `requestAnimationFrame`, Canvas API, IntersectionObserver)
- Google Fonts: Sora and DM Sans

## Project structure
```
nexora/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Run locally
1. Download or clone this repository.
2. Open the folder in VS Code.
3. Open `index.html` with Live Server, or open it directly in a browser.

## Deploy with GitHub Pages
1. Push `index.html`, `style.css`, `script.js` and `README.md` to a GitHub repository.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select `main` and `/(root)`, then save.
5. Wait for the published URL to appear.

## Screenshots
Add your screenshots to a `screenshots/` folder and link them here:

| Dash borad | Monthly view | Yearly view | final page |Mobile (360px) | 
|---|---|---|
| ![Dashboard](screenshots/dashboard.png)| ![Monthly](screenshots/monthly.png) | ![Yearly](screenshots/yearly.png) | ![Mobile](screenshots/mobile.png) | ![final page](screenshots/finalpage.png)

## What I learned
- Building responsive layouts with CSS Grid and media queries
- Managing UI state with vanilla JavaScript
- Animating numbers with `requestAnimationFrame`
- Creating glass and glow effects with modern CSS
- Writing accessible interactions (focus states, `aria-pressed`, reduced motion)

## Notes
NEXORA, its plan names, feature descriptions and prices are fictional and created for this learning project. The CTA links use placeholder email addresses; replace them with your own contact or demo action if you like.
