# Indira Publishers and Book Distributors – Website

Static website (HTML, CSS and JavaScript only). No server, database or build step is needed.
Open `index.html` in a browser, or upload the whole `website/` folder to any static host
(Netlify, GitHub Pages, cPanel public_html, etc.).

## Pages
| File | Purpose |
|---|---|
| `index.html` | Home: hero, collections, about, network, publish |
| `catalogue.html` | All 30 titles; `?collection=Test%20Prep` shows one collection |
| `book.html?id=IP-001` | Book details, table of contents, Enquire Now button |
| `about.html`, `publish.html`, `contact.html`, `policies.html` | Company pages |

## Edit these files
- `assets/js/config.js` – **start here**: e-mail, phone, WhatsApp number, address, hours,
  social links, optional enquiry endpoint.
- `assets/js/catalogue.js` – the book list (generated from `Indira_Publishers_Approved_Catalogue.xlsx`).
  **Page counts, binding and year are placeholders** – edit them per title.
  Add the ISBN when it is assigned.
- `assets/images/covers/` (800×1200) and `assets/images/covers-thumb/` (400×600) – one JPEG per
  catalogue ID. To add a title, add both images and a new entry in `catalogue.js`.
- `assets/css/style.css` – theme (colours, fonts and sizes match the approved prototype).

## How enquiries reach you (front-end only)
Every "Enquire Now" button opens a popup with the phone, e-mail and WhatsApp details and a form
(name, e-mail, contact, comment). The visitor chooses "Send by E-mail" or "Send on WhatsApp";
their own app opens with the enquiry filled in, and they press Send.

Optional: set `enquiryEndpoint` in `config.js` to a form-to-e-mail relay such as
`https://formsubmit.co/ajax/you@yourdomain.com` (complete its one-time e-mail verification first).
"Send by E-mail" then delivers directly, without the visitor's e-mail app.

To open the popup from any new button, add `data-enquire`, e.g. `data-enquire="IP-001"` or
`data-enquire="Bulk order"`.

## After editing a CSS or JS file
The pages load these files as `style.css?v=...`. Change the `v` value in every page when you edit
one, otherwise returning visitors may see the new page with the old, saved styles.
