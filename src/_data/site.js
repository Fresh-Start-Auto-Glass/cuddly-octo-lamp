// Business facts used across every page and in the structured data (schema).
// Keep these identical to Google Business Profile, Bing, Apple, Yelp, etc. (NAP consistency).
export default {
  name: "Fresh Start Auto Glass",
  legalName: "Fresh Start Auto Glass LLC",
  url: "https://freshstartautoglass.com",
  email: "info@freshstartautoglass.com",
  // Omega EDI's customer FAQ for Klarna (the option inside the OmegaPay payment link). Omega recommends linking it.
  klarnaFaqUrl: "https://help.omegaedi.com/en/articles/12524816-klarna-pay-over-time-pay-in-4-customer-faq",

  // Business phone line. Set to null to fall back to the placeholder and drop it from the schema.
  phone: "(972) 482-0224",
  phoneDisplayPlaceholder: "(XXX) XXX-XXXX",
  // Used by templates: shows the real number once set, otherwise the placeholder.
  // Until a real number exists, "call" links point to the contact page instead.
  get phoneLabel() { return this.phone || this.phoneDisplayPlaceholder; },
  get phoneHref() { return this.phone ? "tel:+1" + this.phone.replace(/\D/g, "") : "/contact/"; },

  // Keep schema.js in sync.
  hours: "Monday to Friday, 8 AM to 6 PM; Saturday, 8 AM to 2 PM; Sunday by appointment",
  // Same hours, one line per row, for the footer and contact page.
  hoursLines: ["Mon to Fri: 8 AM to 6 PM", "Saturday: 8 AM to 2 PM", "Sunday: By appointment"],
  hoursConfirmed: true,

  // Google Analytics 4 (Measurement ID). Loads only on the live domain, never on localhost or Netlify previews.
  gaId: "G-85HQ70Z167",
  liveHosts: ["freshstartautoglass.com", "www.freshstartautoglass.com"],

  // Profiles elsewhere. Shown in the footer and listed as "sameAs" in the schema. null = hidden.
  googleReviewUrl: "https://g.page/r/CWh7CXhJMsdPEBM/review",
  profiles: [
    { label: "Google", url: "https://g.page/r/CWh7CXhJMsdPEBM" },
    { label: "Facebook", url: "https://www.facebook.com/freshstartautoglass" },
    { label: "Instagram", url: "https://www.instagram.com/freshstartautoglassdfw/" },
  ],

  baseCities: ["Little Elm", "Oak Point"],
  region: "TX",

  // Priority cities with their own landing pages live in cities.js.

  // Trip-fee rule (Louis, Dec 2026): anything within about an hour of Lewisville is regular service;
  // farther than that, a trip fee may apply. No amount is shown on the site.
  tripFeeNote: "A trip fee may apply if you're more than about an hour's drive from Lewisville. We'll include it in your free quote.",

  serviceArea: [
    { group: "Our home base", cities: ["Little Elm", "Oak Point"] },
    {
      group: "Denton County",
      cities: ["Frisco", "Denton", "The Colony", "Lewisville", "Aubrey", "Flower Mound", "Argyle", "Highland Village",
        "Corinth", "Lake Dallas", "Providence Village", "Pilot Point", "Sanger", "Northlake", "Lantana", "Trophy Club"],
    },
    {
      group: "Collin County",
      cities: ["McKinney", "Plano", "Prosper", "Celina", "Allen", "Wylie", "Murphy", "Fairview", "Lucas", "Melissa", "Anna", "Princeton"],
    },
    {
      group: "Dallas County",
      cities: ["Dallas", "Irving", "Carrollton", "Coppell", "Addison", "Farmers Branch", "Richardson", "Garland", "Sachse", "Rowlett",
        "Mesquite", "Sunnyvale", "Grand Prairie", "Cedar Hill", "DeSoto", "Duncanville", "Lancaster"],
    },
    {
      group: "Tarrant County",
      cities: ["Fort Worth", "Arlington", "Grapevine", "Southlake", "Colleyville", "Keller", "Roanoke", "Euless", "Bedford", "Hurst",
        "North Richland Hills", "Haltom City", "Mansfield"],
    },
    { group: "Rockwall and Kaufman Counties", cities: ["Rockwall", "Heath", "Forney"] },
  ],

  nav: [
    { label: "Services", url: "/services/" },
    { label: "Our work", url: "/our-work/" },
    { label: "Service area", url: "/service-area/" },
    { label: "FAQ", url: "/faq/" },
    { label: "About", url: "/about/" },
    { label: "Contact", url: "/contact/" },
  ],
};
