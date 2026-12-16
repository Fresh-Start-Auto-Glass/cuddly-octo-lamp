// FAQ content. Used for the FAQ page AND its FAQPage structured data, so the two never drift apart.
// [PHONE] is swapped for the real number (or the placeholder) when the site builds.
// Keep insurance wording general ("many policies", "sometimes"): coverage varies by policy.
export default [
  {
    q: "Do you come to me, or do I have to bring the vehicle somewhere?",
    a: "We come to you. Fresh Start Auto Glass is fully mobile, so we service your vehicle at your home, your workplace, or roadside. There's no storefront to visit and no waiting room. You pick the time and place that works best for you.",
  },
  {
    q: "Do I need ADAS calibration after a windshield replacement?",
    a: "In most late-model vehicles, yes. If your car has features like lane departure warning, automatic emergency braking, or adaptive cruise control, there's a forward-facing camera mounted to your windshield that has to be recalibrated after the glass is replaced. We'll tell you up front whether your specific vehicle needs it, and we perform the calibration in-house in the same visit.",
  },
  {
    q: "Do you really do the calibration yourselves, or send it out?",
    a: "We do it ourselves, in-house, on our own equipment, during the same appointment as your glass work. That's a key difference from many mobile installers who finish the glass and then send you to a dealership. With us, it's one appointment, with documented pre- and post-scans so you have proof the job was done right.",
  },
  {
    q: "How long does a windshield replacement take?",
    a: "A typical windshield replacement takes about 60 to 90 minutes. If your vehicle also needs ADAS calibration, plan for additional time on-site. We'll give you a realistic time estimate when you book.",
  },
  {
    q: "How soon can you come out?",
    a: "In most cases we offer same-day or next-day service. A damaged windshield is a safety issue, so we prioritize getting to you quickly. Call [PHONE] and we'll find the soonest slot that works.",
  },
  {
    q: "Do you work with insurance?",
    a: "Yes. We work directly with insurance and can walk you through the process. In Texas, many comprehensive policies cover glass damage, sometimes with a reduced or waived deductible for repairs. We also make it easy for cash and card customers who'd rather pay out of pocket. We'll help you compare both.",
  },
  {
    q: "How much does windshield replacement cost?",
    a: "It depends on your vehicle's year, make, and model, the type of glass, and whether ADAS calibration is required. That's why we give free, upfront quotes with no surprises. Call or request a quote online and we'll give you a clear price before any work begins.",
  },
  {
    // Klarna is offered inside the OmegaPay payment link. Only state what Omega's Klarna customer FAQ says (site.klarnaFaqUrl): Pay in 4, no interest if paid on time, soft check. No rates or amounts.
    q: "Do you offer financing?",
    a: "Yes, through Klarna. When you pay with the secure payment link we send you, choose Klarna to split the total into 4 interest-free payments: the first at checkout, then one every two weeks. Klarna runs a quick soft check that doesn't affect your credit score, and approval is up to Klarna. There's nothing to apply for ahead of time. Late fees may apply if a payment is missed.",
  },
  {
    q: "Is mobile service more expensive than a shop?",
    a: "No. Our mobile service is priced to compete with, and often beat, the national chains, with the added convenience of coming to you. You're not paying extra for us to show up; you're saving the time and hassle of a shop visit.",
  },
  {
    q: "Do you use OEM or aftermarket glass?",
    a: "We use quality glass that meets or exceeds safety standards for a proper, safe install. We can source OEM (original equipment manufacturer) glass when you want it or when your vehicle requires it. Just let us know your preference and we'll include it in your quote.",
  },
  {
    // Keep in sync with the warranty on the invoice footer.
    q: "Do you offer a warranty?",
    a: "Yes. Every job is backed by our warranty:",
    // Optional bullet list shown under the answer (also added to the FAQ structured data).
    bullets: [
      { label: "For as long as you own the vehicle:", text: "water leaks, wind noise, and loose moldings caused by our work are fixed at no charge." },
      { label: "1 year:", text: "all other defects in workmanship or materials." },
      { label: "30 days:", text: "moving parts on door glass installs." },
      { label: "30 days on ADAS calibration:", text: "if your camera needs to be recalibrated because of our calibration, we'll redo it at no charge. This covers the calibration only, not the camera or other sensor parts." },
      { label: "Chip repairs:", text: "if a chip we repaired spreads while you own the vehicle, we'll credit the repair cost toward a replacement. Repairs aren't guaranteed to be invisible." },
    ],
    after: "The warranty doesn't cover glass broken by new impacts, stress cracks from outside causes, rust or body damage, or damage from later accidents or repairs by others.",
  },
  {
    q: "Can a chip be repaired, or do I need a full replacement?",
    a: "It depends on the size, depth, and location. As a general rule, chips smaller than a quarter and cracks that aren't in your direct line of sight or at the glass edge can often be repaired. Repair is faster and cheaper, and it saves your factory windshield. We'll give you an honest assessment, not an upsell.",
  },
  {
    q: "How long until I can drive after a windshield replacement?",
    a: "Usually about an hour, so the adhesive can reach a safe drive-away strength, though it varies with conditions and the adhesive used. If your vehicle needs ADAS calibration, we complete that before we leave. We'll give you exact instructions before we finish.",
  },
  {
    q: "Can I take my car through a car wash after a windshield replacement?",
    a: "Not right away. Give it a few days before an automatic car wash, especially the high-pressure kind, so the adhesive holding your new windshield has time to fully cure. Cure time depends on the adhesive used and the weather, so we'll tell you exactly how long to wait before we leave.",
  },
  {
    q: "What areas do you serve?",
    a: "We serve the whole Dallas-Fort Worth metro from our base in Little Elm and Oak Point, including Frisco, McKinney, Plano, Denton, Lewisville, Dallas, Irving, Fort Worth, Arlington, Garland, and many more. A trip fee may apply if you're more than about an hour's drive from Little Elm. We'll include it in your free quote. Not sure if you're in range? Call [PHONE] and ask.",
  },
];
