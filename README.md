# Yummilicious

A complete, responsive, interactive homepage for Yummilicious, a fictional Pakistani restaurant.
Built with semantic HTML, CSS and a little JavaScript (no frameworks).

**Live site:** https://hajara-waseem.github.io/yummilicious-homepage/

## What it does
- One-page site: hero, About, menu, opening hours, table booking form and a contact footer.
- **Menu filter:** All, Starters, Mains, Desserts and Drinks; shows and hides dishes in `js/main.js`.
- **Booking form:** validates name, phone, date (today up to one year ahead) and guests (1 to 12),
  shows friendly errors, moves keyboard focus to the first mistake and shows a confirmation.
  It is a practice form: nothing is sent or stored.
- **Responsive:** 3, 2 and 1 menu columns at 768px and 480px; no sideways scrolling down to 320px.
- **Accessible:** alt text, 4.5:1 contrast, keyboard use with a focus ring, skip link, 44px touch targets.
- **Fast:** WebP photos under 200 KB with `srcset`, lazy loading and set sizes.

## Quality checks (31 December 2026)
- Lighthouse (mobile and desktop): Performance 100, Accessibility 100, Best Practices 100, SEO 100.
  Full reports are in `docs/`.
- W3C HTML and CSS validators: no errors.
- Tested at 320, 360, 375, 414, 480, 600 and 768px wide: no overflow, all tap targets 44px or more.
- Day 9 refactor was checked with 20 before/after screenshots (no pixel differences).

## Project structure
- `index.html`: the page
- `css/style.css`: all styles (variables first, media queries last)
- `js/main.js`: menu filter, footer hours and the booking form
- `images/`: compressed WebP photos
- `screenshots/`: final desktop and mobile screenshots
- `docs/`: Final Delivery Note, Lighthouse reports and the design and process notes
  (colour, layout, responsive, filter, table booking, accessibility and performance, code review)

## Design system
- Colours: primary tomato red `#B5391B`, accent golden amber `#F2B134`, neutral dark brown `#2B1D16`,
  plus a few supporting colours for the form. All are CSS variables in `:root`.
- Type scale: h1 32px to 48px, h2 32px, h3 24px, body 16px.
- Spacing scale: 16px, 32px, 64px.

## Credits
Photos from Unsplash: hero by Jhigu Bhoye, About photo by ANOOF C.
Yummilicious is a fictional restaurant. The address, phone number and email are placeholders.

