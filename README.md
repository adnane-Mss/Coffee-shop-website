# Black & Brown — Taste the Art of Coffee

A single-page website for **Black & Brown**, a specialty coffee roaster in Rabat, Morocco. Built with plain HTML, CSS and vanilla JavaScript — no frameworks, no build step, no dependencies.

## Features

- **Vintage coffee-house design** with a modern layout — Playfair Display headings, Lora body text, espresso/caramel/cream palette
- **Light & dark mode** with a toggle, remembered between visits (localStorage)
- **Sticky header** with smooth scrolling and active-link highlighting as you scroll
- **3D effects using CSS transforms only**: tilting menu cards, flip cards for events, and a layered hero with mouse-tracked depth
- **Fully responsive** — desktop-first, with tablet and mobile layouts including a mobile navigation drawer
- **Scroll-reveal animations** and micro-interactions throughout (respects reduced-motion settings)

## Sections

1. Hero with slogan and "Visit Us" button
2. About — the roasting story
3. Menu with tabbed categories (Espresso, Filter, Cold Coffee, Tea, Pastries), photos, descriptions and prices in MAD
4. Photo gallery with a keyboard-friendly lightbox
5. Events with flip cards
6. Testimonials carousel
7. Blog — 3 preview cards that open full articles in a modal
8. FAQ accordion
9. Visit Us — fictional address, hours and contact

## Project structure

```
├── index.html    # Semantic page structure, all sections
├── style.css     # Design system, themes, layout, 3D effects
├── script.js     # Renders content and handles all interactions
├── data.js       # All text, menu items and photos — edit this to change the site
├── favicon.svg   # Browser tab icon
└── README.md
```

## Running it

Everything is static. Open `index.html` in a browser, or serve the folder with any static server. Relative paths mean it works anywhere — including GitHub Pages: just push the folder to a repository and enable Pages on it.

## Customising

All content (menu, events, reviews, blog posts, FAQ, address, hours) lives in **`data.js`**. Change the text there and the page updates — no need to touch the HTML or JavaScript.

Photos are hot-linked from Pexels (free stock photography) so no image files are needed in the repo.
