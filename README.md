# Yummilicious

A responsive homepage for Yummilicious, a fictional Pakistani restaurant,
built with semantic HTML, CSS and a little JavaScript. Delivered in nine stages.

**Live site:** https://hajara-waseem.github.io/yummilicious-homepage/

## Stages
1. **Structure:** semantic HTML skeleton, one h1, sections in order.
2. **Design system:** three colours, one font and one spacing scale as CSS variables.
3. **Layout:** menu cards with CSS Grid, with Flexbox inside each card.
4. **Responsive:** breakpoints at 768px and 480px, mobile nav, 44px tap targets.
5. **Final polish:** footer with contact details and hours, a working Book a Table link,
   tidy code, and a client delivery package.
6. **Interactivity:** a menu filter (All, Starters, Mains, Desserts, Drinks) in `js/main.js`.
7. **Table Booking Form:** Added a responsive booking form with JavaScript validation and booking confirmation.

8. **Accessibility and performance:** descriptive alt text, a contrast audit, keyboard
   navigation with visible focus and a skip link, compressed WebP photos, and a better
   page title and meta description.

9. **Code review and cleanup:** the page looks and behaves exactly the same, but the code is tidier:
   colours and sizes live in CSS variables, duplicate rules are merged, classes have clearer
   names, and the JavaScript has named constants and comments.

## Page contents
- Table booking section with name, phone, date, guest count and optional special note
- Field-specific validation messages
- Booking confirmation displaying the submitted details

## Accessibility and performance (Day 8)
- Photos: the About photo has descriptive alt text; the hero photo is decorative, so it uses `alt=""`.
- Contrast: all text passes 4.5:1 (WCAG AA); form field borders were darkened to pass 3:1.
- Keyboard: every link, button and form field can be reached with Tab and shows a thick focus ring.
  A "Skip to main content" link is the first Tab stop.
- Images: resized and converted to WebP, each under 200 KB. `srcset`/`sizes` let phones download
  the smaller file, `width`/`height` stop layout jumps, and the About photo uses `loading="lazy"`.
- Page title and meta description rewritten to say what the site is and what visitors can do.
- Photo credits (Unsplash): Jhigu Bhoye (hero) and ANOOF C (About), also shown in the page footer.

## Code review and cleanup (Day 9)
- Fixed a structure bug: the booking section is now inside `<main>`.
- All colours and repeated sizes are CSS variables (no colour codes outside `:root`).
- One mobile block and one tablet block instead of several; shared rules grouped together.
- Renamed unclear classes: `.time` to `.time-range`, `.filters` to `.menu-filters`,
  logo paragraph to `.site-logo`, and the submit button's ID styling to `.booking-submit`.
- JavaScript: named constants (`MAX_GUESTS` and others), simpler `showError`, and comments
  explaining the phone, date and security choices.
- Checked with 20 before/after screenshots (no pixel differences) and a behaviour test.
- Full list and before/after examples: `docs/Yummilicious Code Review Note.docx`.

## How the menu filter works
- Each dish card has a `data-category` label and each button a `data-filter` label.
- Clicking a button runs one function, `applyFilter()`, which shows every card whose
  category matches (or all of them for "All") and hides the rest.
- The same function marks the clicked button as active (`is-active`) and clears the others,
  so it works the same way on every click.
- Adding a category needs one new button and new labels, with no JavaScript changes.

## How the menu layout works
- **CSS Grid** (`.menu-grid`) makes 3 equal columns on desktop, with one `gap` value.
- **Flexbox** inside each card stacks name, description and price. `margin-top: auto`
  pins the price to the bottom, so prices line up across a row.
- No fixed heights. Adding another card needs no CSS changes.

## Responsive
- Menu grid: 3 columns on desktop, 2 at 768px and below, 1 at 480px and below.
- Mobile header stacks; nav links, filter buttons and the main button are at least 44px tall.
- Headline scales with `clamp()`. No horizontal scrolling down to 320px.

## Design system
- Colours: primary tomato red `#B5391B`, accent golden amber `#F2B134`,
  neutral dark brown `#2B1D16`.
- Type scale: h1 32px to 48px, h2 32px, h3 24px, body 16px.
- Spacing scale: 16px, 32px, 64px.

## Files
- `index.html`: the page
- `css/style.css`: all styles
- `js/main.js`: the menu filter
- `images/`: compressed WebP photos, screenshots and the W3C validation result
- `docs/`: all Word notes (colour, layout, responsive, filter, table booking, accessibility and
  performance, delivery note and walkthrough)
- Booking form validation and confirmation logic in `js/main.js`
- Booking form styling in `css/style.css`
- Booking form explanation and screenshots in the task Word document

## How the booking form works

- Visitors enter their name, phone number, booking date
  and number of guests.
- The special note field is optional.
- JavaScript checks that the name is not empty.
- Phone numbers are checked for a valid-looking format.
- Past booking dates are not accepted.
- The number of guests must be between 1 and 12.
- Friendly error messages appear below invalid fields.
- When all required details are valid, a confirmation message displays the booking summary.

This is a practice form. No actual reservations are sent or stored.

Yummilicious is a fictional restaurant. The address, phone number and email are placeholders.
