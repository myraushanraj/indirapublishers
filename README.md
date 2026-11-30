# Indira Publishers and Book Distributors – Website

Static website (HTML, CSS and JavaScript only). No server, database or build step is needed.
Open `index.html` in a browser, or upload the whole `website/` folder to any static host
(Netlify, GitHub Pages, cPanel public_html, etc.).

## Pages
| File | Purpose |
|---|---|
| `index.html` | Home: hero, collections, featured books, about, network, publish |
| `catalogue.html` | All 30 titles with filters (collection, subject), search and sort |
| `book.html?id=IP-001` | Book details, table of contents, quantity + Add to Cart |
| `cart.html` | Cart, order form, checkout and confirmation |
| `about.html`, `publish.html`, `contact.html`, `policies.html` | Company pages |

## Edit these files
- `assets/js/config.js` – **start here**: admin e-mail, info e-mail, phone, address, hours,
  social links, shipping charge / free-shipping threshold, optional order endpoint.
- `assets/js/catalogue.js` – the book list (generated from `Indira_Publishers_Approved_Catalogue.xlsx`).
  **Prices, page counts, binding and year are placeholders** – edit them per title.
  Add the ISBN when it is assigned.
- `assets/images/covers/` (800×1200) and `assets/images/covers-thumb/` (400×600) – one JPEG per
  catalogue ID. To add a title, add both images and a new entry in `catalogue.js`.
- `assets/css/style.css` – theme (colours, fonts and sizes match the approved prototype).

## How orders reach the admin (front-end only)
1. The customer fills the order form on `cart.html` and presses **Place Order**.
2. The site builds an order e-mail (order ID, customer details, items, totals) and opens the
   customer's e-mail application addressed to `adminEmail` with a copy (Cc) to the customer.
   The customer presses Send. A confirmation screen shows the order text with
   "Open Order E-mail" and "Copy Order Details" buttons as a fallback.
3. Optional: set `orderEndpoint` in `config.js` to a form-to-e-mail relay such as
   `https://formsubmit.co/ajax/you@yourdomain.com`. The order is then posted directly and the
   admin receives it even if the customer's mail app is not set up. (The relay's one-time
   e-mail verification must be completed first.) If the post fails, the site falls back to step 2.

No payment is collected on the site; the admin confirms stock, payment and dispatch by e-mail.
The cart is stored in the visitor's browser (localStorage) and cleared after an order is placed.
