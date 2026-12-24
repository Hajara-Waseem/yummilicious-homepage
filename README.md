# Yummilicious

A responsive homepage for Yummilicious, a fictional Pakistani restaurant,
built with semantic HTML and CSS. Delivered in five stages.

## Stages
1. **Structure:** semantic HTML skeleton, one h1, sections in order.
2. **Design system:** three colours, one font and one spacing scale as CSS variables.
3. **Layout:** menu cards with CSS Grid, with Flexbox inside each card.
4. **Responsive:** breakpoints at 768px and 480px, mobile nav, 44px tap targets.
5. **Final polish:** footer with contact details and hours, a working Book a Table link,
   tidy code, and a client delivery package.

## Page contents
- Header with Flexbox nav (logo left, links right)
- Hero with one call-to-action link
- About section
- Menu: 6 dishes with prices in PKR, laid out as cards
- Opening hours
- Footer with address, phone, email and hours

## How the menu layout works
- **CSS Grid** (`.menu-grid`) makes 3 equal columns on desktop, with one `gap` value.
- **Flexbox** inside each card stacks name, description and price. `margin-top: auto`
  pins the price to the bottom, so prices line up across a row.
- No fixed heights. Adding a 7th card needs no CSS changes.

## Responsive
- Menu grid: 3 columns on desktop, 2 at 768px and below, 1 at 480px and below.
- Mobile header stacks; nav links and the button are at least 44px tall.
- Headline scales with `clamp()`. No horizontal scrolling down to 320px.

## Design system
- Colours: primary tomato red `#B5391B`, accent golden amber `#F2B134`,
  neutral dark brown `#2B1D16`.
- Type scale: h1 32px to 48px, h2 32px, h3 24px, body 16px.
- Spacing scale: 16px, 32px, 64px.

## Files
- `index.html`, `css/style.css`: the page
- `images/`: desktop, tablet and phone screenshots, and the W3C validation result
- `Yummilicious Delivery Note.docx`: summary for the client
- `Yummilicious Walkthrough.docx`: captioned tour of the page
- `docs/`: colour, layout and responsive design notes

Yummilicious is a fictional restaurant. The address, phone number and email are placeholders.