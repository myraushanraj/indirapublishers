/* ============================================================
   Indira Publishers – site configuration
   Edit this file only. Every page reads its details from here.
   ============================================================ */
window.SITE = {
  name: "Indira Publishers and Book Distributors",
  shortName: "Indira Publishers",
  tagline: "Academic and Educational Publishing",

  infoEmail:  "info@indirapublishers.in",  // all enquiries and forms are sent HERE
  phone:      "+91 99102 50224",
  whatsapp:   "+91 99102 50224",         // used for every WhatsApp link and the floating button
  /* TODO: add the address, and replace the hours and social links with the real details */
  address:    [],   // e.g. ["12 Example Road", "New Delhi - 110001", "India"]; shown on the Contact page once filled
  hours:      "Monday to Saturday, 10:00 – 18:00 IST",
  social: { facebook: "#", instagram: "#", linkedin: "#", youtube: "#" },

  /* Optional: a form-to-e-mail relay such as https://formsubmit.co/ajax/<your e-mail>
     When set, the enquiry popup sends straight to you. When blank, it opens the
     visitor's own e-mail app with the enquiry filled in, and they press Send. */
  enquiryEndpoint: ""
};

/* Collections shown on the home page and used for catalogue filters */
window.COLLECTIONS = [
  { key: "Higher Education",  slug: "higher-education", blurb: "Textbooks for undergraduate and postgraduate programmes in commerce, management, engineering, science and law.", covers: ["IP-001","IP-007","IP-019"] },
  { key: "School Education",  slug: "school-education", blurb: "Practice books and workbooks aligned to Classes 7 to 10 in mathematics, science, physics and financial literacy.", covers: ["IP-027","IP-029","IP-030"] },
  { key: "Test Prep",         slug: "test-prep",        blurb: "Original practice material for JEE Main, CUET UG and CLAT UG with timed mixed sets and worked solutions.", covers: ["IP-035","IP-037","IP-042"] },
  { key: "Academic Self-Help",slug: "academic-self-help", blurb: "Short, practical workbooks on study routines, retention and academic writing for secondary and undergraduate students.", covers: ["IP-045","IP-046","IP-047"] }
];
