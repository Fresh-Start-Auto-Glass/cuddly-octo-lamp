// Before and after photos for the "Our work" page and the home page teaser.
// Images live in src/assets/img/work/ as <slug>-before-600.webp, -before-1200.webp, -after-600.webp, -after-1200.webp.
// They were cropped square and stripped of location data. No license plates are readable.
// All of these are Fresh Start Auto Glass jobs (Nov-Dec 2026). Keep captions free of dates or job counts.
// featured: true puts the pair in the home page teaser (keep it to 3).
export default [
  { vehicle: "BMW X1", glass: "Windshield and ADAS calibration", slug: "bmw-x1-windshield", featured: true,
    note: "New windshield installed and the front camera calibrated in the same visit.",
    beforeAlt: "Technician setting a new windshield into a white BMW X1 with the old glass removed", afterAlt: "The same BMW X1 with its new windshield installed" },
  { vehicle: "Ford Super Duty", glass: "Windshield", slug: "ford-super-duty-windshield", featured: true,
    note: "Windshield replaced in the driveway. The old glass is on the ground in front of the truck.",
    beforeAlt: "Black Ford Super Duty pickup with its windshield removed and the old glass on the ground", afterAlt: "The same Ford Super Duty with a new windshield" },
  { vehicle: "Honda Civic", glass: "Back glass", slug: "honda-civic-back-glass", featured: true,
    note: "Shattered back glass removed, cleaned out, and replaced in a parking lot.",
    beforeAlt: "Gray Honda Civic with its shattered back glass removed", afterAlt: "The same Honda Civic with new back glass" },
  { vehicle: "GMC Sierra", glass: "Windshield", slug: "gmc-sierra-windshield",
    note: "Windshield replaced at the customer's home.",
    beforeAlt: "Silver GMC Sierra pickup with its windshield removed", afterAlt: "The same GMC Sierra with a new windshield" },
  { vehicle: "Dodge Durango", glass: "Windshield", slug: "dodge-durango-windshield",
    note: "Windshield replaced in the driveway.",
    beforeAlt: "Black Dodge Durango with its windshield removed and the doors open", afterAlt: "The same Dodge Durango with a new windshield" },
  { vehicle: "Ram 1500", glass: "Back glass", slug: "ram-1500-back-glass",
    note: "Shattered back glass held together with tape, replaced on site.",
    beforeAlt: "Teal Ram 1500 pickup with shattered back glass held together with tape", afterAlt: "The same Ram 1500 with new back glass" },
  { vehicle: "Ram 1500", glass: "Door glass", slug: "ram-1500-door-glass",
    note: "Driver's door window replaced.",
    beforeAlt: "Open driver's door of a teal Ram 1500 with the window glass missing", afterAlt: "The same door with new window glass installed" },
  { vehicle: "SUV", glass: "Windshield crack repair", slug: "suv-crack-repair",
    note: "A long crack repaired, not replaced. Not every crack can be fixed, but many can, so ask us before you pay for a new windshield.",
    beforeAlt: "Close-up of a long crack across an SUV windshield", afterAlt: "The same white SUV after the windshield crack was repaired" },
];
