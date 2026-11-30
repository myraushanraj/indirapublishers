/* ============================================================
   Indira Publishers – site configuration
   Edit this file only. Every page reads its details from here.
   ============================================================ */
window.SITE = {
  name: "Indira Publishers and Book Distributors",
  shortName: "Indira Publishers",
  tagline: "Academic and Educational Publishing",

  /* TODO: replace the placeholders below with the real details */
  adminEmail: "orders@example.com",     // order notifications are sent HERE
  infoEmail:  "info@example.com",       // general enquiries / contact form
  phone:      "+91 00000 00000",
  whatsapp:   "+91 00000 00000",
  address:    ["[Street address]", "[City, State – PIN]", "India"],
  hours:      "Monday to Saturday, 10:00 – 18:00 IST",
  gstin:      "",                       // optional, shown on the order e-mail if filled
  social: { facebook: "#", instagram: "#", linkedin: "#", youtube: "#" },

  /* Commerce */
  currency: "₹",
  shipping: { flat: 60, freeAbove: 999 },   // flat shipping charge; free above this subtotal
  orderPrefix: "IP",

  /* Optional: an HTML-form mail relay such as https://formsubmit.co/ajax/<your e-mail>
     When set, the order is POSTed there and the admin receives it without the
     customer's mail client. When blank, the site opens the customer's mail client
     with a pre-filled order e-mail addressed to adminEmail (pure front-end). */
  orderEndpoint: ""
};

/* Collections shown on the home page and used for catalogue filters */
window.COLLECTIONS = [
  { key: "Higher Education",  slug: "higher-education", blurb: "Textbooks for undergraduate and postgraduate programmes in commerce, management, engineering, science and law.", covers: ["IP-001","IP-007","IP-019"] },
  { key: "School Education",  slug: "school-education", blurb: "Practice books and workbooks aligned to Classes 7 to 10 in mathematics, science, physics and financial literacy.", covers: ["IP-027","IP-029","IP-030"] },
  { key: "Test Prep",         slug: "test-prep",        blurb: "Original practice material for JEE Main, CUET UG and CLAT UG with timed mixed sets and worked solutions.", covers: ["IP-035","IP-037","IP-042"] },
  { key: "Academic Self-Help",slug: "academic-self-help", blurb: "Short, practical workbooks on study routines, retention and academic writing for secondary and undergraduate students.", covers: ["IP-045","IP-046","IP-047"] }
];
